"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import {
  ShieldCheck,
  Lock,
  UserRound,
  Eye,
  MapPin,
  MessageCircle,
  Database,
  Download,
  Trash2,
  ChevronRight,
} from "lucide-react";

type PrivacyKey =
  | "publicProfile"
  | "onlineStatus"
  | "emailVisibility"
  | "phoneVisibility"
  | "locationSharing"
  | "allowMessages"
  | "searchVisibility";

type PrivacyItem = {
  key: PrivacyKey;
  title: string;
  description: string;
};

type PrivacySection = {
  title: string;
  description: string;
  icon: React.ReactNode;
  items: PrivacyItem[];
};

export default function PrivacySettingsPage() {
  const t = useTranslations("Settings.privacyPage");

  const [settings, setSettings] = useState<Record<PrivacyKey, boolean>>({
    publicProfile: true,
    onlineStatus: true,
    emailVisibility: false,
    phoneVisibility: false,
    locationSharing: false,
    allowMessages: true,
    searchVisibility: true,
  });

  const [showDeleteConfirmation, setShowDeleteConfirmation] =
    useState(false);

  // Toggle privacy settings
  const handleToggle = (key: PrivacyKey) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Download privacy settings
  const handleDownloadData = () => {
    const data = {
      privacySettings: settings,
      downloadedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "privacy-settings.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Privacy sections
  const sections: PrivacySection[] = [
    {
      title: t("profilePrivacy"),
      description: t("profilePrivacyDesc"),
      icon: <UserRound size={20} />,
      items: [
        {
          key: "publicProfile",
          title: t("publicProfile"),
          description: t("publicProfileDesc"),
        },
        {
          key: "onlineStatus",
          title: t("onlineStatus"),
          description: t("onlineStatusDesc"),
        },
      ],
    },
    {
      title: t("personalInformation"),
      description: t("personalInformationDesc"),
      icon: <Eye size={20} />,
      items: [
        {
          key: "emailVisibility",
          title: t("emailVisibility"),
          description: t("emailVisibilityDesc"),
        },
        {
          key: "phoneVisibility",
          title: t("phoneVisibility"),
          description: t("phoneVisibilityDesc"),
        },
      ],
    },
    {
      title: t("locationPrivacy"),
      description: t("locationPrivacyDesc"),
      icon: <MapPin size={20} />,
      items: [
        {
          key: "locationSharing",
          title: t("locationSharing"),
          description: t("locationSharingDesc"),
        },
      ],
    },
    {
      title: t("communicationPrivacy"),
      description: t("communicationPrivacyDesc"),
      icon: <MessageCircle size={20} />,
      items: [
        {
          key: "allowMessages",
          title: t("allowMessages"),
          description: t("allowMessagesDesc"),
        },
        {
          key: "searchVisibility",
          title: t("searchVisibility"),
          description: t("searchVisibilityDesc"),
        },
      ],
    },
  ];

  return (
    <div className="w-full space-y-6">

      {/* Page Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-primary-color">
          <ShieldCheck size={20} />

          <span className="text-sm font-semibold">
            {t("eyebrow")}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-primary-text">
          {t("title")}
        </h1>

        <p className="mt-2 text-sm text-secondary-text">
          {t("description")}
        </p>
      </div>

      {/* Privacy Information */}
      <div className="flex gap-4 rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">

        <div className="shrink-0 text-blue-600 dark:text-blue-400">
          <Lock size={24} />
        </div>

        <div>
          <h2 className="font-semibold text-blue-900 dark:text-blue-200">
            {t("privacyMatters")}
          </h2>

          <p className="mt-1 text-sm leading-6 text-blue-800 dark:text-blue-300">
            {t("privacyMattersDesc")}
          </p>
        </div>
      </div>

      {/* Privacy Sections */}
      <div className="space-y-5">
        {sections.map((section, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-5"
          >
            {/* Section Header */}
            <div className="mb-5 flex items-start gap-3">

              <div className="rounded-lg bg-accent p-3 text-primary-color">
                {section.icon}
              </div>

              <div>
                <h2 className="font-bold text-primary-text">
                  {section.title}
                </h2>

                <p className="mt-1 text-sm text-secondary-text">
                  {section.description}
                </p>
              </div>
            </div>

            {/* Settings Items */}
            <div className="divide-y divide-border">
              {section.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <h3 className="font-medium text-primary-text">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-secondary-text">
                      {item.description}
                    </p>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings[item.key]}
                    aria-label={item.title}
                    onClick={() => handleToggle(item.key)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                      settings[item.key]
                        ? "bg-primary-color"
                        : "bg-gray-300 dark:bg-slate-600"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                        settings[item.key]
                          ? "left-6"
                          : "left-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Data & Account */}
      <div className="rounded-xl border border-border bg-card p-5">

        <div className="mb-5 flex items-start gap-3">

          <div className="rounded-lg bg-accent p-3 text-primary-color">
            <Database size={20} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">
              {t("dataAccount")}
            </h2>

            <p className="mt-1 text-sm text-secondary-text">
              {t("dataAccountDesc")}
            </p>
          </div>
        </div>

        {/* Download Data */}
        <button
          type="button"
          onClick={handleDownloadData}
          className="flex w-full items-center justify-between gap-3 border-t border-border py-4 text-start transition hover:bg-accent/40"
        >
          <div className="flex items-center gap-3">

            <Download size={20} className="text-primary-color" />

            <div>
              <h3 className="font-medium text-primary-text">
                {t("downloadData")}
              </h3>

              <p className="mt-1 text-sm text-secondary-text">
                {t("downloadDataDesc")}
              </p>
            </div>
          </div>

          <ChevronRight
            size={20}
            className="shrink-0 text-secondary-text rtl:rotate-180"
          />
        </button>

        {/* Delete Account */}
        <button
          type="button"
          onClick={() => setShowDeleteConfirmation(true)}
          className="flex w-full items-center justify-between gap-3 border-t border-border py-4 text-start transition hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <div className="flex items-center gap-3">

            <Trash2 size={20} className="text-red-500" />

            <div>
              <h3 className="font-medium text-red-600 dark:text-red-400">
                {t("deleteAccount")}
              </h3>

              <p className="mt-1 text-sm text-secondary-text">
                {t("deleteAccountDesc")}
              </p>
            </div>
          </div>

          <ChevronRight
            size={20}
            className="shrink-0 text-secondary-text rtl:rotate-180"
          />
        </button>
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">

            <div className="mb-4 flex items-center gap-3">

              <div className="rounded-full bg-red-100 p-3 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                <Trash2 size={22} />
              </div>

              <h2 className="text-lg font-bold text-primary-text">
                {t("deleteConfirmTitle")}
              </h2>
            </div>

            <p className="mb-6 text-sm leading-6 text-secondary-text">
              {t("deleteConfirmDesc")}
            </p>

            <button
              type="button"
              onClick={() => setShowDeleteConfirmation(false)}
              className="w-full rounded-lg bg-primary-color px-5 py-3 font-medium text-white transition hover:opacity-90"
            >
              {t("cancel")}
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
