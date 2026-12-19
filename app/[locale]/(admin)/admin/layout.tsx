// types
import { Isidebar } from "@/app/types/sideBar";
// components
import Sidebar from "@/app/components/Ui/Home/sideBar";

import React from "react";
import { AppBreadcrumb } from "@/app/components/Ui/Home/app-breadcrumb";
import { getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";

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
      label: "providers Request",
      href: "/admin/verification-requests",
      icon: "ShieldCheck",
    },
    {
      label: t("categories"),
      href: "/admin/categories",
      icon: "ChartColumnBig",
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
        <div className="mt-2">
          <div>
            <div className="flex items-center gap-2 my-3   ">
              <ShieldCheck size={36} className="text-blue-500" />
              <p className="text-secondary-text text-xl tracking-widest  ">
                Admin Dashboard
              </p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
