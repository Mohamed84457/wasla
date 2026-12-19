export type newUser = {
  id: string;
  email: string;
  fullName?: string;
};

export type chat = {
  _id: string;
  userId: string;
  title: string;
  status: "active";
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
  messageCount: number;
  metadata: {
    locale: {
      enum: [];
      default: string;
    };
    assistantType: {
      required: boolean;
    };
  };
  createdAt: string;
  updatedAt: string;
};

// ai message
export type aiMessageResponse = {
  success: boolean;
  chatId: string;
  answer: string;
  sources: [];
};

export type aiMessageRequest = {
  question: string;
  role: "Citizen" | "Provider" | "Admin";
  history: conversationType[]|null;
  userId: string;
  chatId?: string;
};

export type conversationType = {
  _id: string;
  userId: string;
  chatId: string;
  role: "user" | "assistant";
  content: string;
  sources: [];
  createdAt: string;
  updatedAt: string;
};

export type aiChatConversation = {
  conversations:conversationType[]
};
