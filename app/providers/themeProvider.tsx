
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getThemeCookie,
  setThemeCookie,
  type ThemeType,
} from "@/app/lib/cookies/themecookies";

interface ThemeContextType {
  theme: ThemeType;
  toggleTheme: () => void;
  changeTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeType>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = getThemeCookie();

    if (savedTheme) {
      setTheme(savedTheme);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    setThemeCookie(theme);
  }, [theme, mounted]);

  const changeTheme = useCallback((newTheme: ThemeType) => {
    setTheme(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, changeTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
