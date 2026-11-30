import * as signalR from "@microsoft/signalr";

import { AppDispatch } from "../store";

import { getValidAccessToken } from "../axios";
// types
import { notification } from "@/app/types/notification";
// store
import { receivedNotification } from "@/app/features/notification/NotificationSlice";
// toast
import { toast } from "sonner";
// utils
import { formateDate } from "@/app/utils/formatDate";
import { playNotificationSound } from "@/app/utils/playNotification";
import { getNotificationSoundCookie } from "../cookies/notificationcookies";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://wasla-net.runasp.net";
const HUB_PATH =
  process.env.NEXT_PUBLIC_NOTIFICATION_HUB_URL ?? "/hubs/notifications";
const HUB_URL = `${BASE_URL.replace(/\/+$/, "")}/${HUB_PATH.replace(/^\/+/, "")}`;
let connection: signalR.HubConnection | null = null;
let startingPromise: Promise<void> | null = null;
let stoppingPromise: Promise<void> | null = null;
let desiredConnected = false;
let retryCancel: (() => void) | null = null;

const waitWithCancel = (ms: number) =>
  new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => {
      retryCancel = null;
      resolve(true);
    }, ms);
    retryCancel = () => {
      clearTimeout(timer);
      retryCancel = null;
      resolve(false);
    };
  });

// create notification connection
const createConnection = (dispatch: AppDispatch) => {
  if (connection) return connection;

  connection = new signalR.HubConnectionBuilder()
    .withUrl(HUB_URL, {
      accessTokenFactory: async () => (await getValidAccessToken()) ?? "",
    })
    .withAutomaticReconnect([0, 2000, 10000, 30000])
    .configureLogging(signalR.LogLevel.Information)
    .build();

  // 1. ReceiveNotification (server -> client on conversation group)
  connection.on("ReceiveNotification", (notification: notification) => {
    if (getNotificationSoundCookie() != "off") {
      playNotificationSound("notification2");
    }
    toast(notification.message, {
      description: formateDate(notification.createdAt),
      position: "top-center",
    });

    dispatch(receivedNotification({ notification }));
  });

  return connection;
};

// start notification connection
export const startNotificationConnection = async (dispatch: AppDispatch) => {
  if (typeof window === "undefined") return;

  desiredConnected = true;

  if (stoppingPromise) {
    await stoppingPromise;
  }

  if (!desiredConnected) {
    return;
  }

  const hub = createConnection(dispatch);

  if (hub.state === signalR.HubConnectionState.Connected) {
    console.log("notification hub connected");
    return;
  }

  hub.onreconnecting((error) => {
    console.warn("Notification hub reconnecting:", error);
  });

  hub.onreconnected((connectionId) => {
    console.log("Notification hub reconnected:", connectionId);
  });

  hub.onclose((error) => {
    console.warn("Notification hub closed:", error);
  });

  if (startingPromise) {
    return startingPromise;
  }

  startingPromise = (async () => {
    const delays = [1000, 3000, 5000];

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      if (!desiredConnected) return;

      try {
        await hub.start();

        if (!desiredConnected) {
          return;
        }

        console.log("notification hub connected successfully");

        return;
      } catch (error) {
        if (!desiredConnected) return;

        console.error("SignalR connection error:", error);

        if (attempt === delays.length) {
          throw error;
        }

        const shouldContinue = await waitWithCancel(delays[attempt]);
        if (!shouldContinue || !desiredConnected) return;
      }
    }
  })().finally(() => {
    startingPromise = null;
  });

  return startingPromise;
};

// stop notification connection
export const stopNotificationConnection = async (dispatch: AppDispatch) => {
  desiredConnected = false;
  retryCancel?.();

  // Yield a microtask so React Strict Mode remounts can cancel teardown before stopping
  await Promise.resolve();
  if (desiredConnected) {
    return;
  }

  const pendingStart = startingPromise;
  if (pendingStart) {
    try {
      await pendingStart;
    } catch {
      // Ignore initial connection failure
    }
  }

  if (desiredConnected) {
    return;
  }

  if (stoppingPromise) {
    await stoppingPromise;
    return;
  }

  stoppingPromise = (async () => {
    if (connection) {
      try {
        await connection.stop();
      } finally {
        connection = null;
      }
    }
  })().finally(() => {
    stoppingPromise = null;
  });

  await stoppingPromise;
};
