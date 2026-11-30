import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  clearAuthCookies,
  hasAuthCookie,
  getRefreshToken,
  saveAuthTokens,
} from "@/app/lib/cookies/authcookies";
// types & nterfaces
import type {
  RegisterUserData,
  RegisterProviderData,
  LoginUserData,
  googleRegisterStatefulDate,
} from "@/app/validation/auth.schema";
import {
  authUserData,
  changePasswordRequest,
  userDataInterface,
  UserResponse,
} from "@/app/types/auth";
// services
import authService from "@/app/services/auth.service";
import { getErrorMessage } from "@/app/utils/getErrorMessage";

function extractUser(data: userDataInterface): userDataInterface {
  const user = ("user" in data ? data.user : data) as unknown as Record<
    string,
    unknown
  >;

  return user as unknown as userDataInterface;
}

// LOGIN
const loginUser = createAsyncThunk<
  userDataInterface,
  LoginUserData,
  { rejectValue: string }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await authService.login(credentials);

    console.log(data);
    if (!data.accessToken || !data.refreshToken || !data) {
      throw new Error("Invalid login response from server");
    }

    // Tokens go into cookies, NOT Redux.

    saveAuthTokens(data.accessToken, data.refreshToken);

    // 3. Fetch complete user data
    const user = await authService.getme();
    console.log("user", user);
    return user.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// REGISTER
// This version assumes successful registration also signs in
// the user and returns tokens. Change it if email verification
// is required before the user can authenticate.
const registerUser = createAsyncThunk<
  void,
  RegisterUserData,
  { rejectValue: string }
>("auth/register-user", async (formData, { rejectWithValue }) => {
  try {
    await authService.registerAsUser(formData);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// register as provider
const registerProvider = createAsyncThunk<
  void,
  RegisterProviderData,
  { rejectValue: string }
>("auth/register-provider", async (formData, { rejectWithValue }) => {
  try {
    await authService.registerAsProvider(formData);
  } catch (error) {
    console.log(error);
    return rejectWithValue(getErrorMessage(error));
  }
});

// // verify email
// const verifyEmail = createAsyncThunk<
//   void,
//   { UserId: string; Token: string },
//   { rejectValue: string }
// >("/auth/confirm-email", async (emailVerifyPayload, { rejectWithValue }) => {
//   try {
//     const { data } = await authService.emailVerify(emailVerifyPayload);
//   } catch (error) {
//     return rejectWithValue(getErrorMessage(error));
//   }
// });

// resend verify email code
const resendVerificationCode = createAsyncThunk<
  void,
  { email: string },
  { rejectValue: string }
>(
  "/auth/resend-verification-code-email",
  async (resendVerificationCodePayload, { rejectWithValue }) => {
    try {
      const { data } = await authService.resendVerificationCode(
        resendVerificationCodePayload,
      );
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// INITIALIZE / RESTORE AUTHENTICATION ON PAGE LOAD
const initializeAuth = createAsyncThunk<
  userDataInterface | null,
  void,
  { rejectValue: string }
>("auth/initialize", async (_, { rejectWithValue }) => {
  if (!hasAuthCookie()) {
    return null;
  }

  try {
    // The Axios interceptor handles an expired access token.
    const { data } = await authService.getme();
    return extractUser(data);
  } catch (error) {
    const status = axios.isAxiosError(error)
      ? error.response?.status
      : undefined;

    // Invalid session: the user is unauthenticated.
    // Network errors, timeouts and 500s are handled separately.
    if (status === 401) {
      clearAuthCookies();
      return null;
    }

    return rejectWithValue(getErrorMessage(error));
  }
});

// LOGOUT
const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    const refreshToken = getRefreshToken();

    try {
      // The example backend accepts the token in the request body.
      // If your backend reads it from a cookie, adapt this request.
      await authService.logout(refreshToken);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    } finally {
      // Always clean up local credentials.
      clearAuthCookies();
    }
  },
);

// rest-password  "send reset email"
const resetPassword = createAsyncThunk<
  void,
  { newPassword: string; code: string; email: string },
  { rejectValue: string }
>("auth/reset-password", async (data, { rejectWithValue }) => {
  try {
    await authService.resetPassword(data);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});
// forgot-password  "change password"
const forgotPassword = createAsyncThunk<void, string, { rejectValue: string }>(
  "auth/forgot-password",
  async (email, { rejectWithValue }) => {
    try {
      await authService.forgotPassword(email);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// register & login by google
//  googleRegister
const googleRegister = createAsyncThunk<
  userDataInterface,
  googleRegisterStatefulDate,
  { rejectValue: string }
>("auth/google-register", async (googledata, { rejectWithValue }) => {
  try {
    const { data } = await authService.googleRegister(googledata);
    if (!data.accessToken || !data.refreshToken || !data) {
      throw new Error("Invalid google registration response from server");
    }

    saveAuthTokens(data.accessToken, data.refreshToken);
    // 3. Fetch complete user data
    const user = await authService.getme();

    return user.data;
  } catch (error: any) {
    return rejectWithValue(getErrorMessage(error));
  }
});
// google login
const googleLogin = createAsyncThunk<
  userDataInterface,
  string | undefined,
  { rejectValue: string }
>("auth/google-login", async (idToken, { rejectWithValue }) => {
  try {
    const { data } = await authService.googleLogin(idToken);

    if (!data.accessToken || !data.refreshToken || !data) {
      throw new Error("Invalid google login response from server");
    }
    saveAuthTokens(data.accessToken, data.refreshToken);
    // 3. Fetch complete user data
    const user = await authService.getme();

    return user.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// chnage profile image
const changeProfileImage = createAsyncThunk<
  userDataInterface,
  FormData,
  { rejectValue: string }
>("auth/image-profile", async (form, { rejectWithValue }) => {
  try {
    const { data } = await authService.profileImage(form);

    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// change password
const changePassword = createAsyncThunk<
  void,
  changePasswordRequest,
  { rejectValue: string }
>("auth/change-password", async (data, { rejectWithValue }) => {
  try {
    await authService.changePassword(data);
  } catch (error) {
    
    console.log("error",rejectWithValue(getErrorMessage(error)));
    return rejectWithValue(getErrorMessage(error));
  }
});

export {
  loginUser,
  registerUser,
  registerProvider,
  initializeAuth,
  logoutUser,
  forgotPassword,
  resetPassword,
  resendVerificationCode,
  googleRegister,
  googleLogin,
  changeProfileImage,
  changePassword,
};
