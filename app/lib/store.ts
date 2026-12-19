import { combineReducers, configureStore } from "@reduxjs/toolkit";

import authReducer from "@/app/features/auth/authSlice";
import chatReducer from "@/app/features/chat/chatSlice";
import notificationReducer from "@/app/features/notification/NotificationSlice";
import providerProfileReducer from "@/app/features/prodiverProfile/providerProfileSlice";
import categoriesReducer from "@/app/features/admin/categories/categoriesSlice";
import chatAssistantReducer from "@/app/features/ai/aiSlice";
import providerOfferingsReducer from "@/app/features/providerOfferings/providerOfferingsSlice";
import serviceRequestsReducer from "@/app/features/serviceRequests/serviceRequestSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  chat: chatReducer,
  notifications: notificationReducer,
  providerProfile: providerProfileReducer,
  adminCategories: categoriesReducer,
  chatAssistant: chatAssistantReducer,
  myProviderOfferings: providerOfferingsReducer,
  serviceRequests: serviceRequestsReducer,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
