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
import { Link } from "@/i18n/navigation";
import showToast from "@/app/utils/showToast";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";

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
  const t = useTranslations("Auth.verifyEmail");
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
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent">
          <Mail className="h-8 w-8 text-primary-color" />
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-primary-text">
            {t("title")}
          </h1>

          <p className="mt-3 text-sm leading-6 text-secondary-text">
            {t("description")}
          </p>
        </div>

        {/* Email address */}
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-primary-color/20 bg-accent p-4">
          <Inbox className="h-5 w-5 shrink-0 text-primary-color" />

          <div className="min-w-0">
            <p className="text-xs text-secondary-text">{t("confirmationSentTo")}</p>
            <p className="truncate text-sm font-semibold text-primary-text">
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
            className=" group mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-destructive px-5 py-3 text-sm font-semibold text-primary-foreground hover:text-primary-text transition hover:border-primary-color/40 hover:bg-accent"
          >
            <Inbox className="h-5 w-5 group-hover:text-primary-color" />
            {t("openGmail")}
          </a>
        )}

        {/* Instructions */}
        <div className="mt-6 space-y-3">
          <p className="text-sm font-semibold text-primary-text">
            {t("stepsTitle")}
          </p>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              1
            </span>
            <p className="text-sm leading-6 text-secondary-text">
              {t("step1")}
            </p>
          </div>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              2
            </span>
            <p className="text-sm leading-6 text-secondary-text">
              {t("step2")}
            </p>
          </div>

          <div className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              3
            </span>
            <p className="text-sm leading-6 text-secondary-text">
              {t("step3")}
            </p>
          </div>
        </div>

        {/* Resend button */}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending || countdown > 0}
          aria-busy={isResending}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-color px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isResending ? (
            <>
              <Spinner />
              {t("sendingEmail")}
            </>
          ) : countdown > 0 ? (
            <>
              <RefreshCw className="h-4 w-4" />
              {t("resendAvailableIn", { seconds: countdown })}
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              {t("resendButton")}
            </>
          )}
        </button>

        <p className="mt-4 text-center text-xs leading-5 text-secondary-text">
          {t("spamHint")}
        </p>

        {/* Login link */}
        <div className="mt-6 border-t border-border pt-5">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 text-sm font-medium text-secondary-text transition hover:text-primary-color"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("backToLogin")}
          </Link>
        </div>
      </section>
    </main>
  );
}
