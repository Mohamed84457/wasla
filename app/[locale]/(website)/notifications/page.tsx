"use client";

import { useEffect } from "react";
// translator
import { useTranslations } from "next-intl";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "@/app/features/notification/notificationThunks";

import {
  Bell,
  BellRing,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Sparkles,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
// router
import { useRouter } from "@/i18n/navigation";
import { notification } from "@/app/types/notification";
export default function NotificationsPage() {
  // translator
  const t = useTranslations("NotificationPage");
  // router
  const router = useRouter();

  const dispatch = useAppDispatch();

  const {
    items,
    isLoading,
    unreadCount,
    page,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = useAppSelector((state) => state.notifications);

  useEffect(() => {
    dispatch(
      fetchNotifications({
        page: 1,
        pageSize: 10,
        unreadOnly: false,
      }),
    );
  }, [dispatch]);

  const handlePageChange = (newPage: number) => {
    dispatch(
      fetchNotifications({
        page: newPage,
        pageSize: 10,
        unreadOnly: false,
      }),
    );
  };

  const formatDate = (date: string) => {
    const notificationDate = new Date(date);

    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(notificationDate);
  };
  // handle click notification
  const handleClickNotification = (notification: notification) => {
    if (!notification.isRead) {
      dispatch(markNotificationAsRead(notification.id));
    }
    if (notification.entityType == "Conversation") {
      router.push(`/chat?chatId=${notification.entityId}`);
    }
    if (notification.entityType == "ProviderProfile") {
      router.push("/account/provider");
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-7">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-color">
              <Sparkles size={16} />
              {t("header")}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
              {t("title")}
            </h1>

            <p className="mt-1 text-sm text-secondary-text">
              {t("description")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-primary-color/20 bg-accent px-4 py-2.5">
              <BellRing size={17} className="text-primary-color" />

              <span className="text-sm font-semibold text-accent-foreground">
                {unreadCount} {t("unread")}
              </span>
            </div>

            <button
              onClick={() => dispatch(markAllNotificationsAsRead())}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-secondary-text shadow-sm transition hover:border-primary-color/40 hover:bg-accent hover:text-primary-color disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck size={17} />
              <span className="hidden sm:inline">{t("mark-all-read")}</span>
            </button>
          </div>
        </div>

        {/* Notifications Container */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2">
              <Bell size={18} className="text-secondary-text" />
              <h2 className="font-semibold text-primary-text">
                {t("Recent-activity")}
              </h2>
            </div>

            <span className="text-xs font-medium text-muted-foreground">
              {items.length} {t("notifications")}
            </span>
          </div>

          {isLoading ? (
            <div className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex gap-4 p-5 animate-pulse">
                  <Skeleton className="w-12 h-12 rounded-full " />

                  <div className="flex-1 space-y-3">
                    <Skeleton className="w-25 h-5  " />
                    <Skeleton className="w-25 h-5  " />
                    <Skeleton className="w-25 h-5  " />
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-accent">
                <Inbox size={36} className="text-primary-color" />
              </div>

              <h3 className="text-lg font-semibold text-primary-text">
                {t("EmptyPage.title")}
              </h3>

              <p className="mt-2 max-w-sm text-sm text-secondary-text">
                {t("EmptyPage.description")}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {items.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleClickNotification(notification)}
                  className={`group relative cursor-pointer flex gap-4 px-5 py-5 transition-colors duration-200 hover:bg-muted/60 sm:px-6 ${
                    !notification.isRead ? "bg-accent/40" : "bg-card"
                  }`}
                >
                  {/* Unread Indicator */}
                  {!notification.isRead && (
                    <div className="absolute bottom-0 left-0 top-0 w-1 bg-primary-color" />
                  )}

                  {/* Icon */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      notification.isRead
                        ? "bg-muted text-secondary-text"
                        : "bg-accent text-primary-color"
                    }`}
                  >
                    <Bell size={20} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm font-semibold ${
                          notification.isRead
                            ? "text-secondary-text"
                            : "text-primary-text"
                        }`}
                      >
                        {notification.title}
                      </h3>

                      {!notification.isRead && (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                          {t("New")}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-relaxed text-secondary-text">
                      {notification.message}
                    </p>

                    <p className="mt-2 text-xs font-medium text-muted-foreground">
                      {formatDate(notification.createdAt)}
                    </p>
                  </div>

                  {/* Actions */}
                  {!notification.isRead && (
                    <button
                      onClick={() =>
                        dispatch(markNotificationAsRead(notification.id))
                      }
                      title="Mark as read"
                      aria-label={`Mark ${notification.title} as read`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-primary-color"
                    >
                      <Check size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && items.length > 0 && (
            <div className="flex flex-col gap-4 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-secondary-text">
                {t("page")}
                <span className="font-semibold text-primary-text">
                  {page}
                </span>{" "}
                {t("of")}
                <span className="font-semibold text-primary-text">
                  {totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  disabled={!hasPreviousPage}
                  onClick={() => handlePageChange(page - 1)}
                  className="flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-secondary-text transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  {t("previous")}
                </button>

                <button
                  disabled={!hasNextPage}
                  onClick={() => handlePageChange(page + 1)}
                  className="flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-secondary-text transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t("next")}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          {t("footer-description")}
        </p>
      </div>
    </div>
  );
}
