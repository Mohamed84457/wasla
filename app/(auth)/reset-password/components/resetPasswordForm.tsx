"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
// utils
import showToast from "@/app/utils/showToast";
// components
import { Spinner } from "@/components/ui/spinner";
// validation
import { resetPasswordSchema } from "@/app/validation/auth.schema";

interface ResetPasswordPayload {
  email: string;
  code: string;
  newPassword: string;
}

interface ResetPasswordFormProps {
  email: string;

  onReset: (data: ResetPasswordPayload) => Promise<unknown>;
  onResend: (email: string) => Promise<unknown>;

  isResetting: boolean;
  isResending: boolean;

  resetError?: string | null;
  resendError?: string | null;

  onSuccess?: () => void;
}

export default function ResetPasswordForm({
  email,
  onReset,
  onResend,
  isResetting,
  isResending,
  resetError,
  resendError,
  onSuccess,
}: ResetPasswordFormProps) {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [countdown, setCountdown] = useState(0);
  const [validationError, setValidationError] = useState<{
    newPasswordError?: string;
    confirmPasswordError?: string;
    otpError?: string;
  }>({
    newPasswordError: "",
    confirmPasswordError: "",
    otpError: "",
  });

  // OTP resend cooldown
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // Display reset errors
  useEffect(() => {
    if (!resetError) return;

    showToast({
      title: "Password reset failed",
      description: resetError,
      type: "error",
    });
  }, [resetError]);

  // Display resend errors
  useEffect(() => {
    if (!resendError) return;

    showToast({
      title: "Resend OTP failed",
      description: resendError,
      type: "error",
    });
  }, [resendError]);

  // Handle OTP input
  const handleOtpChange = (value: string) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
  };

  // Handle password reset
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError((pre) => ({
      newPasswordError: "",
      confirmPasswordError: "",
      otpError: "",
    }));

    
    const validationResetPasswordData = resetPasswordSchema.safeParse({
      password: newPassword,
      confirmPassword,
      otp,
    });

    if (!validationResetPasswordData.success) {
      const fieldErrors: {
        newPasswordError?: string;
        confirmPasswordError?: string;
        otpError?: string;
      } = {};
      validationResetPasswordData.error.issues.forEach((issue) => {
        if (issue.path[0] === "password")
          fieldErrors.newPasswordError = issue.message;
        if (issue.path[0] === "confirmPassword")
          fieldErrors.confirmPasswordError = issue.message;
        if (issue.path[0] === "otp") fieldErrors.otpError = issue.message;
      });
      setValidationError(fieldErrors);
      return;
    }

    try {
      await onReset({
        email,
        newPassword,
        code: otp,
      });

      showToast({
        title: "Password reset",
        description: "Your password has been reset successfully.",
        type: "success",
      });
      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/LogIn");
      }
    } catch {
      // Server errors are displayed through resetError.
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (isResending || countdown > 0) return;

    try {
      await onResend(email);

      showToast({
        title: "Verification code",
        description: "A new verification code has been sent to your email.",
        type: "success",
      });

      setCountdown(60);
    } catch {
      // Server errors are displayed through resendError.
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {/* Header icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-50">
          <LockKeyhole className="h-8 w-8 text-[#0784cc]" />
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Reset your password
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter the verification code sent to your email and choose a new
            password for your Wasla account.
          </p>
        </div>

        {/* Email information */}
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
          <Mail className="h-5 w-5 shrink-0 text-sky-600" />

          <div className="min-w-0">
            <p className="text-xs text-slate-500">Verification code sent to</p>
            <p className="truncate text-sm font-semibold text-gray-900">
              {email}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* OTP */}
          <div>
            <label
              htmlFor="otp"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              Verification code
            </label>

            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                id="otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter 6-digit code"
                maxLength={6}
                value={otp}
                onChange={(e) => handleOtpChange(e.target.value)}
                required
                disabled={isResetting}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-center text-lg font-bold tracking-[0.5em] text-gray-900 outline-none transition placeholder:text-sm placeholder:font-normal placeholder:tracking-normal focus:border-[#0784cc] focus:ring-2 focus:ring-sky-100 disabled:opacity-60"
              />
            </div>
            {validationError.otpError && (
              <p className="text-sm text-red-500 my-2">
                {validationError.otpError}
              </p>
            )}
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-xs text-slate-500">
                Enter the 6-digit code from your email.
              </p>

              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || countdown > 0}
                className="shrink-0 text-xs font-semibold text-[#0784cc] transition hover:text-sky-700 disabled:cursor-not-allowed disabled:text-slate-400"
              >
                {isResending
                  ? "Sending..."
                  : countdown > 0
                    ? `Resend in ${countdown}s`
                    : "Resend code"}
              </button>
            </div>
          </div>

          {/* New password */}
          <div>
            <label
              htmlFor="newPassword"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              New password
            </label>

            <div className="relative">
              <input
                id="newPassword"
                name="newPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your new password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                }}
                minLength={8}
                disabled={isResetting}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-slate-400 focus:border-[#0784cc] focus:ring-2 focus:ring-sky-100 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {validationError.newPasswordError && (
              <p className="text-sm text-red-500 my-2">
                {validationError.newPasswordError}
              </p>
            )}
          </div>

          {/* Confirm password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              Confirm new password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
                minLength={8}
                disabled={isResetting}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-slate-400 focus:border-[#0784cc] focus:ring-2 focus:ring-sky-100 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {validationError.confirmPasswordError && (
              <p className="text-sm text-red-500 my-2">
                {validationError.confirmPasswordError}
              </p>
            )}
          </div>

          {/* Reset button */}
          <button
            type="submit"
            disabled={isResetting || isResending}
            aria-busy={isResetting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0784cc] px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isResetting ? (
              <>
                <Spinner />
                Resetting password...
              </>
            ) : (
              <>
                <ShieldCheck className="h-5 w-5" />
                Reset password
              </>
            )}
          </button>
        </form>

        {/* Back to login */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 transition hover:text-sky-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to login
          </Link>
        </div>
      </section>
    </main>
  );
}
