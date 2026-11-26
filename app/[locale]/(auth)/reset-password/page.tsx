import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import ResetPasswordContent from "./components/resetPasswordContent";

interface Props {
  searchParams: Promise<{
    email?: string | string[];
  }>;
}

const ResetPasswordPage = ({ searchParams }: Props) => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-sm border border-border sm:p-8">
        <Suspense fallback={<VerifyEmailLoading />}>
          <ResetPasswordContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
};

function VerifyEmailLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-secondary-text">
        <Spinner />
      </p>
    </main>
  );
}

export default ResetPasswordPage;
