"use client";

import { useRouter } from "next/navigation";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { forgotPassword, resetPassword } from "@/app/features/auth/auththunks";

import ResetPasswordForm from "./resetPasswordForm";

interface Props {
  email: string | string[0];
}

export default  function ResetPasswordClient({ email }: Props) {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    isForgotPasswordLoading,
    forgotPasswordError,
    isResetPasswordLoading,
    resetPasswordError,
  } = useAppSelector((state) => state.auth);

  // Send another OTP using the existing forgot-password endpoint
  const handleResend = async (email: string) => {
    await dispatch(forgotPassword(email)).unwrap();
  };

  // Submit OTP and new password
  const handleReset = async (data: {
    email: string;
    code: string;
    newPassword: string;
  }) => {
    await dispatch(resetPassword(data)).unwrap();
  };

  return (
    <ResetPasswordForm
      email={email}
      onResend={handleResend}
      onReset={handleReset}
      isResending={isForgotPasswordLoading}
      isResetting={isResetPasswordLoading}
      resendError={forgotPasswordError}
      resetError={resetPasswordError}
      onSuccess={() => router.push("/login")}
    />
  );
}
