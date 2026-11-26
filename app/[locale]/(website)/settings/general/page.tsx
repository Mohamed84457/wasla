"use client";

import { useState, useTransition } from "react";
import { Globe, Palette, MapPin, Clock, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { useLocale } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";

import type { Locale } from "@/i18n/routing";
import { useTheme } from "@/app/providers/themeProvider";

const GeneralSettingsPage = () => {
  // change theme
  const { theme, changeTheme } = useTheme();

  const locale = useLocale();

  const router = useRouter();
  const pathname = usePathname();

  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (nextLocale: Locale) => {
    startTransition(() => {
      router.replace(pathname, {
        locale: nextLocale,
      });
    });
  };

  const t = useTranslations("Settings.generalPage");
  const [language, setLanguage] = useState("en");
  const [websiteTheme, setWebsiteTheme] = useState("light");

  const handleChangeTheme = (theme: string) => {
    setWebsiteTheme(theme);
    const filteredTheme = theme === "dark" ? "dark" : "light";
    changeTheme(filteredTheme);
  };

  const [currency, setCurrency] = useState("EGP");

  const selectClass =
    "w-full appearance-none rounded-lg border border-input bg-surface px-4 py-2.5 pr-10 text-sm font-medium text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-ring/20 sm:w-52";

  const settings = [
    {
      title: t("languageTitle"),
      description: t("languageDesc"),
      icon: Globe,
      content: (
        <div className="relative w-full sm:w-52">
          <select
            value={locale}
            disabled={isPending}
            onChange={(e) => handleLanguageChange(e.target.value as Locale)}
            className={selectClass}
          >
            <option value="en">English</option>

            <option value="ar">العربية</option>
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      ),
    },
    {
      title: t("appearanceTitle"),
      description: t("appearanceDesc"),
      icon: Palette,
      content: (
        <div className="relative w-full sm:w-52">
          <select
            value={theme}
            onChange={(e) => handleChangeTheme(e.target.value)}
            className={selectClass}
            aria-label={t("appearanceTitle")}
          >
            <option value="light">{t("light")}</option>
            <option value="dark">{t("dark")}</option>
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      ),
    },
    {
      title: t("currencyTitle"),
      description: t("currencyDesc"),
      icon: Clock,
      content: (
        <div className="relative w-full sm:w-52">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={selectClass}
            aria-label={t("currencyTitle")}
          >
            <option value="EGP">{t("egp")}</option>
            <option value="USD">{t("usd")}</option>
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-primary-text">{t("title")}</h2>
        <p className="mt-1 text-sm text-secondary-text">{t("description")}</p>
      </div>

      {/* Settings */}
      <div className="divide-y divide-border">
        {settings.map((setting) => {
          const Icon = setting.icon;

          return (
            <div
              key={setting.title}
              className="flex flex-col gap-4 py-6 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-primary-text">
                    {setting.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {setting.description}
                  </p>
                </div>
              </div>

              {setting.content}
            </div>
          );
        })}
      </div>

      {/* Location */}
      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-color">
            <MapPin size={20} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-primary-text">
              {t("locationTitle")}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("locationDesc")}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="w-full rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-primary-text transition hover:border-primary-color hover:text-primary-color sm:w-auto"
        >
          {t("manageLocation")}
        </button>
      </div>
    </div>
  );
};

export default GeneralSettingsPage;
