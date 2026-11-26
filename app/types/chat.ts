export interface ChatSummary {
  id: string;
  serviceRequestId: string;
  status: number;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  otherParticipantUserId: string;
  otherParticipantName: string;
  isOtherParticipantOnline: boolean;
}

export interface ChatAttachment {
  id: string;
  imageUrl: string;
  sortOrder: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderUserId: string | null;
  body: string | null;
  isRemoved: boolean;
  messageType: number;
  clientMessageId: string | null;
  createdAt: string;
  attachments?: ChatAttachment[] | null;
}

export interface ChatMessagesResponse {
  items: ChatMessage[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface SendMessagePayload {
  conversationId: string | null;
  body: string;
  clientMessageId?: string;
  attachments?: {
    imageUrl: string;
    sortOrder: number;
  }[];
}

export type ConnectionStatus =
  | "disconnected"
  | "connecting"
  | "connected"
  | "reconnecting";
