"use client";

import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { resendVerificationCode } from "@/app/features/auth/auththunks";
import EmailVerificationNotice from "./verifyEmailNotice";

interface Props {
  email: string;
}

export default function VerifyEmailClient({ email }: Props) {
  const dispatch = useAppDispatch();

  const { isResendingConfirmationEmail, resendConfirmationError } = useAppSelector(
    (state) => state.auth
  );

  const handleResend = async () => {
    await dispatch(resendVerificationCode({ email })).unwrap();
  };

  return (
    <EmailVerificationNotice
      email={email}
      onResend={handleResend}
      isResending={isResendingConfirmationEmail}
      error={resendConfirmationError}
    />
  );
}