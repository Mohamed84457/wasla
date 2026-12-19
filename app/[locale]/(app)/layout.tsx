import Footer from "@/app/components/Ui/Home/footer";
import Navbar from "@/app/components/Ui/Home/navBar";
import Sidebar from "@/app/components/Ui/Home/sideBar";
import React, { Suspense } from "react";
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
      href: "/providers",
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
      <Suspense
        fallback={
          <header className="sticky top-0 z-50 h-[69px] border-b border-border bg-surface/95" />
        }
      >
        <Navbar />
      </Suspense>
      <Suspense fallback={null}>
        <Sidebar homePath="/" navigation={navigations} />
      </Suspense>
      {children}
      <Footer />
    </main>
  );
}
