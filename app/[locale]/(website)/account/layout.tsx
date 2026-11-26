"use client";
import { ReactNode } from "react";
import AccountNavigation from "./components/AccountNavigation";
import { AppBreadcrumb } from "@/app/components/Ui/Home/app-breadcrumb";
import { BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export default function AccountLayout({ children }: { children: ReactNode }) {
  const t = useTranslations("Account");

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}

        <header>
          <div className="pb-3 border-b-2">
            <AppBreadcrumb />
          </div>

          <div className="mb-8 mt-4">
            <div className="flex gap-3 items-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
                <BadgeCheck size={23} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary-text sm:text-3xl">
                  {t("title")}
                </h1>
                <p className="mt-2 text-sm text-secondary-text">{t("subtitle")}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
          {/* Main Content */}
          <section className="min-w-0">{children}</section>
          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-4 shadow-sm">
            <AccountNavigation />
          </aside>
        </div>
      </div>
    </main>
  );
}
