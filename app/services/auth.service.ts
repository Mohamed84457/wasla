// make service in it like

// types & interfaces
import {
  authUserData,
  changePasswordRequest,
  userDataInterface,
  UserResponse,
} from "../types/auth";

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
    api.post<authUserData>("/api/Auth/login", data),

  forgotPassword: (email: string) =>
    api.post("/api/Auth/forgot-password", { email }),

  resetPassword: (data: { newPassword: string; code: string; email: string }) =>
    api.post("/api/Auth/reset-password", {
      newPassword: data.newPassword,
      code: data.code,
      email: data.email,
    }),

  registerAsUser: (data: RegisterUserData) =>
    api.post("/api/Auth/register/citizen", data),

  registerAsProvider: (data: RegisterProviderData) =>
    api.post("/api/Auth/register/provider", data),

  emailVerify: (data: EmailVerificationData) =>
    api.get(
      `/api/Auth/confirm-email?UserId=${data.UserId}&Token=${data.Token}`,
    ),

  resendVerificationCode: (data: ResendVerificationCodeData) =>
    api.post("/api/Auth/resend-email-confirmation", data),

  getme: () => api.get<userDataInterface>("api/Auth/me"),

  logout: (refreshToken: string | undefined) => api.post("/api/Auth/logout"),

  refresh: (refreshToken: string | undefined) =>
    api.post("/api/Auth/refresh", refreshToken),

  googleRegister: (data: googleRegisterStatefulDate) =>
    api.post<authUserData>("/api/Auth/google/register", data),

  googleLogin: (data: string | undefined) =>
    api.post<authUserData>("/api/Auth/google/login", { idToken: data }),

  profileImage: (form: FormData) =>
    api.put<userDataInterface>("/api/Auth/me/profile-image", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  changePassword: (data: changePasswordRequest) =>
    api.post<void>("/api/Auth/change-password", data),
};

export default authService;
