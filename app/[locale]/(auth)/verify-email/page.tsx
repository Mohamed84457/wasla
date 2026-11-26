import { Suspense } from "react";
// components
import VerifyEmailContent from "./components/verify-EmailContent";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  searchParams: Promise<{
    email?: string | string[];
  }>;
}

export default function VerifyEmailPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<VerifyEmailLoading />}>
      <VerifyEmailContent searchParams={searchParams} />
    </Suspense>
  );
}

function VerifyEmailLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-secondary-text">
        <Spinner />
      </p>
    </main>
  );
}
