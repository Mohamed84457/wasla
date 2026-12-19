import axios from "axios";
import { conversationType, newUser } from "../types/aiAssistant";

const NEXT_PUBLIC__AI_API_URL = process.env.NEXT_PUBLIC__AI_API_URL;

type askAI = {
  question: string;
  role: "Admin" | "Provider" | "Citizen";
  history: conversationType[] | null;
  userId: string;
  chatId?: string;
};

const aiAssistantService = {
  makeUser: (data: newUser) =>
    axios.post(`${NEXT_PUBLIC__AI_API_URL}/api/user`, data),
  // chats
  getActiveChats: (id: string) =>
    axios.get(`${NEXT_PUBLIC__AI_API_URL}/api/chats/active/${id}`),
  getArchivedChats: (id: string) =>
    axios.get(`${NEXT_PUBLIC__AI_API_URL}/api/chats/archived/${id}`),
  getChat: (id: string) =>
    axios.get(`${NEXT_PUBLIC__AI_API_URL}/api/chats/${id}`),
  deleteChat: (data: { chatId: string; userId: string }) =>
    axios.delete(`${NEXT_PUBLIC__AI_API_URL}/api/chats/${data.chatId}`, {
      data: {
        userId: data.userId,
      },
    }),
  changeNameChat: (data: { chatId: string; userId: string; title: string }) =>
    axios.patch(`${NEXT_PUBLIC__AI_API_URL}/api/chats/title/${data.chatId}`, {
      userId: data.userId,
      title: data.title,
    }),

  toggleChat: (id: string) =>
    axios.patch(`${NEXT_PUBLIC__AI_API_URL}/api/chats/toggle/${id}`),
  // make message (with make chat if he not in chat)
  askAiAssistant: (data: askAI) =>
    axios.post(`${NEXT_PUBLIC__AI_API_URL}/api/chat/DMT-1-flash`, data),
};

export default aiAssistantService;
