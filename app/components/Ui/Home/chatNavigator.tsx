"use client";

import { usePathname, Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

import { Home, MessagesSquare, Sparkles } from "lucide-react";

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

  // Wait for authentication initialization
  if (!isInitialized || isLoading || isInitializing) {
    return (
      <div
        className={`fixed bottom-25 flex flex-col items-center gap-10  ${
          locale === "ar" ? "right-8" : "left-8"
        }  rounded-xl`}
      >
        <Skeleton className="w-10 h-10 my-1" />
        <Skeleton className="w-15 h-15 my-1" />
      </div>
    );
  }

  // Only authenticated users can access chat
  if (!user) return null;

  const existInchatOrAi =
    pathname.startsWith("/chat") || pathname.startsWith("/ai-chat");
  // Hide on chat pages

  if (existInchatOrAi)
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              href="/"
              aria-label="Home page"
              title={"Home"}
              className={`fixed  bottom-25 ${locale == "ar" ? "right-8" : "left-8"} z-[500] group flex h-15 w-15 items-center justify-center
      rounded-xl bg-primary-color text-primary-foreground shadow-lg
      transition-all duration-300
      hover:-translate-y-1 hover:scale-105 hover:bg-primary-hover
      hover:shadow-xl active:scale-95
       
      `}
            >
              <Home
                size={26}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </Link>
          }
        />
        <TooltipContent>
          <p>Home</p>
        </TooltipContent>
      </Tooltip>
    );

  return (
    <div
      className={` fixed bottom-25 z-[500] ${
        locale === "ar" ? "right-10" : "left-10"
      } flex flex-col  gap-10 items-center justify-between `}
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              href={"/ai-chat"}
              className="    bg-secondary-color p-2 rounded-xl text-primary-text transform hover:bg-secondary-hover hover:scale-110  transition-all duration-150 cursor-pointer hover:-translate-y-1    hover:shadow-xl active:scale-95 "
            >
              <Sparkles size={26} className="text-gray-200" />
            </Link>
          }
        />
        <TooltipContent>
          <p>ai assistant</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              href="/chat"
              aria-label="Open chat"
              title={t("chat")}
              className={` group flex h-15 w-15 items-center justify-center
      rounded-xl bg-primary-color text-primary-foreground shadow-lg
      transition-all duration-300
      hover:-translate-y-1 hover:scale-105 hover:bg-primary-hover
      hover:shadow-xl active:scale-95
       
      `}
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
    </div>
  );
}
