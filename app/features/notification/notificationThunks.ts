import { createAsyncThunk } from "@reduxjs/toolkit";

import notificationService from "@/app/services/notifications.service";

import type {
  getNotificationsRequest,
  getNotificationResponse,
} from "@/app/types/notification";

export const fetchNotifications = createAsyncThunk<
  getNotificationResponse,
  getNotificationsRequest,
  { rejectValue: string }
>("notifications/fetchNotifications", async (params, { rejectWithValue }) => {
  try {
    const { data } = await notificationService.getNotifications(params);
    return data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Failed to fetch notifications",
    );
  }
});

export const markNotificationAsRead = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("notifications/markAsRead", async (id, { rejectWithValue }) => {
  try {
    await notificationService.readNotification(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Failed to mark notification as read",
    );
  }
});

export const markAllNotificationsAsRead = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>("notifications/markAllAsRead", async (_, { rejectWithValue }) => {
  try {
    await notificationService.readNotifications();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ||
        "Failed to mark all notifications as read",
    );
  }
});
export const getUnReadCount = createAsyncThunk<
  number,
  void,
  { rejectValue: string }
>("notifications/getunReadCount", async (_, { rejectWithValue }) => {
  try {
    const { data } = await notificationService.unreadCount();
    return data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ||
        "Failed to get unread count notifications ",
    );
  }
});
