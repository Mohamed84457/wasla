"use client";

import { Link, usePathname } from "@/i18n/navigation";
import {
  UserRound,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  BriefcaseBusiness,
  CreditCard,
} from "lucide-react";

import { useAppSelector } from "@/app/hooks/redux";
import { useTranslations } from "next-intl";

const AccountNavigation = () => {
  const t = useTranslations("Account");
  const tNav = useTranslations("Account.navigation");
  const pathname = usePathname();

  const { user } = useAppSelector((state) => state.auth);

  const roles: string[] = user?.roles ?? [];
  const isProfessional = roles.includes("provider");

  const sections = [
    {
      title: tNav("accountHeader"),
      items: [
        {
          label: t("personalInformationTitle"),
          description: t("personalInformationDesc"),
          href: "/account/personal-information",
          icon: UserRound,
        },
        {
          label: t("securityPrivacyTitle"),
          description: t("securityPrivacyDesc"),
          href: "/account/security",
          icon: ShieldCheck,
        },
        {
          label: t("notificationsTitle"),
          description: t("notificationsDesc"),
          href: "/account/notifications",
          icon: Bell,
        },
        {
          label: t("preferencesTitle"),
          description: t("preferencesDesc"),
          href: "/account/preferences",
          icon: SlidersHorizontal,
        },
      ],
    },
    ...(isProfessional
      ? [
          {
            title: tNav("professionalHeader"),
            items: [
              {
                label: t("providerProfileTitle"),
                description: t("providerProfileDesc"),
                href: "/account/provider",
                icon: BriefcaseBusiness,
              },
              {
                label: t("paymentSettingsTitle"),
                description: t("paymentSettingsDesc"),
                href: "/account/provider/payments",
                icon: CreditCard,
              },
            ],
          },
        ]
      : []),
  ];

  return (
    <nav className="space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {section.title}
          </h3>

          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 transition ${
                    isActive
                      ? "bg-accent text-primary-color"
                      : "text-secondary-text hover:bg-muted hover:text-primary-text"
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className={isActive ? "text-primary-color" : "text-muted-foreground"}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
};

export default AccountNavigation;
