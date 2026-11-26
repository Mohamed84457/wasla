// "use client";

// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowLeft,
//   CheckCircle2,
//   Loader2,
//   Mail,
//   RefreshCw,
//   ShieldCheck,
// } from "lucide-react";

// interface VerifyEmailFormProps {
//   email: string;
//   initialOtp?: string;
//   onVerify: (otp: string) => void | Promise<void>;
//   onResend: () => void | Promise<void>;
//   isLoading?: boolean;
//   isResending?: boolean;
//   error?: string | null;
//   onBack?: () => void;
// }

// const OTP_LENGTH = 6;
// const RESEND_DELAY = 60;

// const VerifyEmailForm = ({
//   email,
//   onVerify,
//   initialOtp = "",
//   onResend,
//   isLoading = false,
//   isResending = false,
//   error,
//   onBack,
// }: VerifyEmailFormProps) => {
    
//   const [otp, setOtp] = useState<string[]>(() => {
//     const digits = initialOtp.replace(/\D/g, "").slice(0, 6);

//     return Array.from({ length: 6 }, (_, index) => digits[index] ?? "");
//   });

//   const [resendSeconds, setResendSeconds] = useState(RESEND_DELAY);

//   const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

//   const otpValue = otp.join("");
//   const isComplete = otpValue.length === OTP_LENGTH;

//   // Resend countdown
//   useEffect(() => {
//     if (resendSeconds <= 0) return;

//     const timer = setInterval(() => {
//       setResendSeconds((prev) => Math.max(prev - 1, 0));
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [resendSeconds]);

//   // Handle typing
//   const handleChange = (index: number, value: string) => {
//     const digits = value.replace(/\D/g, "");

//     // Support browser OTP autofill
//     if (digits.length > 1) {
//       const values = digits.slice(0, OTP_LENGTH).split("");

//       setOtp((prev) => {
//         const updated = [...prev];

//         values.forEach((digit, i) => {
//           if (index + i < OTP_LENGTH) {
//             updated[index + i] = digit;
//           }
//         });

//         return updated;
//       });

//       const nextIndex = Math.min(index + values.length, OTP_LENGTH - 1);

//       inputRefs.current[nextIndex]?.focus();
//       return;
//     }

//     const digit = digits.slice(-1);

//     setOtp((prev) => {
//       const updated = [...prev];
//       updated[index] = digit;
//       return updated;
//     });

//     if (digit && index < OTP_LENGTH - 1) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   // Handle paste
//   const handlePaste = (
//     e: React.ClipboardEvent<HTMLInputElement>,
//     index: number,
//   ) => {
//     e.preventDefault();

//     const pastedValue = e.clipboardData
//       .getData("text")
//       .replace(/\D/g, "")
//       .slice(0, OTP_LENGTH - index);

//     if (!pastedValue) return;

//     setOtp((prev) => {
//       const updated = [...prev];

//       pastedValue.split("").forEach((digit, i) => {
//         updated[index + i] = digit;
//       });

//       return updated;
//     });

//     const nextIndex = Math.min(index + pastedValue.length, OTP_LENGTH - 1);

//     inputRefs.current[nextIndex]?.focus();
//   };

//   // Handle keyboard navigation
//   const handleKeyDown = (
//     e: React.KeyboardEvent<HTMLInputElement>,
//     index: number,
//   ) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }

//     if (e.key === "ArrowLeft" && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }

//     if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!isComplete || isLoading) return;

//     void onVerify(otpValue);
//   };

//   const handleResend = () => {
//     if (resendSeconds > 0 || isResending) return;

//     void onResend();
//     setOtp(Array(OTP_LENGTH).fill(""));
//     setResendSeconds(RESEND_DELAY);

//     inputRefs.current[0]?.focus();
//   };

//   const formatTime = (seconds: number) => {
//     const minutes = Math.floor(seconds / 60);
//     const remainingSeconds = seconds % 60;

//     return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
//       .toString()
//       .padStart(2, "0")}`;
//   };

//   return (
//     <div className="w-full max-w-md mx-auto">
//       {/* Header */}
//       <div className="mb-8 text-center">
//         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--primary-color)]/10">
//           <ShieldCheck size={32} className="text-[var(--primary-color)]" />
//         </div>

//         <h1 className="text-2xl font-bold text-[var(--primary-text)] sm:text-3xl">
//           Verify your email
//         </h1>

//         <p className="mt-3 text-sm leading-6 text-[var(--secondary-text)]">
//           We've sent a verification code to
//         </p>

//         <p className="mt-1 break-all font-semibold text-[var(--primary-text)]">
//           {email}
//         </p>
//       </div>

//       {/* OTP Form */}
//       <form onSubmit={handleSubmit}>
//         <label className="mb-3 block text-sm font-medium text-[var(--primary-text)]">
//           Enter the 6-digit verification code
//         </label>

//         <div dir="ltr" className="mb-6 flex justify-center gap-2 sm:gap-3">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               ref={(element) => {
//                 inputRefs.current[index] = element;
//               }}
//               type="text"
//               inputMode="numeric"
//               autoComplete={index === 0 ? "one-time-code" : "off"}
//               pattern="[0-9]*"
//               maxLength={1}
//               value={digit}
//               disabled={isLoading}
//               aria-label={`OTP digit ${index + 1}`}
//               onChange={(e) => handleChange(index, e.target.value)}
//               onPaste={(e) => handlePaste(e, index)}
//               onKeyDown={(e) => handleKeyDown(e, index)}
//               className="h-12 w-11 rounded-xl border border-gray-300 bg-white text-center text-xl font-bold text-gray-900 outline-none transition focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[var(--primary-color)]/20 disabled:opacity-50 sm:h-14 sm:w-14"
//             />
//           ))}
//         </div>

//         {/* Error */}
//         {error && (
//           <p
//             role="alert"
//             className="mb-4 text-center text-sm text-[var(--error-color)]"
//           >
//             {error}
//           </p>
//         )}

//         {/* Verify Button */}
//         <button
//           type="submit"
//           disabled={!isComplete || isLoading}
//           className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-3.5 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           {isLoading ? (
//             <>
//               <Loader2 size={19} className="animate-spin" />
//               Verifying...
//             </>
//           ) : (
//             <>
//               <CheckCircle2 size={19} />
//               Verify Email
//             </>
//           )}
//         </button>
//       </form>

//       {/* Resend */}
//       <div className="mt-7 text-center">
//         <p className="text-sm text-[var(--secondary-text)]">
//           Didn't receive the code?
//         </p>

//         {resendSeconds > 0 ? (
//           <p className="mt-2 text-sm font-semibold text-[var(--primary-color)]">
//             Resend code in {formatTime(resendSeconds)}
//           </p>
//         ) : (
//           <button
//             type="button"
//             onClick={handleResend}
//             disabled={isResending}
//             className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary-color)] hover:underline disabled:opacity-50"
//           >
//             {isResending ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <RefreshCw size={15} />
//             )}
//             Resend verification code
//           </button>
//         )}
//       </div>

//       {/* Back */}
//       {onBack && (
//         <button
//           type="button"
//           onClick={onBack}
//           className="mx-auto mt-8 flex items-center gap-2 text-sm font-medium text-[var(--secondary-text)] transition hover:text-[var(--primary-color)]"
//         >
//           <ArrowLeft size={16} />
//           Back
//         </button>
//       )}
//     </div>
//   );
// };

// export default VerifyEmailForm;
