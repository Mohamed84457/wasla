import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// types
import {
  ChatMessage,
  ChatMessagesResponse,
  ChatSummary,
  ConnectionStatus,
} from "@/app/types/chat";

import {
  fetchChatMessages,
  fetchChats,
  sendAttachments,
  sendMessage,
} from "./chatthunks";

interface ChatState {
  chats: ChatSummary[];
  messagesByChatId: Record<string, ChatMessage[]>;
  activeChatId: string | null;
  connectionStatus: ConnectionStatus;
  isLoadingChats: boolean;
  isLoadingMessages: boolean;
  isSendingMessage: boolean;
  messagesPagination: Record<
    string,
    {
      page: number;
      totalPages: number;
      hasNextPage: boolean;
    }
  >;
  typingUsersByChatId: Record<string, string[]>;
  error: string | null;
}

const initialState: ChatState = {
  chats: [],
  messagesByChatId: {},
  activeChatId: null,
  connectionStatus: "disconnected",
  isLoadingChats: false,
  isLoadingMessages: false,
  isSendingMessage: false,
  messagesPagination: {},
  typingUsersByChatId: {},
  error: null,
};

// Find chat or message key case-insensitively to guard against GUID casing differences
const findChatById = (chats: ChatSummary[], chatId: string) => {
  const normalized = chatId.toLowerCase();
  return chats.find((item) => item.id.toLowerCase() === normalized);
};

const resolveBucketKey = <T>(record: Record<string, T>, chatId: string) => {
  const normalized = chatId.toLowerCase();
  return (
    Object.keys(record).find((key) => key.toLowerCase() === normalized) ??
    chatId
  );
};

const isSameMessage = (a: ChatMessage, b: ChatMessage): boolean => {
  if (a.id.toLowerCase() === b.id.toLowerCase()) {
    return true;
  }
  return Boolean(
    a.clientMessageId &&
    b.clientMessageId &&
    a.clientMessageId.toLowerCase() === b.clientMessageId.toLowerCase(),
  );
};

