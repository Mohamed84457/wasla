import Cookies from "js-cookie";

export type ThemeType = "dark" | "light";

const THEME_COOKIE = "wasla-theme";

const cookieOptions = {
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export const setThemeCookie = (theme: ThemeType) => {
  Cookies.set(THEME_COOKIE, theme, {
    ...cookieOptions,
    expires: 365,
  });
};

export const getThemeCookie = (): ThemeType | undefined => {
  if (typeof window === "undefined") return undefined;

  const theme = Cookies.get(THEME_COOKIE);

  if (theme === "dark" || theme === "light") {
    return theme;
  }

  return undefined;
};
