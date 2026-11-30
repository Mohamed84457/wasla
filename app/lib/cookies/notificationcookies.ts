import Cookies from "js-cookie";

export type notificationSoundType = "on" | "off";

const NOTIFICATIO_SOUND_COOKIE = "wasla-notification-sound";

const cookieOptions = {
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export const setNotificationSoundCookie = (notification: notificationSoundType) => {
  Cookies.set(NOTIFICATIO_SOUND_COOKIE, notification, {
    ...cookieOptions,
    expires: 365,
  });
};

export const getNotificationSoundCookie = (): notificationSoundType | undefined => {
  if (typeof window === "undefined") return undefined;

  const notification = Cookies.get(NOTIFICATIO_SOUND_COOKIE);

  if (notification === "on" || notification === "off") {
    return notification;
  }

  return undefined;
};
