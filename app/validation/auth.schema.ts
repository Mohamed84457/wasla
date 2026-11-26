import { z } from "zod";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneNumberRegex = /^(?:01[0125][0-9]{8}|\+201[0125][0-9]{8})$/;
const GooglephoneNumberRegex = /^\+201[0125][0-9]{8}$/;
const otpRegex = /^\d{6}$/;
const locationPositionRegex = /^-?\d+(?:\.\d+)?$/;
const nationalIdRegex = /^[23]\d{13}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

// login schema
const loginSchema = z.object({
  email: z.string().trim().regex(emailRegex, "invalid email"),

  password: z.string().min(1, "Password is required"),
});

// register schema
// citezen schema
const citezenSchema = z.object({
  fullName: z.string().min(1, "fullName required"),
  email: z.string().trim().regex(emailRegex, "invalid email"),
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneNumberRegex, "invalid phone number "),
  latitude: z
    .string()
    .regex(locationPositionRegex, "invalid latitude")
    .optional(),
  longitude: z
    .string()
    .regex(locationPositionRegex, "invalid longitude")
    .optional(),
  password: z
    .string()
    .trim()
    .regex(
      passwordRegex,
      "password must contain at least 8 characters and one number,special character,uppercase,lowercase",
    ),
});

// provider schema
const providerSchema = citezenSchema.extend({
  ConfirmPassword: z.string("ConfirmPassword required"),
  IdentityNumber: z
    .string()
    .trim()
    .regex(nationalIdRegex, "invalid national id"),
  serviceCategoryId: z.string(),
  yearsOfExperience: z.enum([
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
  ]),
});

// forgot password schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .regex(emailRegex, "Invalid email address"),
});

// reset password schema
const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .regex(
        passwordRegex,
        "password must contain at least 8 characters and one number,special character,uppercase,lowercase",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    otp: z.string().trim().regex(otpRegex, "OTP must contain exactly 6 digits"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// resend verification code schema
const resendVerificationCodeSchema = z.object({
  email: z.string().trim().regex(emailRegex, "invalid email"),
});
//  verification email schema
const emailVerificationSchema = z.object({
  UserId: z.string().trim(),
  Token: z.string().max(6),
});

// google auth
const googleRegisterSchema = z.object({
  idToken: z.string().optional(),
});
const googleRegisterStatefulSchema = googleRegisterSchema.extend({
  phoneNumber: z.string().regex(GooglephoneNumberRegex, "invalid PhoneNumber"),
  latitude: z.string().regex(locationPositionRegex, "invalid latitude"),
  longitude: z.string().regex(locationPositionRegex, "invalid longitude"),
});

const changePasswordSchema = z
  .object({
    currentPassword: z.string("current password required"),
    newPassword: z
      .string()
      .regex(
        passwordRegex,
        "password must contain at least 8 characters and one number,special character,uppercase,lowercase",
      ),
    confirmPassword: z.string("confirm password required"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// types
type LoginUserData = z.infer<typeof loginSchema>;
type RegisterUserData = z.infer<typeof citezenSchema>;
type RegisterProviderData = z.infer<typeof providerSchema>;
type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;
type SetPasswordData = z.infer<typeof resetPasswordSchema>;
type EmailVerificationData = z.infer<typeof emailVerificationSchema>;
type ResendVerificationCodeData = z.infer<typeof resendVerificationCodeSchema>;
type googleRegisterDate = z.infer<typeof googleRegisterSchema>;
type googleRegisterStatefulDate = z.infer<typeof googleRegisterStatefulSchema>;
type changePasswordData = z.infer<typeof changePasswordSchema>;
export type {
  RegisterUserData,
  RegisterProviderData,
  LoginUserData,
  ForgotPasswordData,
  SetPasswordData,
  EmailVerificationData,
  ResendVerificationCodeData,
  googleRegisterDate,
  googleRegisterStatefulDate,
  changePasswordData,
};
// schema
export {
  loginSchema,
  citezenSchema,
  providerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  resendVerificationCodeSchema,
  googleRegisterSchema,
  googleRegisterStatefulSchema,
  changePasswordSchema,
};
