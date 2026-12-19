"use client";

// icons
import { UserRound } from "lucide-react";
import { BriefcaseBusiness } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
// components
import CustomerLeftSide from "./components/customerLeftSide";
import ProviderLeftSide from "./components/providerLeftSide";

export default function RegisterLayout({ children }: { children: ReactNode }) {
  const t = useTranslations("Auth.register");
  const pathname = usePathname();
  const isProvider = pathname === "/register/provider";

  const tabClass = (active: boolean) =>
    `flex-1 rounded-lg px-4 py-3 text-sm  transition-colors flex items-center justify-center gap-2 ${
      active
        ? "text-primary-color bg-surface shadow-sm"
        : "text-secondary-text hover:bg-muted"
    }`;

  return (
    // full page

    <main className="flex min-h-screen w-full items-center justify-center p-4 md:p-8">
      {/* Main content */}
      <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl shadow-xl md:grid-cols-12">
        {/* Left section */}
        {isProvider ? <ProviderLeftSide /> : <CustomerLeftSide />}
        {/* Left section */}

        {/* Right section */}
        <div className="col-span-1 p-6  sm:p-10 md:col-span-7">
          {/* fixed button */}
          <div className="flex flex-col  gap-2 ">
            <h1 className="text-sm text-secondary-text ">
              {t("selectAccountType")}
            </h1>
            <div className="flex gap-2 p-2 bg-gray-100 rounded-xl  ">
              <Link href={"/register"} className={`${tabClass(!isProvider)} `}>
                <UserRound />
                {t("customerTab")}
              </Link>
              <Link
                href={"/register/provider"}
                className={`${tabClass(isProvider)} `}
              >
                <BriefcaseBusiness />
                {t("providerTab")}
              </Link>
            </div>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </main>
  );
}
