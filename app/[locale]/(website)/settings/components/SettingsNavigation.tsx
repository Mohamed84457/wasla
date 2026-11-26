"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Settings, ShieldCheck, Bell, BriefcaseBusiness } from "lucide-react";

import { useAppSelector } from "@/app/hooks/redux";
import { useTranslations } from "next-intl";

const SettingsNavigation = () => {
  const t = useTranslations("Settings");
  const pathname = usePathname();

  const { user } = useAppSelector((state) => state.auth);

  const roles: string[] = user?.roles ?? [];
  const isProfessional = roles.includes("Professional");

  const navigation = [
    {
      title: t("generalTitle"),
      description: t("generalDesc"),
      href: "/settings/general",
      icon: Settings,
    },
    {
      title: t("privacyTitle"),
      description: t("privacyDesc"),
      href: "/settings/privacy",
      icon: ShieldCheck,
    },
    {
      title: t("notificationsTitle"),
      description: t("notificationsDesc"),
      href: "/settings/notifications",
      icon: Bell,
    },
    ...(isProfessional
      ? [
          {
            title: t("professionalSettingsTitle"),
            description: t("professionalSettingsDesc"),
            href: "/settings/professional",
            icon: BriefcaseBusiness,
          },
        ]
      : []),
  ];

  return (
    <nav className="space-y-2">
      {navigation.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-start gap-3 rounded-xl p-3 transition ${
              active
                ? "bg-accent text-primary-color"
                : "text-secondary-text hover:bg-muted"
            }`}
          >
            <Icon
              size={20}
              className={`mt-0.5 shrink-0 ${
                active ? "text-primary-color" : "text-muted-foreground"
              }`}
            />

            <div className="min-w-0">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {item.description}
              </p>
            </div>
          </Link>
        );
      })}
    </nav>
  );
};

export default SettingsNavigation;
