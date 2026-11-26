import Footer from "@/app/components/Ui/Home/footer";
import Navbar from "@/app/components/Ui/Home/navBar";
import Sidebar from "@/app/components/Ui/Home/sideBar";
import React from "react";
// types
import { Isidebar } from "../../types/sideBar";
import { getTranslations } from "next-intl/server";

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // translator
  const t = await getTranslations("Sidebar");

  const navigations: Isidebar[] = [
    { label: t("home"), href: "/", icon: "House" },
    { label: t("services"), href: "/services", icon: "Wrench" },
    {
      label: t("professionals"),
      href: "/professionals",
      icon: "UsersRound",
    },
    {
      label: t("categories"),
      href: "/categories",
      icon: "LayoutGrid",
    },
    {
      label: t("publicReports"),
      href: "/publicReports",
      icon: "MapPinned",
    },
    { label: t("about"), href: "/about", icon: "Info" },
  ];
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <Sidebar homePath="/" navigation={navigations} />
      {children}
      <Footer />
    </main>
  );
}
