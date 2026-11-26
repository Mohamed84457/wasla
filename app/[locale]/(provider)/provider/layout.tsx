// components
import Sidebar from "@/app/components/Ui/Home/sideBar";
// types
import { Isidebar } from "@/app/types/sideBar";

import React from "react";
import { getTranslations } from "next-intl/server";

export default async function ProfessionalDashBoradLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("Navigation");
  const navigations: Isidebar[] = [
    { label: t("dashboard"), href: "/professional", icon: "LayoutDashboard" },
    {
      label: t("services"),
      href: "/professional/services",
      icon: "BriefcaseBusiness",
    },
    {
      label: t("requests"),
      href: "/professional/requests",
      icon: "ClipboardList",
    },
    {
      label: t("earnings"),
      href: "/professional/earnings",
      icon: "Wallet",
    },
    {
      label: t("professionalProfile"),
      href: "/account/provider",
      icon: "UserRound",
    },
  ];
  return (
    <main className="min-h-screen bg-surface">
      <Sidebar homePath="/professional" navigation={navigations} />
      {children}
    </main>
  );
}
