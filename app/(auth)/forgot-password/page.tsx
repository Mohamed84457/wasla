import ForgotPasswordForm from "./components/forgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm border border-gray-100 sm:p-8">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
