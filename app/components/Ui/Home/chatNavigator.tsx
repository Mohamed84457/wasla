"use client";

import { usePathname, Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

import { MessagesSquare } from "lucide-react";

import { useAppSelector } from "@/app/hooks/redux";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ChatNavigator() {
  const t = useTranslations("Navigation");

  const pathname = usePathname();
  const locale = useLocale();

  const { user, isLoading, isInitializing, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  // Hide on chat pages
  if (pathname.startsWith("/chat")) return null;

  // Wait for authentication initialization
  if (!isInitialized || isLoading || isInitializing) {
    return (
      <Skeleton
        className={`fixed bottom-8 ${
          locale === "ar" ? "right-8" : "left-8"
        } h-13 w-13 rounded-xl`}
      />
    );
  }

  // Only authenticated users can access chat
  if (!user) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            href="/chat"
            aria-label="Open chat"
            title={t("chat")}
            className={`fixed bottom-25 z-[500] ${
              locale === "ar" ? "right-10" : "left-10"
            } group flex h-15 w-15 items-center justify-center
      rounded-xl bg-primary-color text-primary-foreground shadow-lg
      transition-all duration-300
      hover:-translate-y-1 hover:scale-105 hover:bg-primary-hover
      hover:shadow-xl active:scale-95`}
          >
            <MessagesSquare
              size={26}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </Link>
        }
      />
      <TooltipContent>
        <p>{t("chat")}</p>
      </TooltipContent>
    </Tooltip>
  );
}
