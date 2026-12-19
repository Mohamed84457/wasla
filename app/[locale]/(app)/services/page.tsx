import { Suspense } from "react";
// component
import ServicesComponent from "./components/main";
export default function Services() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={null}>
        <ServicesComponent />
      </Suspense>
    </main>
  );
}
