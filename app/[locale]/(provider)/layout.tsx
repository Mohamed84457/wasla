import React from "react";
// components
import Navbar from "../../components/Ui/Home/navBar";
import Footer from "../../components/Ui/Home/footer";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface">
      <ProtectedRoute allowedRoles={["Provider"]}>
        <Navbar />
        {children} 
        <Footer />
      </ProtectedRoute>
     
    </main>
  );
}
