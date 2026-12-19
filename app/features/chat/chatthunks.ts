import { createAsyncThunk } from "@reduxjs/toolkit";

import chatService from "@/app/services/chat.service";

import type {
  ChatMessage,
  ChatSummary,
  SendMessagePayload,
  ChatMessagesResponse,
} from "@/app/types/chat";
import { playNotificationSound } from "@/app/utils/playNotification";
import { getErrorMessage } from "@/app/utils/getErrorMessage";

// Get all chats
export const fetchChats = createAsyncThunk<
  ChatSummary[],
  void,
  { rejectValue: string }
>(
  "chat/fetchChats",

  async (_, { rejectWithValue }) => {
    try {
      const response = await chatService.getChats();
      return response.data;
    } catch {
      return rejectWithValue("Failed to load chats");
    }
  },
);

// Get messages of a conversation
export const fetchChatMessages = createAsyncThunk<
  { chatId: string; messages: ChatMessagesResponse },
  { chatId: string; page: number; pageSize: number },
  { rejectValue: string }
>(
  "chat/fetchChatMessages",

  async ({ chatId, page, pageSize }, { rejectWithValue }) => {
    try {
      const response = await chatService.getChatMessages(
        chatId,
        page,
        pageSize,
      );

      return {
        chatId,
        messages: response.data,
      };
    } catch {
      return rejectWithValue("Failed to load messages");
    }
  },
);

// Send message using REST API (triggers SignalR ReceiveMessage & ConversationUpdated on server)
export const sendMessage = createAsyncThunk<
  ChatMessage,
  SendMessagePayload,
  { rejectValue: string }
>(
  "chat/sendMessage",

  async (payload, { rejectWithValue }) => {
    try {
      if (!payload.conversationId) {
        throw new Error("Conversation ID is required");
      }
      const response = await chatService.sendChatMessage(
        payload.conversationId,
        payload,
      );
      playNotificationSound("send-message");
      return response.data;
    } catch {
      return rejectWithValue("Failed to send message");
    }
  },
);

// send attachment
export const sendAttachments = createAsyncThunk<
  { imageUrl: string; sortOrder: number }[],
  { activeChatId: string; formData: FormData },
  { rejectValue: string }
>("send-attachment", async (dataRequest, { rejectWithValue }) => {
  try {
    const { data } = await chatService.uploadChatAttachments(
      dataRequest.activeChatId,
      dataRequest.formData,
    );
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
