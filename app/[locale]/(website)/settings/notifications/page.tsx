"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Bell,
  ShieldCheck,
  BriefcaseBusiness,
  MessageCircle,
  Mail,
  Clock,
} from "lucide-react";

type NotificationKey =
  | "enableNotifications"
  | "announcements"
  | "offersPromotions"
  | "newServiceRequests"
  | "requestStatusUpdates"
  | "serviceOffers"
  | "reviewsRatings"
  | "newMessages"
  | "messageSounds"
  | "serviceUpdates"
  | "messageNotifications"
  | "securityAlerts";

type Preferences = Record<NotificationKey, boolean>;

export default function NotificationsSettingsPage() {
  const t = useTranslations("Settings.notificationsPage");

  const [preferences, setPreferences] = useState<Preferences>({
    enableNotifications: true,
    announcements: true,
    offersPromotions: false,

    newServiceRequests: true,
    requestStatusUpdates: true,
    serviceOffers: true,
    reviewsRatings: true,

    newMessages: true,
    messageSounds: true,

    serviceUpdates: true,
    messageNotifications: false,
    securityAlerts: true,
  });

  const enabledCount = preferences.enableNotifications
  ? Object.entries(preferences).filter(
      ([key, value]) =>
        key !== "enableNotifications" && value
    ).length
  : 0;

  const togglePreference = (key: NotificationKey) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const notificationGroups = [
    {
      title: "generalNotifications",
      description: "generalNotificationsDesc",
      icon: Bell,
      items: [
        {
          key: "enableNotifications",
          title: "enableNotifications",
          description: "enableNotificationsDesc",
        },
        {
          key: "announcements",
          title: "announcements",
          description: "announcementsDesc",
        },
        {
          key: "offersPromotions",
          title: "offersPromotions",
          description: "offersPromotionsDesc",
        },
      ],
    },
    {
      title: "serviceNotifications",
      description: "serviceNotificationsDesc",
      icon: BriefcaseBusiness,
      items: [
        {
          key: "newServiceRequests",
          title: "newServiceRequests",
          description: "newServiceRequestsDesc",
        },
        {
          key: "requestStatusUpdates",
          title: "requestStatusUpdates",
          description: "requestStatusUpdatesDesc",
        },
        {
          key: "serviceOffers",
          title: "serviceOffers",
          description: "serviceOffersDesc",
        },
        {
          key: "reviewsRatings",
          title: "reviewsRatings",
          description: "reviewsRatingsDesc",
        },
      ],
    },
    {
      title: "messagesCommunication",
      description: "messagesCommunicationDesc",
      icon: MessageCircle,
      items: [
        {
          key: "newMessages",
          title: "newMessages",
          description: "newMessagesDesc",
        },
        {
          key: "messageSounds",
          title: "messageSounds",
          description: "messageSoundsDesc",
        },
      ],
    },
    {
      title: "emailNotifications",
      description: "emailNotificationsDesc",
      icon: Mail,
      items: [
        {
          key: "serviceUpdates",
          title: "serviceUpdates",
          description: "serviceUpdatesDesc",
        },
        {
          key: "messageNotifications",
          title: "messageNotifications",
          description: "messageNotificationsDesc",
        },
        {
          key: "securityAlerts",
          title: "securityAlerts",
          description: "securityAlertsDesc",
        },
      ],
    },
  ] as const;

  return (
    <div className="w-full rounded-2xl border border-border bg-card p-6 md:p-10">
      {/* Page Header */}
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-color">
          <Bell size={17} />
          <span>{t("eyebrow")}</span>
        </div>

        <h1 className="text-2xl font-bold text-primary-text">
          {t("title")}
        </h1>

        <p className="mt-2 text-sm text-secondary-text">
          {t("description")}
        </p>
      </div>

      {/* Notification Summary */}
      <div className="mb-5 flex items-center justify-between gap-4 rounded-xl border border-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-primary-text">
              {t("yourPreferences")}
            </h2>

            <p className="mt-1 text-xs text-secondary-text">
              {t("activePreferences", { count: enabledCount })}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          {t("enabled", { count: enabledCount })}
        </span>
      </div>

      {/* Notification Groups */}
      <div className="space-y-5">
        {notificationGroups.map((group) => {
          const GroupIcon = group.icon;

          return (
            <section
              key={group.title}
              className="overflow-hidden rounded-xl border border-border"
            >
              {/* Group Header */}
              <div className="flex items-center gap-3 border-b border-border p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
                  <GroupIcon size={19} />
                </div>

                <div>
                  <h2 className="font-semibold text-primary-text">
                    {t(group.title)}
                  </h2>

                  <p className="mt-1 text-xs text-secondary-text">
                    {t(group.description)}
                  </p>
                </div>
              </div>

              {/* Group Items */}
              <div className="divide-y divide-border px-4">
                {group.items.map((item) => {
                  const key = item.key as NotificationKey;
                  const isEnabled = preferences[key];

                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div>
                        <h3 className="text-sm font-medium text-primary-text">
                          {t(item.title)}
                        </h3>

                        <p className="mt-1 text-xs text-secondary-text">
                          {t(item.description)}
                        </p>
                      </div>

                      {/* Toggle */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isEnabled}
                        aria-label={t(item.title)}
                        onClick={() => togglePreference(key)}
                        className={`relative h-5 w-8 shrink-0 rounded-full transition-colors ${
                          isEnabled ? "bg-primary-color" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                            isEnabled ? "left-3.5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Important Notifications */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-border p-4">
        <Clock
          size={17}
          className="mt-0.5 shrink-0 text-secondary-text"
        />

        <div>
          <h3 className="text-sm font-medium text-primary-text">
            {t("importantNotifications")}
          </h3>

          <p className="mt-1 text-xs leading-5 text-secondary-text">
            {t("importantNotificationsDesc")}
          </p>
        </div>
      </div>
    </div>
  );
}