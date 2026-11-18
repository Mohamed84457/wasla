// make service in it like

// types & interfaces
import { AuthResponse, UserResponse } from "../types/auth";

import {
  LoginUserData,
  RegisterUserData,
  RegisterProviderData,
  EmailVerificationData,
  ResendVerificationCodeData,
  googleRegisterStatefulDate,
} from "../validation/auth.schema";

import { api } from "@/app/lib/axios";

const authService = {
  login: (data: LoginUserData) =>
    api.post<AuthResponse>("/api/Auth/login", data),

  forgotPassword: (email: string) =>
    api.post("/api/Auth/forgot-password", { email }),

  resetPassword: (data: { newPassword: string; code: string; email: string }) =>
    api.post("/api/Auth/reset-password", {
      password: data.newPassword,
      code: data.code,
      email: data.email,
    }),

  registerAsUser: (data: RegisterUserData) =>
    api.post<AuthResponse>("/api/Auth/register/citizen", data),

  registerAsProvider: (data: RegisterProviderData) =>
    api.post<AuthResponse>("/api/Auth/register/provider", data),

  emailVerify: (data: EmailVerificationData) =>
    api.get(
      `/api/Auth/confirm-email?UserId=${data.UserId}&Token=${data.Token}`,
    ),

  resendVerificationCode: (data: ResendVerificationCodeData) =>
    api.post("/api/Auth/resend-email-confirmation", data),

  getme: () => api.post<UserResponse>("api/Auth/me"),

  logout: (refreshToken: string | undefined) => api.post("/api/Auth/logout"),

  refresh: (refreshToken: string | undefined) =>
    api.post("/api/Auth/refresh", refreshToken),

  googleRegister: (data: googleRegisterStatefulDate) =>
    api.post("/api/Auth/google/register", data),

  googleLogin: (data: string | undefined) =>
    api.post("/api/Auth/google/login", data),
};

export default authService;
