import { combineReducers, configureStore } from "@reduxjs/toolkit";

import authReducer from "@/app/features/auth/authSlice";

const rootReducer = combineReducers({
  auth: authReducer,
});

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
  });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];