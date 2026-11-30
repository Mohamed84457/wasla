import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type { notification } from "@/app/types/notification";

import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  getUnReadCount,
} from "./notificationThunks";

interface NotificationsState {
  items: notification[];

  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;

  unreadCount: number;
  unreadCountLoading: boolean;
  unreadCountError: string | null;

  isLoading: boolean;
  isMarkingAsRead: boolean;
  isMarkingAllAsRead: boolean;

  error: string | null;
}

const initialState: NotificationsState = {
  items: [],

  page: 1,
  pageSize: 10,
  totalCount: 0,
  totalPages: 0,
  hasPreviousPage: false,
  hasNextPage: false,

  unreadCount: 0,
  unreadCountLoading: false,
  unreadCountError: null,

  isLoading: false,
  isMarkingAsRead: false,
  isMarkingAllAsRead: false,

  error: null,
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,

  reducers: {
    receivedNotification: (
      state,
      action: PayloadAction<{
        notification: notification;
      }>,
    ) => {
      const { notification } = action.payload;

      state.totalCount += 1;
      state.unreadCount += 1;

      // Only update the items if we are viewing the first page.
      if (state.page === 1) {
        state.items.unshift(notification);

        // Keep the page size consistent.
        if (state.items.length > state.pageSize) {
          state.items.pop();
        }
      }

      // Recalculate pagination.
      state.totalPages = Math.ceil(state.totalCount / state.pageSize);

      state.hasNextPage = state.page < state.totalPages;
    },

    clearNotifications: (state) => {
      state.items = [];
      state.page = 1;
      state.totalCount = 0;
      state.totalPages = 0;
    },

    clearNotificationError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false;

        state.items = action.payload.items;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
        state.totalCount = action.payload.totalCount;
        state.totalPages = action.payload.totalPages;
        state.hasPreviousPage = action.payload.hasPreviousPage;
        state.hasNextPage = action.payload.hasNextPage;
      })

      .addCase(fetchNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
      })

      // fetch unreadcount notifications
      .addCase(getUnReadCount.pending, (state) => {
        ((state.unreadCountLoading = true), (state.unreadCountError = null));
      })
      .addCase(getUnReadCount.fulfilled, (state, action) => {
        ((state.unreadCountLoading = false),
          (state.unreadCountError = null),
          (state.unreadCount = action.payload));
      })
      .addCase(getUnReadCount.rejected, (state, action) => {
        ((state.unreadCountLoading = false),
          (state.unreadCountError =
            action.payload || "Failed to get unread count notifications"));
      })
      // Mark one notification as read
      .addCase(markNotificationAsRead.pending, (state) => {
        state.isMarkingAsRead = true;
        state.error = null;
      })

      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        state.isMarkingAsRead = false;

        const notification = state.items.find(
          (item) => item.id === action.payload,
        );

        if (notification && !notification.isRead) {
          notification.isRead = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })

      .addCase(markNotificationAsRead.rejected, (state, action) => {
        state.isMarkingAsRead = false;
        state.error = action.payload || "Failed to mark notification as read";
      })

      // Mark all notifications as read
      .addCase(markAllNotificationsAsRead.pending, (state) => {
        state.isMarkingAllAsRead = true;
        state.error = null;
      })

      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.isMarkingAllAsRead = false;

        state.items.forEach((item) => {
          item.isRead = true;
        });

        state.unreadCount = 0;
      })

      .addCase(markAllNotificationsAsRead.rejected, (state, action) => {
        state.isMarkingAllAsRead = false;
        state.error =
          action.payload || "Failed to mark all notifications as read";
      });
  },
});

export const {
  clearNotifications,
  clearNotificationError,
  receivedNotification,
} = notificationSlice.actions;

export default notificationSlice.reducer;
