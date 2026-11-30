"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";

import {
  stopNotificationConnection,
  startNotificationConnection,
} from "../lib/webSocket/notificationConnection";

interface Props {
  children: React.ReactNode;
}

export default function NotificationRealtimeProvider({ children }: Props) {
  const dispatch = useAppDispatch();

  const { user, isInitialized } = useAppSelector((state) => state.auth);

  const isAuthenticated = Boolean(user);
  const userId =
    user?.id ?? (user as { userId?: string } | null)?.userId ?? null;

  useEffect(() => {
    if (!isInitialized) {
      return;
    }

    if (!isAuthenticated) {
      void stopNotificationConnection(dispatch);
      return;
    }

    let isMounted = true;

    startNotificationConnection(dispatch).catch((error) => {
      if (isMounted) {
        console.error("Unable to start chat connection:", error);
      }
    });

    return () => {
      isMounted = false;
      void stopNotificationConnection(dispatch);
    };
  }, [dispatch, isInitialized, isAuthenticated, userId]);

  return <>{children}</>;
}