// Sort messages chronologically: oldest first (top), newest last (bottom)
const sortMessagesChronological = (messages: ChatMessage[]): ChatMessage[] => {
  return [...messages].sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeA - timeB;
  });
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    connectionStatusChanged: (
      state,
      action: PayloadAction<ConnectionStatus>,
    ) => {
      state.connectionStatus = action.payload;
    },

    setActiveChat: (state, action: PayloadAction<string | null>) => {
      state.activeChatId = action.payload;
      if (action.payload) {
        const chat = findChatById(state.chats, action.payload);
        if (chat) {
          chat.unreadCount = 0;
        }
      }
    },

    chatsLoaded: (state, action: PayloadAction<ChatSummary[]>) => {
      state.chats = action.payload;
    },

    chatMessagesLoaded: (
      state,
      action: PayloadAction<{
        chatId: string;
        messages: ChatMessage[];
      }>,
    ) => {
      const bucketKey = resolveBucketKey(
        state.messagesByChatId,
        action.payload.chatId,
      );
      state.messagesByChatId[bucketKey] = sortMessagesChronological(
        action.payload.messages,
      );
    },

    olderMessagesLoaded: (
      state,
      action: PayloadAction<{
        chatId: string;
        response: ChatMessagesResponse;
      }>,
    ) => {
      const { chatId, response } = action.payload;
      const bucketKey = resolveBucketKey(state.messagesByChatId, chatId);
      const existing = state.messagesByChatId[bucketKey] ?? [];
      const existingIds = new Set(existing.map((m) => m.id.toLowerCase()));
      const newMessages = response.items.filter(
        (m) => !existingIds.has(m.id.toLowerCase()),
      );

      state.messagesByChatId[bucketKey] = sortMessagesChronological([
        ...newMessages,
        ...existing,
      ]);

      const paginationKey = resolveBucketKey(state.messagesPagination, chatId);
      state.messagesPagination[paginationKey] = {
        page: response.page,
        totalPages: response.totalPages,
        hasNextPage: response.hasNextPage,
      };
    },

    messageReceived: (
      state,
      action: PayloadAction<{
        message: ChatMessage;
      }>,
    ) => {
      const { message } = action.payload;
      const chatId = message.conversationId;
      const bucketKey = resolveBucketKey(state.messagesByChatId, chatId);
      const chatMessages = state.messagesByChatId[bucketKey] ?? [];

      const alreadyExists = chatMessages.some((item) =>
        isSameMessage(item, message),
      );

      if (!alreadyExists) {
        chatMessages.push(message);
      }

      state.messagesByChatId[bucketKey] =
        sortMessagesChronological(chatMessages);

      const chat = findChatById(state.chats, chatId);
      if (chat) {
        chat.lastMessage = message.body ?? "";
        chat.lastMessageAt = message.createdAt;

        if (
          !state.activeChatId ||
          chat.id.toLowerCase() !== state.activeChatId.toLowerCase()
        ) {
          chat.unreadCount = (chat.unreadCount ?? 0) + 1;
        }
      }
    },

    userOnlineStatusChanged: (
      state,
      action: PayloadAction<{ userId: string; isOnline: boolean }>,
    ) => {
      const { userId, isOnline } = action.payload;
      state.chats = state.chats.map((chat) =>
        chat.otherParticipantUserId?.toLowerCase() === userId.toLowerCase()
          ? { ...chat, isOtherParticipantOnline: isOnline }
          : chat,
      );
    },

    conversationUpdated: (
      state,
      action: PayloadAction<{
        conversationId: string;
        lastMessage: string;
        lastMessageAt: string;
        unreadCount: number;
      }>,
    ) => {
      const { conversationId, lastMessage, lastMessageAt, unreadCount } =
        action.payload;
      const chat = findChatById(state.chats, conversationId);
      if (chat) {
        chat.lastMessage = lastMessage;
        chat.lastMessageAt = lastMessageAt;
        if (
          !state.activeChatId ||
          conversationId.toLowerCase() !== state.activeChatId.toLowerCase()
        ) {
          chat.unreadCount = unreadCount;
        }
      }
    },

    messagesRead: (
      state,
      action: PayloadAction<{
        conversationId: string;
        readerUserId: string;
        readAt: string;
      }>,
    ) => {
      const { conversationId } = action.payload;
      const chat = findChatById(state.chats, conversationId);
      if (chat) {
        chat.unreadCount = 0;
      }
    },

    conversationClosed: (
      state,
      action: PayloadAction<{ conversationId: string }>,
    ) => {
      const chat = findChatById(state.chats, action.payload.conversationId);
      if (chat) {
        chat.status = 2; // closed status
      }
    },

    userTyping: (
      state,
      action: PayloadAction<{ conversationId: string; userId: string }>,
    ) => {
      const { conversationId, userId } = action.payload;
      const bucketKey = resolveBucketKey(
        state.typingUsersByChatId,
        conversationId,
      );
      const current = state.typingUsersByChatId[bucketKey] ?? [];
      const normalizedUserId = userId.trim().toLowerCase();
      if (!current.some((id) => id.trim().toLowerCase() === normalizedUserId)) {
        state.typingUsersByChatId[bucketKey] = [...current, userId];
      }
    },

    userStoppedTyping: (
      state,
      action: PayloadAction<{ conversationId: string; userId: string }>,
    ) => {
      const { conversationId, userId } = action.payload;
      const bucketKey = resolveBucketKey(
        state.typingUsersByChatId,
        conversationId,
      );
      const current = state.typingUsersByChatId[bucketKey] ?? [];
      const normalizedUserId = userId.trim().toLowerCase();
      state.typingUsersByChatId[bucketKey] = current.filter(
        (id) => id.trim().toLowerCase() !== normalizedUserId,
      );
    },

    clearChatMessages: (state, action: PayloadAction<string>) => {
      const msgKey = resolveBucketKey(state.messagesByChatId, action.payload);
      const pageKey = resolveBucketKey(
        state.messagesPagination,
        action.payload,
      );
      const typingKey = resolveBucketKey(
        state.typingUsersByChatId,
        action.payload,
      );
      delete state.messagesByChatId[msgKey];
      delete state.messagesPagination[pageKey];
      delete state.typingUsersByChatId[typingKey];
    },

    clearChatState: () => initialState,
  },

  extraReducers: (builder) => {
    // Fetch all chats
    builder
      .addCase(fetchChats.pending, (state) => {
        state.isLoadingChats = true;
        state.error = null;
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.isLoadingChats = false;
        state.chats = action.payload;
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.isLoadingChats = false;
        state.error = action.payload ?? "Failed to load chats";
      });

    // Fetch chat messages
    builder
      .addCase(fetchChatMessages.pending, (state) => {
        state.isLoadingMessages = true;
        state.error = null;
      })
      .addCase(fetchChatMessages.fulfilled, (state, action) => {
        const { chatId, messages } = action.payload;
        state.isLoadingMessages = false;
        const msgKey = resolveBucketKey(state.messagesByChatId, chatId);
        const pageKey = resolveBucketKey(state.messagesPagination, chatId);
        // Chronological order: oldest messages at top, newest at bottom
        state.messagesByChatId[msgKey] = sortMessagesChronological(
          messages.items,
        );
        state.messagesPagination[pageKey] = {
          page: messages.page,
          totalPages: messages.totalPages,
          hasNextPage: messages.hasNextPage,
        };
      })
      .addCase(fetchChatMessages.rejected, (state, action) => {
        state.isLoadingMessages = false;
        state.error = action.payload ?? "Failed to load messages";
      });

    // Send message (REST API)
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isSendingMessage = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isSendingMessage = false;
        const message = action.payload;
        if (message && message.conversationId) {
          const chatId = message.conversationId;
          const bucketKey = resolveBucketKey(state.messagesByChatId, chatId);
          const chatMessages = state.messagesByChatId[bucketKey] ?? [];
          const exists = chatMessages.some((m) => isSameMessage(m, message));
          if (!exists) {
            chatMessages.push(message);
          }
          state.messagesByChatId[bucketKey] =
            sortMessagesChronological(chatMessages);
          const chat = findChatById(state.chats, chatId);
          if (chat) {
            chat.lastMessage = message.body ?? "";
            chat.lastMessageAt = message.createdAt;
          }
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isSendingMessage = false;
        state.error = action.payload ?? "Failed to send message";
      });
    builder
      .addCase(sendAttachments.pending, (state, action) => {
        state.isSendingMessage = true;
        state.error = null;
      })
      .addCase(sendAttachments.fulfilled, (state, action) => {
        state.isSendingMessage = false;
        state.error = null;
      })
      .addCase(sendAttachments.rejected, (state, action) => {
        state.isLoadingMessages = false;
        state.error = action.payload ?? "Falid to send attachment";
      });
  },
});

export const {
  connectionStatusChanged,
  setActiveChat,
  chatsLoaded,
  chatMessagesLoaded,
  olderMessagesLoaded,
  messageReceived,
  userOnlineStatusChanged,
  conversationUpdated,
  messagesRead,
  conversationClosed,
  userTyping,
  userStoppedTyping,
  clearChatMessages,
  clearChatState,
} = chatSlice.actions;

export default chatSlice.reducer;
