"use client";

import {
  getNotificationSoundCookie,
  setNotificationSoundCookie,
} from "@/app/lib/cookies/notificationcookies";
import { Bell, Check } from "lucide-react";
import { useEffect, useState } from "react";

export default function NotificationsSettings() {
  const [NotificationType, setNotificationType] = useState<"on" | "off">("on");
  const [saved, setSaved] = useState(false);
  const [change, setChange] = useState(false);

  useEffect(() => {
    const type = getNotificationSoundCookie();
    if (type) {
      setNotificationType(type);
    }
  }, []);

  const handleSave = () => {
    setNotificationSoundCookie(NotificationType);
    setSaved(true);
    setChange(false);
  };

  const resetSetting = () => {
    setSaved(false);
    setNotificationSoundCookie("on");
    setNotificationType("on");
    setChange(false);
  };

  const handelChange = (e: any) => {
    setNotificationType(e.target.value);
    setChange(true);
  };
  return (
    <div className="mx-auto w-full space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Bell className="text-primary" size={23} />
          <h2 className="text-xl font-bold text-foreground">
            Notification Settings
          </h2>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage how and when you receive notifications from Wasla.
        </p>
      </div>
      <div className="flex flex-col gap-4  p-2 sm:flex-row  sm:justify-between">
        <div className="flex gap-3 items-center">
          <Bell
            size={40}
            className="border border-blue-500 p-1 rounded-md ring-2 ring-ring/2 text-blue-500 "
          />
          <div>
            <span>Mute Notification</span>
            <p className="text-secondary-text">
              Receive notifications on your device.
            </p>
          </div>
        </div>
        <select
          value={NotificationType}
          onChange={(e) => handelChange(e)}
          className="w-full appearance-none rounded-lg border border-input bg-surface px-4 py-2.5 pr-10 text-sm font-medium text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-ring/20 sm:w-52"
        >
          <option value={"on"}>on</option>
          <option value={"off"}>off</option>
        </select>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-green-600">
            <Check size={16} />
            Settings saved
          </span>
        )}

        <button
          type="button"
          onClick={() => resetSetting}
          className="rounded-xl  border border-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={!change}
          className="rounded-xl disabled:opacity-50 disabled:cursor-not-allowed bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
