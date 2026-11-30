"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";

import {
  startChatConnection,
  stopChatConnection,
} from "../lib/webSocket/chatConnection";

interface Props {
  children: React.ReactNode;
}

export default function ChatRealtimeProvider({ children }: Props) {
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
      void stopChatConnection(dispatch);
      return;
    }

    let isMounted = true;

    startChatConnection(dispatch).catch((error) => {
      if (isMounted) {
        console.error("Unable to start chat connection:", error);
      }
    });

    return () => {
      isMounted = false;
      void stopChatConnection(dispatch);
    };
  }, [dispatch, isInitialized, isAuthenticated, userId]);

  return <>{children}</>;
}
