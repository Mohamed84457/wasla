export interface ChatListItem {
  conversationId: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
  isOnline?: boolean;
  isGroup?: number;
  otherParticipantUserId?: string;
}

export interface ChatMessageItem {
  id: string;
  conversationId: string;
  senderUserId: string;
  senderName?: string;
  body: string;
  sentAt: string;
  messageType?: number;
  isRemoved?: boolean;
  status?: string;
  attachments?: {
    id: string;
    imageUrl: string;
    fileName?: string;
  }[];
}
