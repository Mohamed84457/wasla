import Navbar from "./components/Home/navBar";
import HeroSection from "./components/Home/hero-section";
import FeaturesSection from "./components/Home/features";
import Footer from "./components/Home/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
