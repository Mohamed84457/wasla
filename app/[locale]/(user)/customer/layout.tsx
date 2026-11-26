// components
import Sidebar from "@/app/components/Ui/Home/sideBar";
// types
import { Isidebar } from "@/app/types/sideBar";
import { getTranslations } from "next-intl/server";

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("Navigation");
  const navigations: Isidebar[] = [
    { label: t("dashboard"), href: "/customer", icon: "LayoutDashboard" },
    {
      label: t("myRequests"),
      href: "/customer/requests",
      icon: "ClipboardList",
    },
    {
      label: t("favorites"),
      href: "/customer/favorites",
      icon: "Heart",
    },
    {
      label: t("myReports"),
      href: "/customer/reports",
      icon: "FileText",
    },
    
  ];

  return (
    <main className="min-h-screen bg-surface">
      <Sidebar homePath="/customer" navigation={navigations} />
      {children}
    </main>
  );
}
