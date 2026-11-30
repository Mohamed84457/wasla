import * as signalR from "@microsoft/signalr";

import { AppDispatch } from "../store";

import {
  messageReceived,
  connectionStatusChanged,
  userOnlineStatusChanged,
  conversationUpdated,
  messagesRead,
  conversationClosed,
  userTyping,
  userStoppedTyping,
} from "../../features/chat/chatSlice";

import { ChatMessage, SendMessagePayload } from "../../types/chat";
import { getValidAccessToken } from "../axios";
import chatService from "../../services/chat.service";
import showToast from "../../utils/showToast";
import { playNotificationSound } from "@/app/utils/playNotification";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://wasla-net.runasp.net";
const HUB_PATH = process.env.NEXT_PUBLIC_CHAT_HUB_URL ?? "/hubs/chats";
const HUB_URL = `${BASE_URL.replace(/\/+$/, "")}/${HUB_PATH.replace(/^\/+/, "")}`;
let connection: signalR.HubConnection | null = null;
let startingPromise: Promise<void> | null = null;
let stoppingPromise: Promise<void> | null = null;
let desiredConnected = false;
let lastDispatch: AppDispatch | null = null;
let currentJoinedConversationId: string | null = null;
let groupOpChain: Promise<void> = Promise.resolve();
let retryCancel: (() => void) | null = null;
const typingTimeouts = new Map<string, NodeJS.Timeout>();

const waitWithCancel = (ms: number) =>
  new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => {
      retryCancel = null;
      resolve(true);
    }, ms);
    retryCancel = () => {
      clearTimeout(timer);
      retryCancel = null;
      resolve(false);
    };
  });

const enqueueGroupOp = (op: () => Promise<void>) => {
  groupOpChain = groupOpChain.then(op, op);
  return groupOpChain;
};

export const getHubConnection = () => connection;

const createConnection = (dispatch: AppDispatch) => {
  if (connection) return connection;

  connection = new signalR.HubConnectionBuilder()
    .withUrl(HUB_URL, {
      accessTokenFactory: async () => (await getValidAccessToken()) ?? "",
    })
    .withAutomaticReconnect([0, 2000, 10000, 30000])
    .configureLogging(signalR.LogLevel.Information)
    .build();

  // 1. ReceiveMessage (server -> client on conversation group)
  connection.on("ReceiveMessage", (message: ChatMessage) => {
    console.log("Message received:", message);
    playNotificationSound("message");
    dispatch(
      messageReceived({
        message,
      }),
    );
  });

  // 2. UserOnlineStatus (server -> client peer status)
  connection.on("UserOnlineStatus", (userId: string, isOnline: boolean) => {
    console.log("user=> ", userId, "=>status", isOnline);
    dispatch(userOnlineStatusChanged({ userId, isOnline }));
  });

  // 3. UserTyping (server -> client typing indicators)
  connection.on("UserTyping", (conversationId: string, userId: string) => {
    console.log("user=>", userId, "typing in=>", conversationId);
    dispatch(userTyping({ conversationId, userId }));

    // Reset typing status after 3 seconds of inactivity
    const key = `${conversationId}:${userId}`;
    if (typingTimeouts.has(key)) {
      clearTimeout(typingTimeouts.get(key)!);
    }
    const timeout = setTimeout(() => {
      dispatch(userStoppedTyping({ conversationId, userId }));
      typingTimeouts.delete(key);
    }, 3000);
    typingTimeouts.set(key, timeout);
  });

  // 4. MessagesRead (server -> client when participant marks messages as read)
  connection.on(
    "MessagesRead",
    (conversationId: string, readerUserId: string, readAt: string) => {
      console.log(
        "user=>",
        readerUserId,
        "read message in chat =>",
        conversationId,
        " ,at=>",
        readAt,
      );
      dispatch(messagesRead({ conversationId, readerUserId, readAt }));
    },
  );

  // 5. ConversationUpdated (server -> client when last message or unread count changes)
  connection.on(
    "ConversationUpdated",
    (
      conversationId: string,
      lastMessage: string,
      lastMessageAt: string,
      count: number,
    ) => {
      console.log(
        "chat=>",
        conversationId,
        "last message=>",
        lastMessage,
        "at=>",
        lastMessageAt,
        " ,count=>",
        count,
      );
      dispatch(
        conversationUpdated({
          conversationId,
          lastMessage,
          lastMessageAt,
          unreadCount: count,
        }),
      );
    },
  );

  // 6. ConversationClosed (server -> client when conversation closes)
  connection.on("ConversationClosed", (conversationId: string) => {
    console.log("chat closed=>", conversationId);
    dispatch(conversationClosed({ conversationId }));
  });

  // Connecting again
  connection.onreconnecting(() => {
    dispatch(connectionStatusChanged("reconnecting"));
  });

  // Successfully reconnected: rejoin the active conversation group
  connection.onreconnected(async () => {
    dispatch(connectionStatusChanged("connected"));
    const targetConversationId = currentJoinedConversationId;
    if (targetConversationId) {
      await enqueueGroupOp(async () => {
        if (currentJoinedConversationId !== targetConversationId) return;
        try {
          await connection?.invoke("JoinConversation", targetConversationId);
          console.log(
            "Rejoined conversation group on reconnect:",
            targetConversationId,
          );
        } catch (err) {
          console.error("Failed to rejoin conversation after reconnect:", err);
        }
      });
    }
  });

  // Connection closed
  connection.onclose(() => {
    dispatch(connectionStatusChanged("disconnected"));
  });

  return connection;
};

