"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { Provider } from "react-redux";

import { makeStore, type AppStore } from "@/app//lib/store";

import { initializeAuth } from "@/app/features/auth/auththunks";

import { sessionExpired } from "@/app/features/auth/authSlice";

import { setSessionExpiredHandler } from "@/app/lib/axios";


export default function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState<AppStore>(() => makeStore());
  const initializationStarted = useRef(false);

  useEffect(() => {
    // Connect an Axios refresh failure to Redux.
    setSessionExpiredHandler(() => {
      store.dispatch(sessionExpired());
    });

    // Restore the session only once for this provider instance.
    if (!initializationStarted.current) {
      initializationStarted.current = true;
      void store.dispatch(initializeAuth());
    }

    return () => {
      setSessionExpiredHandler(null);
    };
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
