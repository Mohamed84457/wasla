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
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm border border-gray-100 sm:p-8">
        <Suspense fallback={<VerifyEmailLoading />}>
          <ResetPasswordContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
};

function VerifyEmailLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className=" text-slate-500">
        <Spinner />
      </p>
    </main>
  );
}

export default ResetPasswordPage;
