import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Supported languages
  locales: ["ar", "en"],

  // Default language
  defaultLocale: "ar",

  // URLs will always contain the locale
  localePrefix: "always",

  // Remember the language preference
  localeCookie: {
    name: "WASLA_LOCALE",
    maxAge: 60 * 60 * 24 * 365, // 1 year,
    priority: "high",
  },
});

export type Locale = (typeof routing.locales)[number];
