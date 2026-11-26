
export type notification = {
  id: string;
  type: number;
  title: string;
  message: string;
  entityType: string;
  entityId: string;
  isRead: boolean;
  createdAt: string;
};
export type getNotificationsRequest={
    page?:number,
    pageSize?:number,
    unreadOnly?:boolean
}
export type getNotificationResponse = {
  items: notification[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};
