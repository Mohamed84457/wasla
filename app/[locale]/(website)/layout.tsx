import Footer from "@/app/components/Ui/Home/footer";
import Navbar from "@/app/components/Ui/Home/navBar";
import Sidebar from "@/app/components/Ui/Home/sideBar";
import React from "react";
// types
import { Isidebar } from "../../types/sideBar";
import ProtectedRoute from "../../components/ProtectedRoute";
import { AppBreadcrumb } from "../../components/Ui/Home/app-breadcrumb";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigations: Isidebar[] = [
    { label: "Home", href: "/", icon: "House" },
    { label: "Services", href: "/services", icon: "Wrench" },
    {
      label: "Professionals",
      href: "/professionals",
      icon: "UsersRound",
    },
    {
      label: "Categories",
      href: "/categories",
      icon: "LayoutGrid",
    },
    {
      label: "Public Reports",
      href: "/publicReports",
      icon: "MapPinned",
    },
    { label: "About", href: "/about", icon: "Info" },
  ];
  return (
    <main className="min-h-screen bg-surface">
      <ProtectedRoute allowedRoles={["Citizen"]}>
        <Navbar />
        {children}
      </ProtectedRoute>
    </main>
  );
}
