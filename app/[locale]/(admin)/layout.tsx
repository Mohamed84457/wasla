import React from "react";
// components
import ProtectedRoute from "../../components/ProtectedRoute";
import Navbar from "../../components/Ui/Home/navBar";
import Footer from "../../components/Ui/Home/footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface">
      <ProtectedRoute allowedRoles={["Admin"]}>
        <Navbar />
        {children}
        <Footer />
      </ProtectedRoute>
      {/* {children} */}
    </main>
  );
}
