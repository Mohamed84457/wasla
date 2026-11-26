import ForgotPasswordForm from "./components/forgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-sm border border-border sm:p-8">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
