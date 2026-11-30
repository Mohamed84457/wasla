import { createSlice, isAnyOf } from "@reduxjs/toolkit";

import type { userDataInterface } from "@/app/types/auth";

import {
  initializeAuth,
  loginUser,
  registerUser,
  logoutUser,
  registerProvider,
  forgotPassword,
  resetPassword,
  resendVerificationCode,
  googleRegister,
  googleLogin,
  changeProfileImage,
  changePassword,
} from "./auththunks";

interface AuthState {
  user: userDataInterface | null;

  // Whether initial session restoration has finished.
  isInitialized: boolean;
  isInitializing: boolean;

  // Loading state for login, registration and logout.
  isLoading: boolean;

  // Errors for normal auth actions and initialization.
  error: string | null;
  initializationError: string | null;
  // Forgot password
  isForgotPasswordLoading: boolean;
  forgotPasswordError: string | null;
  forgotPasswordSuccess: boolean;
  // reset password
  isResetPasswordLoading: boolean;
  resetPasswordError: string | null;
  resetPasswordSuccess: boolean;
  // verify and resend email
  isVerifyingEmail: boolean;
  isResendingConfirmationEmail: boolean;

  verificationError: string | null;
  resendConfirmationError: string | null;
  // change image profile
  changingImageProfile: boolean;
  changeImageProfileError: string | null;
  // change password
  changingPassword: boolean;
  changePasswordError: string | null;
}
// initial value
const initialState: AuthState = {
  user: null,

  isInitialized: false,
  isInitializing: false,

  isLoading: false,

  error: null,
  initializationError: null,
  // Forgot password
  isForgotPasswordLoading: false,
  forgotPasswordError: null,
  forgotPasswordSuccess: false,
  // reset password
  isResetPasswordLoading: false,
  resetPasswordError: null,
  resetPasswordSuccess: false,
  // verify email
  isVerifyingEmail: false,
  isResendingConfirmationEmail: false,
  verificationError: null,
  resendConfirmationError: null,
  // change image ptofile
  changingImageProfile: false,
  changeImageProfileError: null,
  // change password
  changingPassword: false,
  changePasswordError: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    clearAuthError(state) {
      state.error = null;
    },

    // Called when Axios cannot restore the session.
    sessionExpired(state) {
      state.user = null;
      state.isInitialized = true;
      state.isInitializing = false;
      state.error = null;
      state.initializationError = null;
    },
    // reset forget password state
    resetForgotPasswordState: (state) => {
      state.isForgotPasswordLoading = false;
      state.forgotPasswordError = null;
      state.forgotPasswordSuccess = false;
    },
  },

  extraReducers: (builder) => {
    // INITIALIZE AUTH
    builder
      .addCase(initializeAuth.pending, (state) => {
        state.isInitialized = false;
        state.isInitializing = true;
        state.initializationError = null;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.isInitializing = false;
        state.isInitialized = true;
        state.user = action.payload;
        state.initializationError = null;
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.isInitializing = false;
        state.isInitialized = true;
        state.user = null;

        state.initializationError =
          action.payload ??
          action.error.message ??
          "Could not restore the session";
      });

    // LOGOUT
    builder
      .addCase(logoutUser.pending, (state) => {
        // Remove the user immediately from the UI.
        state.user = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isLoading = false;
        state.isInitialized = true;
      })
      .addCase(logoutUser.rejected, (state) => {
        // The user is signed out locally even if the API failed.
        state.user = null;
        state.isLoading = false;
        state.isInitialized = true;
      });
    // forget-password
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.isForgotPasswordLoading = true;
        state.forgotPasswordError = null;
        state.forgotPasswordSuccess = false;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isForgotPasswordLoading = false;
        state.forgotPasswordSuccess = true;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isForgotPasswordLoading = false;
        state.forgotPasswordError =
          action.payload ?? action.error.message ?? "email not send ";
      });

    // reset password
    builder
      .addCase(resetPassword.pending, (state) => {
        state.isResetPasswordLoading = true;
        state.resetPasswordError = null;
        state.resetPasswordSuccess = false;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isResetPasswordLoading = false;
        state.resetPasswordSuccess = true;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isResetPasswordLoading = false;
        state.resetPasswordError =
          (action.payload as string) ||
          action.error.message ||
          "Failed to reset password.";
      });

    // change profile image
    builder
      .addCase(changeProfileImage.pending, (state, action) => {
        state.changingImageProfile = true;
        state.changeImageProfileError = null;
      })
      .addCase(changeProfileImage.fulfilled, (state, action) => {
        state.changingImageProfile = false;
        state.changeImageProfileError = null;

        if (state.user) {
          state.user.profileImageUrl = action.payload.profileImageUrl;
        }
      })
      .addCase(changeProfileImage.rejected, (state, action) => {
        state.changingImageProfile = false;
        state.changeImageProfileError = action.payload as string;
      });

    builder
      .addCase(changePassword.pending, (state, action) => {
        state.changingPassword = true;
        state.changePasswordError = null;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.changingPassword = false;
        state.changePasswordError = null;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.changingPassword = false;
        state.changePasswordError = action.payload as string;
      });
    // Confirm Email
    // builder
    //   .addCase(verifyEmail.pending, (state) => {
    //     state.isVerifyingEmail = true;
    //     state.verificationError = null;
    //   })

    //   .addCase(verifyEmail.fulfilled, (state) => {
    //     state.isVerifyingEmail = false;
    //     state.verificationError = null;
    //   })

    //   .addCase(verifyEmail.rejected, (state, action) => {
    //     state.isVerifyingEmail = false;
    //     state.verificationError =
    //       action.payload ?? "Email verification failed.";
    //   });

    // resend verification code Email
    builder
      .addCase(resendVerificationCode.pending, (state) => {
        state.isResendingConfirmationEmail = true;
        state.resendConfirmationError = null;
      })

      .addCase(resendVerificationCode.fulfilled, (state) => {
        state.isResendingConfirmationEmail = false;
        state.resendConfirmationError = null;
      })

      .addCase(resendVerificationCode.rejected, (state, action) => {
        state.isResendingConfirmationEmail = false;
        state.resendConfirmationError =
          action.payload ?? "  Resend verification code failed.";
      });

    // register as user
    builder
      .addCase(registerUser.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.error = null;
        state.initializationError = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload ?? action.error.message ?? "Authentication failed";
      });
    // register as provider
    builder
      .addCase(registerProvider.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerProvider.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.error = null;
        state.initializationError = null;
      })
      .addCase(registerProvider.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload ?? action.error.message ?? "Authentication failed";
      });

    // LOGIN + REGISTER
    builder
      .addMatcher(
        isAnyOf(loginUser.pending, googleRegister.pending, googleLogin.pending),
        (state) => {
          state.isLoading = true;
          state.error = null;
        },
      )

      .addMatcher(
        isAnyOf(
          loginUser.fulfilled,
          googleRegister.fulfilled,
          googleLogin.fulfilled,
        ),
        (state, action) => {
          state.isLoading = false;
          state.isInitialized = true;
          state.user = action.payload;
          state.error = null;
          state.initializationError = null;
        },
      )
      .addMatcher(
        isAnyOf(
          loginUser.rejected,
          googleRegister.rejected,
          googleLogin.rejected,
        ),
        (state, action) => {
          state.isLoading = false;
          state.error =
            action.payload ?? action.error.message ?? "Authentication failed";
        },
      );
  },
});

export const { clearAuthError, sessionExpired, resetForgotPasswordState } =
  authSlice.actions;

export default authSlice.reducer;
