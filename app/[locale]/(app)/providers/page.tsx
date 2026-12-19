import { Suspense } from "react";
import ProvidersListPage from "./components/main";

export default function Professionals() {
  return (
    <div>
      <Suspense fallback={null}>
        <ProvidersListPage />
      </Suspense>
    </div>
  );
}
