import {
  aiMessageResponse,
  chat,
  conversationType,
} from "@/app/types/aiAssistant";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// thunks
import {
  changeChatName,
  deleteChat,
  getActiveChats,
  getChat,
  makeUser,
  newMessageChat,
} from "./aithunks";
import { nullable, uuid } from "zod";
import { StaticPrefetchDisabled } from "next/dist/shared/lib/app-router-types";

interface conversation {
  role: "user" | "assistanr";
  content: string;
  createdAt: string;
}

type initialState = {
  chats: chat[] | null;
  activeChat?: string;
  loading: boolean;
  error: string | null;
  isauth: boolean;
  isauthing: boolean;
  errorAuth: string | null;
  // new message with new chat
  messageingNewChat: boolean;
  errorMessageNewChat: string | null;
  // get chat
  fetchingChat: boolean;
  errorFetchingChat: string | null;
  chat: conversationType[] | null;
  //delete chat
  deletingChat: boolean;
  errorDeleteChat: string | null;

  // change chat name
  namingChat: boolean;
  errorNameChat: null | string;
};

const initialState: initialState = {
  chats: null,
  loading: false,
  error: null,
  isauth: false,
  isauthing: false,
  errorAuth: null,
  // new message with chat
  messageingNewChat: false,
  errorMessageNewChat: null,
  // fetching chat
  fetchingChat: false,
  errorFetchingChat: null,
  chat: null,
  //delete chat
  deletingChat: false,
  errorDeleteChat: null,
  // change chat name
  namingChat: false,
  errorNameChat: null,
};

const aiSlice = createSlice({
  name: "ai",
  initialState: initialState,
  reducers: {
    setNewChat: (
      state,
      action: PayloadAction<{ chatId: string; userId: string }>,
    ) => {
      state.activeChat = action.payload.chatId;
      const newChat: chat = {
        _id: action.payload.chatId,
        userId: action.payload.userId,
        title: "new chat",
        status: "active",
        lastMessageAt: null,
        lastMessagePreview: null,
        messageCount: 1,
        metadata: {
          locale: {
            enum: [],
            default: "en",
          },
          assistantType: {
            required: true,
          },
        },
        createdAt: String(Date.now()),
        updatedAt: String(Date.now()),
      };
      state.chats?.unshift(newChat);
    },
    addConversation: (
      state,
      action: PayloadAction<{
        userId: string;
        chatId: string;
        content: string;
        role: "user" | "assistant";
      }>,
    ) => {
      const newconversation: conversationType = {
        _id: String(new Date().toISOString()),
        chatId: action.payload.chatId,
        userId: action.payload.userId,
        role: action.payload.role,
        content: action.payload.content,
        sources: [],
        createdAt: String(new Date().toISOString()),
        updatedAt: String(new Date().toISOString()),
      };

      state.chat?.push(newconversation);
    },
    setActiveChat: (state, action: PayloadAction<string>) => {
      state.activeChat = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getActiveChats.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.activeChat;
      })
      .addCase(getActiveChats.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.chats = action.payload;
      })
      .addCase(getActiveChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Falid to get active chats";
      });

    builder
      .addCase(makeUser.pending, (state, action) => {
        state.isauthing = true;
        state.isauth = false;
        state.errorAuth = null;
      })
      .addCase(makeUser.fulfilled, (state, action) => {
        state.isauthing = false;
        state.isauth = true;
        state.errorAuth = null;
      })
      .addCase(makeUser.rejected, (state, action) => {
        state.isauthing = false;
        state.isauth = false;
        state.errorAuth = action.payload ?? "Falid to make account ";
      });
    // new ask ai message with chat
    builder
      .addCase(newMessageChat.pending, (state, action) => {
        state.messageingNewChat = true;
        state.errorMessageNewChat = null;
      })
      .addCase(newMessageChat.fulfilled, (state, action) => {
        state.messageingNewChat = false;
        state.errorMessageNewChat = null;
      })
      .addCase(newMessageChat.rejected, (state, action) => {
        state.messageingNewChat = false;
        state.errorMessageNewChat =
          action.payload ?? "Falid to get ai response";
      });
    builder
      .addCase(getChat.pending, (state, action) => {
        state.fetchingChat = true;
        state.errorFetchingChat = null;
        state.chat = null;
      })
      .addCase(getChat.fulfilled, (state, action) => {
        state.fetchingChat = false;
        state.errorFetchingChat = null;
        state.chat = action.payload.conversations;
      })
      .addCase(getChat.rejected, (state, action) => {
        state.fetchingChat = false;
        state.errorFetchingChat = action.payload ?? "Falid to fetch chat";
        state.chat = null;
      });
    builder
      .addCase(deleteChat.pending, (state, action) => {
        state.deletingChat = true;
        state.errorDeleteChat = null;
      })
      .addCase(deleteChat.fulfilled, (state, action: PayloadAction<string>) => {
        state.deletingChat = false;
        state.errorDeleteChat = null;
        const newchats = state.chats?.filter((c) => c._id !== action.payload);
        state.chats = newchats ? newchats : [];
      })
      .addCase(deleteChat.rejected, (state, action) => {
        state.deletingChat = false;
        state.errorDeleteChat = action.payload ?? "Falid to delete chat";
      });
    builder
      .addCase(changeChatName.pending, (state, acrion) => {
        state.namingChat = true;
        state.errorNameChat = null;
      })
      .addCase(
        changeChatName.fulfilled,
        (state, action: PayloadAction<{ chatId: string; title: string }>) => {
          state.namingChat = false;
          state.errorNameChat = null;

          const newChats = state.chats?.map((c) =>
            c._id == action.payload.chatId
              ? { ...c, title: action.payload.title }
              : c,
          );

          state.chats = newChats ?? [];
        },
      )
      .addCase(changeChatName.rejected, (state, action) => {
        state.namingChat = false;
        state.errorNameChat = action.payload ?? "Faild to chnaging chat name";
      });
  },
});

export default aiSlice.reducer;
export const { setNewChat, addConversation, setActiveChat } = aiSlice.actions;
