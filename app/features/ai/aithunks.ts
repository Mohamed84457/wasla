import aiAssistantService from "@/app/services/aiAssistant.service";
import {
  aiChatConversation,
  aiMessageRequest,
  aiMessageResponse,
  chat,
  newUser,
} from "@/app/types/aiAssistant";
import { getErrorMessage } from "@/app/utils/getErrorMessage";
import { createAsyncThunk } from "@reduxjs/toolkit";

// make user
const makeUser = createAsyncThunk<void, newUser, { rejectValue: string }>(
  "make-user",
  async (data, { rejectWithValue }) => {
    try {
      await aiAssistantService.makeUser(data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
// get active chat
const getActiveChats = createAsyncThunk<
  chat[],
  string,
  { rejectValue: string }
>("get-active-chats", async (id, { rejectWithValue }) => {
  try {
    const { data } = await aiAssistantService.getActiveChats(id);

    return data.chats;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// set message with new chat
const newMessageChat = createAsyncThunk<
  aiMessageResponse,
  aiMessageRequest,
  { rejectValue: string }
>("ask-ai-message", async (dataRequest, { rejectWithValue }) => {
  try {
    const { data } = await aiAssistantService.askAiAssistant(dataRequest);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// get chat
const getChat = createAsyncThunk<
  aiChatConversation,
  string,
  { rejectValue: string }
>("get-chat", async (id, { rejectWithValue }) => {
  try {
    const { data } = await aiAssistantService.getChat(id);
    console.log(data);
    return data;
  } catch (error) {
    console.log(rejectWithValue(getErrorMessage(error)));
    return rejectWithValue(getErrorMessage(error));
  }
});

// delete chat
const deleteChat = createAsyncThunk<
  string,
  { chatId: string; userId: string },
  { rejectValue: string }
>("delete-chat", async (data, { rejectWithValue }) => {
  try {
    await aiAssistantService.deleteChat(data);
    return data.chatId;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// change chat name
const changeChatName = createAsyncThunk<
  { chatId: string; title: string },
  { chatId: string; userId: string; title: string },
  { rejectValue: string }
>("change-chat-name", async (data, { rejectWithValue }) => {
  try {
    console.log(data);
    await aiAssistantService.changeNameChat(data);
    return { chatId: data.chatId, title: data.title };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export {
  getActiveChats,
  makeUser,
  newMessageChat,
  getChat,
  deleteChat,
  changeChatName,
};
