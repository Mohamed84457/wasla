"use client";

import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// dispatches
import { getUnReadCount } from "@/app/features/notification/notificationThunks";
// icons
import { DropdownMenuAvatar } from "./dropdownAvatar";
// components
import NotificationBell from "./notificationBell";
import { Skeleton } from "@/components/ui/skeleton";
// translator
import { useTranslations } from "next-intl";
import { useEffect } from "react";
// router
import { useRouter } from "@/i18n/navigation";
import { NavbarProfile } from "./navBarProfile";

const Navbar = () => {
  // router
  const router = useRouter();

  const dispatch = useAppDispatch();
  const { user, isInitialized, isInitializing } = useAppSelector(
    (state) => state.auth,
  );
  const { unreadCountLoading, unreadCount } = useAppSelector(
    (state) => state.notifications,
  );

  useEffect(() => {
    (async () => {
      if (!user || !isInitialized) return;
      try {
        await dispatch(getUnReadCount()).unwrap();
      } catch (error) {
        console.error("Notification count error:", error);
      }
    })();
  }, [dispatch, user, isInitialized]);

  const handleClick = () => {
    if (user && isInitialized) {
      router.push("/notifications");
    }
  };

  // translator
  const t = useTranslations("Navbar");

  // pathname
  const pathName = usePathname();
  const isActiveRoute = (href: string) => {
    if (href === "/") return pathName === "/";
    if (href.startsWith("/#")) {
      const section = href.replace("/#", "");
      return pathName === `/${section}`;
    }
    return pathName === href || pathName.startsWith(href);
  };

  // navigations
  const navigarions = [
    { label: t("home"), path: "/" },
    { label: t("contactUs"), path: "/#contactUs" },
    { label: t("about"), path: "/about" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        
          <Link href="/" className="flex flex-col sm:flex-row items-center gap-2">
            <Image
              src="/waslalogo.png"
              alt="Application Logo"
              width={45}
              height={45}
              className="h-11 w-11 object-contain"
            />

            <span className="text-2xl font-bold text-primary-color hidden md:block">
              {t("brand")}
            </span>
          </Link>
       

        {/* Navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigarions.map((n) => {
            const active = isActiveRoute(n.path);
            return (
              <Link
                className={` transition-all  duration-150 font-medium  ${active ? " border-b-2 border-primary-color pb-1 font-semibold text-primary-color" : "text-primary-text hover:text-primary-color transition duration-100"}`}
                key={n.path}
                id={n.label}
                href={n.path}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* Authentication & profiles */}
        <div className="flex items-center gap-3">
          {isInitializing || !isInitialized ? (
            <div className="flex gap-2 items-center">
              <Skeleton className="h-13 w-30 " />
              <Skeleton className="h-12 w-12 rounded-full " />
            </div>
          ) : !user ? (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-primary-color px-5 py-2.5 font-semibold text-primary-color transition hover:bg-accent  text-center"
              >
                {t("login")}
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-primary-color px-5 py-2.5 font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover text-center"
              >
                {t("register")}
              </Link>
            </>
          ) : (
            <>
              <NavbarProfile />

              {unreadCountLoading ? (
                <Skeleton className="h-12 w-12 rounded-full" />
              ) : (
                <NotificationBell count={unreadCount} onClick={handleClick} />
              )}
              <DropdownMenuAvatar />
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
