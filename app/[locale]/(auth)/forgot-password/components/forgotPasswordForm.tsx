"use client";

// icons
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react";
// validation
import { forgotPasswordSchema } from "@/app//validation/auth.schema";
// store
import { forgotPassword } from "@/app/features/auth/auththunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { resetForgotPasswordState } from "@/app/features/auth/authSlice";

import { Link } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// utils
import showToast from "@/app/utils/showToast";
// components
import InputField from "@/app/components/Ui/auth/inputField";
import { Spinner } from "@/components/ui/spinner";
import { useTranslations } from "next-intl";

const ForgotPasswordForm = () => {
  const t = useTranslations("Auth.forgotPassword");
  // router
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {
    isForgotPasswordLoading,
    forgotPasswordError,
    forgotPasswordSuccess,
  } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // clear success/error state when leaving the page
  useEffect(() => {
    return () => {
      dispatch(resetForgotPasswordState());
    };
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = forgotPasswordSchema.safeParse({ email });

    if (!validation.success) {
      setEmailError(validation.error.issues[0]?.message ?? "Invalid email");
      return;
    }

    setEmailError("");

    try {
      await dispatch(forgotPassword(email.trim())).unwrap();
      showToast({
        title: "Reset link sent",
        description:
          "Please check your email for instructions to reset your password.",
        type: "success",
      });
      router.push(`/reset-password?email=${email}`);
    } catch (err: unknown) {
      const message =
        typeof err === "string"
          ? err
          : (forgotPasswordError ??
            "Failed to send reset link. Please try again.");

      showToast({
        title: "Forgot password",
        description: message,
        type: "error",
      });
    }
  };

  const handleTryAnotherEmail = () => {
    setEmail("");
    setEmailError("");
    dispatch(resetForgotPasswordState());
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {!forgotPasswordSuccess ? (
        <>
          <div className="mb-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary-color">
              <LockKeyhole size={28} />
            </div>

            <h1 className="text-3xl font-bold text-primary-text">
              {t("title")}
            </h1>

            <p className="mt-3 text-sm leading-6 text-secondary-text">
              {t("description")}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              id="email"
              label={t("emailLabel")}
              name="email"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              }}
              icon={<Mail size={19} />}
              required
              error={emailError}
            />

            <button
              type="submit"
              disabled={isForgotPasswordLoading || !email.trim()}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-color font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isForgotPasswordLoading ? <Spinner /> : t("submitButton")}
            </button>
          </form>
        </>
      ) : (
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success-color/10 text-success-color">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="text-2xl font-bold text-primary-text">
            {t("checkEmailTitle")}
          </h1>

          <p className="mt-3 text-sm leading-6 text-secondary-text">
            {t("checkEmailDescription")}
          </p>

          <p className="mt-4 break-all text-sm font-semibold text-primary-text">
            {email}
          </p>

          <button
            type="button"
            onClick={handleTryAnotherEmail}
            className="mt-6 text-sm font-semibold text-primary-color hover:underline"
          >
            {t("tryAnotherEmail")}
          </button>
        </div>
      )}

      <Link
        href="/login"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-secondary-text transition hover:text-primary-color"
      >
        <ArrowLeft size={17} />
        {t("backToLogin")}
      </Link>
    </div>
  );
};

export default ForgotPasswordForm;
