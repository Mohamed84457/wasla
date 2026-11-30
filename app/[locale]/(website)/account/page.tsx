"use client";

import { useMemo } from "react";
import { Link } from "@/i18n/navigation";
import {
  UserRound,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import AccountProfileCard from "./components/AccountProfileCard";
import { useAppSelector } from "@/app/hooks/redux";
import { useTranslations, useLocale } from "next-intl";

const AccountPage = () => {
  const t = useTranslations("Account");
  const locale = useLocale();

  const { user, isInitialized, isInitializing } = useAppSelector(
    (state) => state.auth,
  );

  const isRTL = locale === "ar";

  const isProfessional = user?.roles?.includes("Provider") ?? false;
  console.log("is provider", isProfessional);
  const accountSections = useMemo(
    () => [
      {
        title: t("personalInformationTitle"),
        description: t("personalInformationDesc"),
        href: "/account/personal-information",
        icon: UserRound,
      },
      {
        title: t("securityPrivacyTitle"),
        description: t("securityPrivacyDesc"),
        href: "/account/security",
        icon: ShieldCheck,
      },
      {
        title: t("notificationsTitle"),
        description: t("notificationsDesc"),
        href: "/account/notifications",
        icon: Bell,
      },
      
      ...(isProfessional
        ? [
            {
              title: "provider configration",
              description: "verified & change avilability",
              href: "/account/provider/config",
              icon: BriefcaseBusiness,
            },
            {
              title: "provider info",
              description: "provider profile information",
              href: "/account/provider",
              icon: UserRound,
            },
          ]
        : []),
    ],
    [t, isProfessional],
  );

  if (isInitializing || !isInitialized) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-32 rounded-2xl bg-muted" />
        <div className="h-8 w-40 rounded-lg bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-36 rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* Profile */}
      <AccountProfileCard />

      {/* Account Settings */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-primary-text">
          {t("accountSettings")}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {accountSections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                key={section.href}
                href={section.href}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-color/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color transition-colors group-hover:bg-primary-color group-hover:text-primary-foreground">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-primary-text">
                    {section.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-secondary-text">
                    {section.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-color">
                    {t("manage")}
                    <ArrowRight
                      size={15}
                      className={`transition-transform ${
                        isRTL
                          ? "rotate-180 group-hover:-translate-x-1"
                          : "group-hover:translate-x-1"
                      }`}
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default AccountPage;
