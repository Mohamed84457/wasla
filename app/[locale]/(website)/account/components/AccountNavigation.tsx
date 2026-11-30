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
import type { LucideIcon } from "lucide-react";

type NavigationItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const AccountNavigation = () => {
  const t = useTranslations("Account");
  const tNav = useTranslations("Account.navigation");
  const pathname = usePathname();

  const { user } = useAppSelector((state) => state.auth);

  const isProfessional = user?.roles?.includes("Provider") ?? false;

  const items: NavigationItem[] = [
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

    ...(isProfessional
      ? [
          {
            label: "provider configration",
            description: "verified & change avilability",
            href: "/account/provider/config",
            icon: BriefcaseBusiness,
          },
          {
            label: "provider info",
            description: "provider profile information",
            href: "/account/provider",
            icon: UserRound,
          },
        ]
      : []),
  ];

  const isActiveRoute = (href: string) => {
    return pathname === href;
  };

  return (
    <nav aria-label={tNav("accountHeader")} className="space-y-6">
      <div>
        <h3 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {tNav("accountHeader")}
        </h3>

        <div className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  group relative flex items-center gap-3
                  rounded-xl px-3 py-3
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-accent text-primary-color"
                      : "text-secondary-text hover:bg-muted hover:text-primary-text"
                  }
                `}
              >
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  className={`
                    shrink-0 transition-colors duration-200
                    ${
                      isActive
                        ? "text-primary-color"
                        : "text-muted-foreground group-hover:text-primary-color"
                    }
                  `}
                />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{item.label}</p>

                  <p className="truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {isActive && (
                  <span className="absolute right-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-l-full bg-primary-color" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default AccountNavigation;
