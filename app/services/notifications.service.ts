import { api } from "../lib/axios";
// types
import {
  getNotificationsRequest,
  getNotificationResponse,
} from "../types/notification";
const notificationService = {
  getNotifications: (data: getNotificationsRequest) =>
    api.get<getNotificationResponse>("/api/Notifications", {
      params: data,
    }),
  unreadCount: () => api.get<number>("/api/Notifications/unread-count"),
  readNotification: (id: string) => api.post(`/api/Notifications/${id}/read`),
  readNotifications: () => api.post("/api/Notifications/read-all"),
};

export default notificationService;
