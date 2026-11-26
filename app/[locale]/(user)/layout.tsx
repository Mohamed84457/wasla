import Footer from "@/app/components/Ui/Home/footer";
import Navbar from "@/app/components/Ui/Home/navBar";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface">
      <ProtectedRoute allowedRoles={["Citizen"]}>
        <Navbar /> {children} <Footer />
      </ProtectedRoute>
    </main>
  );
}
