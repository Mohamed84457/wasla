"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useAppSelector } from "@/app/hooks/redux";

import {
  House,
  Info,
  LogIn,
  UserPlus,
  Wrench,
  UsersRound,
  LayoutGrid,
  MapPinned,
  ClipboardList,
  MessagesSquare,
  Heart,
  FileText,
  UserRound,
  LayoutDashboard,
  BriefcaseBusiness,
  Wallet,
  CreditCard,
  Newspaper,
  Gavel,
  UserRoundCheck,
  ChartColumnBig,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { IconName, Isidebar } from "@/app/types/sideBar";

import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";

const Sidebar = ({
  navigation,
  homePath = "/",
}: {
  navigation: Isidebar[];
  homePath?: string;
}) => {
  // translator
  const t = useTranslations("Sidebar");

  const locale = useLocale();

  const pathname = usePathname();

  const { user, isInitialized } = useAppSelector((state) => state.auth);

  const isAuthenticated = !!user;

  const iconMap: Record<IconName, LucideIcon> = {
    House,
    Wrench,
    UsersRound,
    LayoutGrid,
    Info,
    MapPinned,
    ClipboardList,
    MessagesSquare,
    Heart,
    FileText,
    UserRound,
    LayoutDashboard,
    BriefcaseBusiness,
    Wallet,
    CreditCard,
    Newspaper,
    Gavel,
    UserRoundCheck,
    ChartColumnBig,
    ShieldCheck
  };

  const isActiveRoute = (href: string) =>
    href === homePath ? pathname === homePath : pathname.startsWith(href);

  const isArabic = locale === "ar";
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`group fixed ${isArabic ? "left-5" : "right-5"}  top-1/2 z-30 hidden -translate-y-1/2 lg:block  max-h-4/6  rounded-2xl  overflow-x-auto overscroll-x-contain  border  shadow-xl backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden `}
      >
        <div className="flex w-18 flex-col gap-2 overflow-hidden rounded-2xl border border-sidebar-border bg-sidebar/95 p-2 shadow-xl shadow-primary-color/10 backdrop-blur-md transition-[width] duration-300 ease-in-out group-hover:w-48">
          {/* Navigation Items */}
          {navigation.map((item) => {
            const Icon = iconMap[item.icon as IconName];
            const active = isActiveRoute(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                title={item.label}
                className={`flex items-center gap-3 rounded-xl p-4 transition-colors ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-secondary-text hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                {Icon && <Icon size={21} className="shrink-0" />}

                <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* Authentication Buttons */}
          {isInitialized && !isAuthenticated && (
            <>
              <div className="my-1 border-t border-sidebar-border" />

              <Link
                href="/login"
                title={t("login")}
                className="flex items-center gap-3 rounded-xl p-3 text-primary-color transition-colors hover:bg-sidebar-accent"
              >
                <LogIn size={21} className="shrink-0" />

                <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {t("login")}
                </span>
              </Link>

              <Link
                href="/register"
                title={t("register")}
                className="flex items-center gap-3 rounded-xl bg-primary-color p-3 text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <UserPlus size={21} className="shrink-0" />

                <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {t("register")}
                </span>
              </Link>
            </>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-3 left-1/2 z-50 flex w-[90%] max-w-md -translate-x-1/2 items-center gap-1 overflow-x-auto overscroll-x-contain rounded-2xl border border-sidebar-border/70 bg-sidebar/90 p-2 shadow-xl backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
        {navigation.map((item) => {
          const Icon = iconMap[item.icon as IconName];
          const active = isActiveRoute(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex min-w-[72px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 transition-all duration-200 ${
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-secondary-text hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              {Icon && <Icon size={20} strokeWidth={1.9} />}

              <span className="whitespace-nowrap text-[10px] font-semibold">
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Mobile Authentication */}
        {isInitialized && !isAuthenticated && (
          <Link
            href="/login"
            className="flex min-w-[72px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-primary-color px-3 py-2 text-primary-foreground shadow-md shadow-primary-color/20 transition-all hover:bg-primary-hover active:scale-95"
          >
            <LogIn size={20} strokeWidth={2} />

            <span className="whitespace-nowrap text-[10px] font-semibold">
              {t("login")}
            </span>
          </Link>
        )}
      </nav>
    </>
  );
};

export default Sidebar;
