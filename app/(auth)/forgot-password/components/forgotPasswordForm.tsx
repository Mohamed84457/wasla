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
import { forgotPasswordSchema } from "@/app/validation/auth.schema";
// store
import { forgotPassword } from "@/app/features/auth/auththunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { resetForgotPasswordState } from "@/app/features/auth/authSlice";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// utils
import showToast from "@/app/utils/showToast";
// components
import InputField from "@/app/components/auth/inputField";

const ForgotPasswordForm = () => {
  // router
  const router=useRouter()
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
        description: "Please check your email for instructions to reset your password.",
        type: "success",
      });
      router.push(`/reset-password?email=${email}`);
    } catch (err: unknown) {
      const message =
        typeof err === "string"
          ? err
          : forgotPasswordError ?? "Failed to send reset link. Please try again.";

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
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-primary-color">
              <LockKeyhole size={28} />
            </div>

            <h1 className="text-3xl font-bold text-primary-text">
              Forgot password?
            </h1>

            <p className="mt-3 text-sm leading-6 text-secondary-text">
              No worries! Enter your registered email address and we&apos;ll
              send you instructions to reset your password.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <InputField
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              placeholder="example@email.com"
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
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-color font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isForgotPasswordLoading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>
        </>
      ) : (
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="text-2xl font-bold text-primary-text">
            Check your email
          </h1>

          <p className="mt-3 text-sm leading-6 text-secondary-text">
            If an account exists with this email address, you&apos;ll receive
            instructions to reset your password.
          </p>

          <p className="mt-4 break-all text-sm font-semibold text-primary-text">
            {email}
          </p>

          <button
            type="button"
            onClick={handleTryAnotherEmail}
            className="mt-6 text-sm font-semibold text-primary-color hover:underline"
          >
            Try another email
          </button>
        </div>
      )}

      <Link
        href="/login"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-secondary-text transition hover:text-primary-color"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>
    </div>
  );
};

export default ForgotPasswordForm;
