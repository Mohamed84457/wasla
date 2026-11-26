import { api } from "../lib/axios";
// types
import {
  ChatMessage,
  ChatMessagesResponse,
  ChatSummary,
  SendMessagePayload,
} from "../types/chat";

const chatService = {
  // Get all conversations (GET /api/Chats)
  getChats: () => api.get<ChatSummary[]>("/api/Chats"),

  // Get conversation messages (GET /api/Chats/{conversationId}/messages?page=1&pageSize=30)
  getChatMessages: (
    conversationId: string,
    page: number = 1,
    pageSize: number = 30,
  ) =>
    api.get<ChatMessagesResponse>(`/api/Chats/${conversationId}/messages`, {
      params: {
        page,
        pageSize,
      },
    }),

  // Send message via REST endpoint (POST /api/Chats/{conversationId}/messages)
  sendChatMessage: (conversationId: string, payload: SendMessagePayload) =>
    api.post<ChatMessage>(`/api/Chats/${conversationId}/messages`, {
      conversationId,
      body: payload.body,
      clientMessageId: payload.clientMessageId ?? crypto.randomUUID(),
      attachments: payload.attachments ?? [],
    }),

  // Alias for backward compatibility
  senChatMessage: (conversationId: string, payload: SendMessagePayload) =>
    chatService.sendChatMessage(conversationId, payload),

  // Upload image attachments (POST /api/Chats/{conversationId}/attachments)
  uploadChatAttachments: (conversationId: string, formData: FormData) =>
    api.post<{ imageUrl: string; sortOrder: number }[]>(
      `/api/Chats/${conversationId}/attachments`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    ),

  // Mark conversation as read (POST /api/Chats/{conversationId}/read)
  markChatAsRead: (conversationId: string) =>
    api.post(`/api/Chats/${conversationId}/read`),
};

export default chatService;
