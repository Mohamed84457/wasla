// types
import { Isidebar } from "@/app/types/sideBar";
// components
import Sidebar from "@/app/components/Ui/Home/sideBar";

import React from "react";
import { AppBreadcrumb } from "@/app/components/Ui/Home/app-breadcrumb";
import { getTranslations } from "next-intl/server";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("Navigation");
  const navigations: Isidebar[] = [
    { label: t("dashboard"), href: "/admin", icon: "LayoutDashboard" },
    {
      label: t("users"),
      href: "/admin/users",
      icon: "UsersRound",
    },
    {
      label: t("providers"),
      href: "/admin/providers",
      icon: "UserRoundCheck",
    },
    {
      label: t("services"),
      href: "/admin/services",
      icon: "BriefcaseBusiness",
    },
    {
      label: t("publicReports"),
      href: "/admin/publicReports",
      icon: "MapPinned",
    },
    {
      label: t("disputes"),
      href: "/admin/disputes",
      icon: "Gavel",
    },
    {
      label: t("posts"),
      href: "/admin/posts",
      icon: "Newspaper",
    },
    {
      label: t("payments"),
      href: "/admin/payments",
      icon: "CreditCard",
    },
  ];
  return (
    <main className="min-h-screen bg-background px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header>
          <div className="pb-3 border-b-2">
            <AppBreadcrumb />
          </div>
        </header>
        <Sidebar homePath="/admin" navigation={navigations} />
        <div className="mt-2">{children}</div>
      </div>
    </main>
  );
}
