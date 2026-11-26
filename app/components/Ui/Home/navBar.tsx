"use client";

import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// dispatches
import { getUnReadCount } from "@/app/features/notification/notificationThunks";
// icons
import { UserRound, BriefcaseBusiness } from "lucide-react";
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
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/waslalogo.png"
            alt="Application Logo"
            width={45}
            height={45}
            className="h-11 w-11 object-contain"
          />

          <span className="text-2xl font-bold text-primary-color">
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
                className="rounded-lg border border-primary-color px-5 py-2.5 font-semibold text-primary-color transition hover:bg-accent"
              >
                {t("login")}
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-primary-color px-5 py-2.5 font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover"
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

// "use client";

// import { useCallback, useEffect, useMemo } from "react";
// import Image from "next/image";

// // Store
// import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

// // Thunks
// import { getUnReadCount } from "@/app/features/notification/notificationThunks";

// // Navigation
// import { Link, usePathname, useRouter } from "@/i18n/navigation";

// // Components
// import { Skeleton } from "@/components/ui/skeleton";
// import NotificationBell from "./notificationBell";
// import { DropdownMenuAvatar } from "./dropdownAvatar";
// import { NavbarProfile } from "./navBarProfile";

// // Translation
// import { useTranslations } from "next-intl";

// const Navbar = () => {
//   const dispatch = useAppDispatch();
//   const router = useRouter();
//   const pathname = usePathname();

//   const t = useTranslations("Navbar");

//   const { user, isInitialized, isInitializing } = useAppSelector(
//     (state) => state.auth
//   );

//   const { unreadCountLoading, unreadCount } = useAppSelector(
//     (state) => state.notifications
//   );

//   // Navigation
//   const navigations = useMemo(
//     () => [
//       { label: t("home"), path: "/" },
//       { label: t("services"), path: "/#services" },
//       { label: t("contactUs"), path: "/#contactUs" },
//       { label: t("about"), path: "/about" },
//     ],
//     [t]
//   );

//   // Active route
//   const isActiveRoute = useCallback(
//     (href: string) => {
//       if (href === "/") return pathname === "/";

//       if (href.startsWith("/#")) {
//         // Hash navigation belongs to the home page.
//         return pathname === "/";
//       }

//       return pathname === href || pathname.startsWith(`${href}/`);
//     },
//     [pathname]
//   );

//   // Fetch unread notifications
//   useEffect(() => {
//     if (!isInitialized || !user) return;

//     dispatch(getUnReadCount());
//   }, [dispatch, isInitialized, user?.id]);

//   // Notification navigation
//   const handleNotificationClick = () => {
//     if (!user || !isInitialized) return;

//     router.push("/notifications");
//   };

//   const isAuthLoading = isInitializing || !isInitialized;

//   return (
//     <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
//       <div className="mx-auto flex max-w-8xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

//         {/* Logo */}
//         <Link href="/" className="flex shrink-0 items-center gap-2">
//           <Image
//             src="/waslalogo.png"
//             alt="Wasla"
//             width={45}
//             height={45}
//             priority
//             className="h-10 w-10 object-contain"
//           />

//           <span className="text-xl font-bold text-primary-color sm:text-2xl">
//             {t("brand")}
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
//           {navigations.map(({ label, path }) => {
//             const active = isActiveRoute(path);

//             return (
//               <Link
//                 key={path}
//                 href={path}
//                 aria-current={active ? "page" : undefined}
//                 className={`
//                   border-b-2 py-1 font-medium transition-colors duration-200
//                   ${
//                     active
//                       ? "border-primary-color font-semibold text-primary-color"
//                       : "border-transparent text-primary-text hover:text-primary-color"
//                   }
//                 `}
//               >
//                 {label}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Authentication & Profile */}
//         <div className="flex shrink-0 items-center gap-2 sm:gap-3">
//           {isAuthLoading ? (
//             <div className="flex items-center gap-2">
//               <Skeleton className="h-10 w-20 sm:w-28" />
//               <Skeleton className="h-10 w-10 rounded-full" />
//             </div>
//           ) : !user ? (
//             <>
//               <Link
//                 href="/login"
//                 className="rounded-lg border border-primary-color px-3 py-2 text-sm font-semibold text-primary-color transition hover:bg-accent sm:px-5 sm:py-2.5 sm:text-base"
//               >
//                 {t("login")}
//               </Link>

//               <Link
//                 href="/register"
//                 className="rounded-lg bg-primary-color px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-hover sm:px-5 sm:py-2.5 sm:text-base"
//               >
//                 {t("register")}
//               </Link>
//             </>
//           ) : (
//             <>
//               <NavbarProfile />

//               {unreadCountLoading ? (
//                 <Skeleton className="h-10 w-10 rounded-full" />
//               ) : (
//                 <NotificationBell
//                   count={unreadCount}
//                   onClick={handleNotificationClick}
//                 />
//               )}

//               <DropdownMenuAvatar />
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;
