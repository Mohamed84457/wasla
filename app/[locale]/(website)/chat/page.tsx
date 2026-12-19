"use client";

import { useEffect, useCallback, useMemo } from "react";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import {
  fetchChats,
  fetchChatMessages,
  sendMessage,
  sendAttachments,
} from "@/app/features/chat/chatthunks";
import { setActiveChat } from "@/app/features/chat/chatSlice";
import {
  joinConversationHub,
  leaveConversationHub,
  sendTypingHub,
} from "@/app/lib/webSocket/chatConnection";
import chatService from "@/app/services/chat.service";

import ChatWorkspace from "./components/ChatWorkspace";
import { ChatListItem, ChatMessageItem } from "@/app/types/ui/chat-ui";

interface Props {
  chatId?: string;
}

export default function ChatPageClient({ chatId: propChatId }: Props) {
  const dispatch = useAppDispatch();

  const chatState = useAppSelector((state) => state.chat);
  const authUser = useAppSelector((state) => state.auth.user);
  const currentUserId =
    authUser?.id ?? (authUser as { userId?: string } | null)?.userId ?? "";

  // Active chat ID is driven by Redux state, initialized by prop if provided
  const activeChatId = chatState.activeChatId;

  // Load user conversations on mount
  useEffect(() => {
    dispatch(fetchChats());
  }, [dispatch]);

  // Sync propChatId to Redux if passed
  useEffect(() => {
    if (propChatId && propChatId !== chatState.activeChatId) {
      dispatch(setActiveChat(propChatId));
    }
  }, [propChatId, chatState.activeChatId, dispatch]);

  // Manage active conversation lifecycle: join group, fetch messages, mark read
  useEffect(() => {
    if (!activeChatId) {
      return;
    }

    // 1. Fetch message history
    dispatch(
      fetchChatMessages({
        chatId: activeChatId,
        page: 1,
        pageSize: 30,
      }),
    );

    // 2. Join SignalR conversation group (emits UserOnlineStatus for peers)
    void joinConversationHub(activeChatId);

    // 3. Mark conversation messages as read
    void chatService.markChatAsRead(activeChatId).catch(() => {});

    return () => {
      // Leave SignalR conversation group on switch/unmount
      void leaveConversationHub(activeChatId);
    };
  }, [activeChatId, dispatch]);

  // Transform chats for UI
  const chats: ChatListItem[] = useMemo(
    () =>
      chatState.chats.map((chat) => ({
        conversationId: chat.id,
        name: chat.otherParticipantName,
        avatar: chat.otherParticipantName, // Let UI use initials for participants without explicit image URLs
        lastMessage: chat.lastMessage,
        lastMessageAt: chat.lastMessageAt,
        unreadCount: chat.unreadCount ?? 0,
        isOnline: chat.isOtherParticipantOnline,
        isGroup: chat.status,
        otherParticipantUserId: chat.otherParticipantUserId,
      })),
    [chatState.chats],
  );

  // Active conversation messages strictly in chronological order (oldest top -> newest bottom)
  const messages: ChatMessageItem[] = useMemo(() => {
    const normalizedActiveChatId = activeChatId?.toLowerCase();
    const messageBucketKey = normalizedActiveChatId
      ? Object.keys(chatState.messagesByChatId).find(
          (key) => key.toLowerCase() === normalizedActiveChatId,
        )
      : undefined;
    const rawMessages = messageBucketKey
      ? (chatState.messagesByChatId[messageBucketKey] ?? [])
      : [];

    return [...rawMessages]
      .sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeA - timeB;
      })
      .map((message) => ({
        id: message.id,
        conversationId: message.conversationId,
        senderUserId: message.senderUserId ?? "",
        senderName: message.senderUserId ?? "",
        body: message.body ?? "",
        sentAt: message.createdAt,
        messageType: message.messageType,
        isRemoved: message.isRemoved,
        status: message.isRemoved ? "removed" : "delivered",
        attachments: (message.attachments ?? []).map((att) => ({
          id: att.id,
          imageUrl: att.imageUrl,
          sortOrder: att.sortOrder,
        })),
      }));
  }, [activeChatId, chatState.messagesByChatId]);

  // Check if peer is typing
  const isTyping = useMemo(() => {
    if (!activeChatId) return false;
    const normalizedActiveChatId = activeChatId.toLowerCase();
    const typingKey = Object.keys(chatState.typingUsersByChatId).find(
      (key) => key.toLowerCase() === normalizedActiveChatId,
    );
    if (!typingKey) return false;
    const normalizedCurrentId = currentUserId.trim().toLowerCase();
    return Boolean(
      chatState.typingUsersByChatId[typingKey]?.some(
        (userId) => userId.trim().toLowerCase() !== normalizedCurrentId,
      ),
    );
  }, [activeChatId, chatState.typingUsersByChatId, currentUserId]);
  // tell server iam typing to server tell anther person in conversation you typing
  // he recive it and handle it like you did if the typing not him so istyping=true
  const handleTyping = useCallback(() => {
    if (activeChatId) {
      sendTypingHub(activeChatId);
    }
  }, [activeChatId]);
  // choose specific chat
  const handleSelectChat = (id: string) => {
    dispatch(setActiveChat(id));
  };

  // back to chats page
  const handleBack = () => {
    dispatch(setActiveChat(null));
  };
  // send message
  const handleSendMessage = async (body: string, images?: File[]) => {
    if (!activeChatId || chatState.isSendingMessage) return;
    const trimmedBody = body.trim();
    if (!trimmedBody && (!images || images.length === 0)) return;

    try {
      let attachments: { imageUrl: string; sortOrder: number }[] = [];

      // Upload image attachments via REST API if any
      const hasAttachs = images && images.length > 0;
      let attachsSendSuccess = false;
      if (hasAttachs) {
        const formData = new FormData();
        images.forEach((file) => formData.append("files", file));
        try {
          const uploadRes = await dispatch(
            sendAttachments({ activeChatId, formData }),
          ).unwrap();
          attachments = uploadRes;
          attachsSendSuccess = true;
        } catch (error) {
          console.error("Failed to upload attachments:", error);
        }
      }

      // Send message via REST API (which triggers SignalR ReceiveMessage on server)
      await dispatch(
        sendMessage({
          conversationId: activeChatId,
          body: trimmedBody,
          clientMessageId: crypto.randomUUID(),
          attachments:
            hasAttachs && attachsSendSuccess ? attachments : undefined,
        }),
      ).unwrap();
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="h-dvh w-full overflow-hidden bg-background p-2  sm:p-4 sm:pb-24 lg:p-5 lg:pe-24">
      <ChatWorkspace
        chats={chats}
        messages={messages}
        activeChatId={activeChatId}
        currentUserId={currentUserId ?? ""}
        isTyping={isTyping}
        isSending={chatState.isSendingMessage}
        onSelectChat={handleSelectChat}
        onBack={handleBack}
        onSendMessage={handleSendMessage}
        onTyping={handleTyping}
      />
    </div>
  );
}
