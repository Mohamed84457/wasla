// components
import Navbar from "../components/Ui/Home/navBar";
import HeroSection from "../components/Ui/Home/hero-section";
import FeaturesSection from "../components/Ui/Home/features";
import Footer from "../components/Ui/Home/footer";
import Sidebar from "../components/Ui/Home/sideBar";
// types
import { Isidebar } from "../types/sideBar";
import { getTranslations } from "next-intl/server";

export default async function Home() {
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
      <Sidebar navigation={navigations} />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
