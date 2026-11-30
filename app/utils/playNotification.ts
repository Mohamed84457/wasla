import { getNotificationSoundCookie } from "../lib/cookies/notificationcookies";

const audioCache = new Map<string, HTMLAudioElement>();

export const playNotificationSound = (sound: string) => {
  if (typeof window === "undefined") return;
  const restrictNotificationSound = getNotificationSoundCookie();
  if (restrictNotificationSound === "off") return;
  let audio = audioCache.get(sound);

  if (!audio) {
    audio = new Audio(`/sounds/${sound}.mp3`);
    audio.volume = 0.5;
    audioCache.set(sound, audio);
  }

  audio.currentTime = 0;

  audio.play().catch((error) => {
    console.warn("Unable to play notification sound:", error);
  });
};
