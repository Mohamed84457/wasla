import { combineReducers, configureStore } from "@reduxjs/toolkit";

import authReducer from "@/app/features/auth/authSlice";
import chatReducer from "@/app/features/chat/chatSlice";
import notificationReducer from "@/app/features/notification/NotificationSlice";
import providerProfileReducer from "@/app/features/prodiverProfile/providerProfileSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  chat: chatReducer,
  notifications: notificationReducer,
  providerProfile: providerProfileReducer,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
