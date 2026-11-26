// "use client";

// import { useCallback, useEffect, useRef } from "react";
// import { useRouter, useSearchParams } from "next/navigation";

// // Components
// import VerifyEmailForm from "./verifyEmailForm";

// // Redux
// import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// import {
//   verifyEmail,
//   resendVerificationCode,
// } from "@/app/features/auth/auththunks";

// const VerifyEmailPageContent = () => {
//   const dispatch = useAppDispatch();
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const userId = searchParams.get("userId") ?? "";
//   const email = searchParams.get("email") ?? "";
//   const otpFromLink = searchParams.get("token") ?? "";

//   const autoVerifyStarted = useRef(false);

//   const {
//     isVerifyingEmail,
//     isResendingConfirmationEmail,
//     verificationError,
//     resendConfirmationError,
//   } = useAppSelector((state) => state.auth);

//   // Verify OTP
//   const handleVerify = useCallback(
//     async (otp: string) => {
//       if (!userId) return;

//       try {
//         await dispatch(
//           verifyEmail({
//             UserId: userId,
//             Token: otp,
//           }),
//         ).unwrap();

//         router.replace("/login?verified=true");
//       } catch {
//         // Redux handles the verification error.
//       }
//     },
//     [dispatch, userId, router],
//   );

//   // Automatically verify when user clicks the email link.
//   useEffect(() => {
//     if (!userId || !otpFromLink || autoVerifyStarted.current) {
//       return;
//     }

//     autoVerifyStarted.current = true;

//     void handleVerify(otpFromLink);
//   }, [userId, otpFromLink, handleVerify]);

//   // Resend OTP
//   const handleResend = async () => {
//     if (!email) return;

//     try {
//       await dispatch(resendVerificationCode({ email })).unwrap();
//     } catch {
//       // Redux handles the resend error.
//     }
//   };

//   if (!userId || !email) {
//     return (
//       <div className="mx-auto max-w-md p-6 text-center">
//         <h1 className="text-xl font-bold">something went wrong</h1>

//         <p className="mt-2 text-sm text-gray-500">try again later.</p>

//         <button
//           type="button"
//           onClick={() => router.push("/register")}
//           className="mt-5 font-semibold text-[var(--primary-color)]"
//         >
//           Back to registration
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center px-4 py-10">
//       <VerifyEmailForm
//         email={email}
//         initialOtp={otpFromLink}
//         onVerify={handleVerify}
//         onResend={handleResend}
//         isLoading={isVerifyingEmail}
//         isResending={isResendingConfirmationEmail}
//         error={verificationError}
//         onBack={() => router.push("/register")}
//       />
//     </div>
//   );
// };

// export default VerifyEmailPageContent;




