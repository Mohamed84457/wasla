"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Inbox,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import showToast from "@/app/utils/showToast";
import { Spinner } from "@/components/ui/spinner";

interface EmailVerificationNoticeProps {
  email: string;
  onResend: () => Promise<unknown>;
  isResending: boolean;
  error?: string | null;
}

export default function EmailVerificationNotice({
  email,
  onResend,
  isResending,
  error,
}: EmailVerificationNoticeProps) {
  const [countdown, setCountdown] = useState(0);

  // Handle resend cooldown
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    // cleanup
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = async () => {
    if (isResending || countdown > 0) return;

    try {
      await onResend();

      showToast({
        title: "verify email",
        description: "A new confirmation email has been sent.",
        type: "success",
      });
      setCountdown(60);
    } catch {
      // The Redux error prop displays the request error.
    }
  };

  useEffect(() => {
    if (!error) return;

    showToast({
      title: "Email verification",
      description: error,
      type: "error",
    });
  }, [error]);
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-50">
          <Mail className="h-8 w-8 text-sky-600" />
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Verify your email
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Your account has been created successfully! Before you can continue,
            you need to verify your email address.
          </p>
        </div>

        {/* Email address */}
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
          <Inbox className="h-5 w-5 shrink-0 text-sky-600" />

          <div className="min-w-0">
            <p className="text-xs text-slate-500">Confirmation email sent to</p>
            <p className="truncate text-sm font-semibold text-gray-900">
              {email}
            </p>
          </div>
        </div>

        {/* Open Gmail button */}
        {email.toLowerCase().endsWith("@gmail.com") && (
          <a
            href="https://mail.google.com/mail/u/0/#inbox"
            target="_blank"
            rel="noopener noreferrer"
            className=" group mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#EA4335] px-5 py-3 text-sm font-semibold text-amber-50 hover:text-slate-700 transition hover:border-sky-300 hover:bg-sky-50"
          >
            <Inbox className="h-5 w-5 group-hover:text-sky-600" />
            Open Gmail
          </a>
        )}

        {/* Instructions */}
        <div className="mt-6 space-y-3">
          <p className="text-sm font-semibold text-gray-900">
            What should you do?
          </p>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
              1
            </span>
            <p className="text-sm leading-6 text-slate-600">
              Open your inbox and find the confirmation email from Wasla.
            </p>
          </div>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
              2
            </span>
            <p className="text-sm leading-6 text-slate-600">
              Open the email and click the verification link.
            </p>
          </div>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700">
              3
            </span>
            <p className="text-sm leading-6 text-slate-600">
              Once your email is verified, you can log in to your account.
            </p>
          </div>
        </div>

        {/* Resend button */}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending || countdown > 0}
          aria-busy={isResending}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0784cc] px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isResending ? (
            <>
              <Spinner />
              Sending confirmation email...
            </>
          ) : countdown > 0 ? (
            <>
              <RefreshCw className="h-4 w-4" />
              Resend available in {countdown}s
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              Resend confirmation email
            </>
          )}
        </button>

        <p className="mt-4 text-center text-xs leading-5 text-slate-500">
          Didn't receive the email? Check your spam or junk folder.
        </p>

        {/* Login link */}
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