export const startChatConnection = async (dispatch: AppDispatch) => {
  if (typeof window === "undefined") return;

  lastDispatch = dispatch;
  desiredConnected = true;

  if (stoppingPromise) {
    await stoppingPromise;
  }

  if (!desiredConnected) {
    return;
  }

  const hub = createConnection(dispatch);

  if (hub.state === signalR.HubConnectionState.Connected) {
    dispatch(connectionStatusChanged("connected"));
    return;
  }

  if (startingPromise) {
    return startingPromise;
  }

  dispatch(connectionStatusChanged("connecting"));

  startingPromise = (async () => {
    const delays = [1000, 3000, 5000];

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      if (!desiredConnected) return;

      try {
        await hub.start();

        if (!desiredConnected) {
          return;
        }

        dispatch(connectionStatusChanged("connected"));
        console.log("SignalR connected successfully");

        // Rejoin active conversation if already set
        const targetConversationId = currentJoinedConversationId;
        if (targetConversationId) {
          await enqueueGroupOp(async () => {
            if (currentJoinedConversationId !== targetConversationId) return;
            try {
              await hub.invoke("JoinConversation", targetConversationId);
              console.log(
                "Joined active conversation group on startup:",
                targetConversationId,
              );
            } catch (joinErr) {
              console.error("Failed to join conversation on startup:", joinErr);
            }
          });
        }
        return;
      } catch (error) {
        if (!desiredConnected) return;

        console.error("SignalR connection error:", error);

        if (attempt === delays.length) {
          dispatch(connectionStatusChanged("disconnected"));
          throw error;
        }

        const shouldContinue = await waitWithCancel(delays[attempt]);
        if (!shouldContinue || !desiredConnected) return;
      }
    }
  })().finally(() => {
    startingPromise = null;
  });

  return startingPromise;
};

export const stopChatConnection = async (dispatch: AppDispatch) => {
  desiredConnected = false;
  retryCancel?.();

  // Yield a microtask so React Strict Mode remounts can cancel teardown before stopping
  await Promise.resolve();
  if (desiredConnected) {
    return;
  }

  const pendingStart = startingPromise;
  if (pendingStart) {
    try {
      await pendingStart;
    } catch {
      // Ignore initial connection failure
    }
  }

  if (desiredConnected) {
    return;
  }

  currentJoinedConversationId = null;

  if (stoppingPromise) {
    await stoppingPromise;
    return;
  }

  stoppingPromise = (async () => {
    if (connection) {
      try {
        await connection.stop();
      } finally {
        connection = null;
      }
    }

    dispatch(connectionStatusChanged("disconnected"));
  })().finally(() => {
    stoppingPromise = null;
  });

  await stoppingPromise;
};

// Client -> Server Invocations
export const joinConversationHub = async (conversationId: string) => {
  currentJoinedConversationId = conversationId;

  if (
    desiredConnected &&
    lastDispatch &&
    (!connection ||
      connection.state === signalR.HubConnectionState.Disconnected) &&
    !startingPromise
  ) {
    void startChatConnection(lastDispatch).catch(() => {});
  }

  // If connection is in the process of starting, wait for it
  if (startingPromise) {
    try {
      await startingPromise;
    } catch {
      // Ignore start failure here
    }
  }

  if (currentJoinedConversationId !== conversationId) {
    return;
  }

  await enqueueGroupOp(async () => {
    if (currentJoinedConversationId !== conversationId) {
      return;
    }

    if (
      !connection ||
      connection.state !== signalR.HubConnectionState.Connected
    ) {
      console.warn(
        "SignalR not connected yet; will join when connected:",
        conversationId,
      );
      return;
    }

    try {
      await connection.invoke("JoinConversation", conversationId);
      console.log("Successfully joined conversation group:", conversationId);
    } catch (error) {
      console.error("JoinConversation error:", error);
    }
  });
};

export const leaveConversationHub = async (conversationId: string) => {
  if (currentJoinedConversationId === conversationId) {
    currentJoinedConversationId = null;
  }

  // Allow synchronous React Strict Mode remount to reclaim the same conversation
  await Promise.resolve();
  if (currentJoinedConversationId === conversationId) {
    return;
  }

  await enqueueGroupOp(async () => {
    if (currentJoinedConversationId === conversationId) {
      return;
    }

    if (
      !connection ||
      connection.state !== signalR.HubConnectionState.Connected
    ) {
      return;
    }

    try {
      await connection.invoke("LeaveConversation", conversationId);
      console.log("Left conversation group:", conversationId);
    } catch (error) {
      console.error("LeaveConversation error:", error);
    }
  });
};

export const sendTypingHub = async (conversationId: string) => {
  if (
    !connection ||
    connection.state !== signalR.HubConnectionState.Connected
  ) {
    return;
  }

  try {
    await connection.invoke("SendTyping", conversationId);
  } catch (error) {
    console.error("SendTyping error:", error);
  }
};

// Note: Sending messages is performed via REST endpoint POST /api/Chats/{conversationId}/messages,
// which automatically broadcasts ReceiveMessage over SignalR.
// Kept for backward compatibility.
export const sendMessageHub = async (payload: SendMessagePayload) => {
  if (!payload.conversationId) {
    throw new Error("Conversation ID is required");
  }
  const response = await chatService.sendChatMessage(
    payload.conversationId,
    payload,
  );
  return response.data;
};
