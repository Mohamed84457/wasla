import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import {
  clearAuthCookies,
  getAccessToken,
  getRefreshToken,
  saveAccessToken,
  saveRefreshToken,
} from "./cookies/authcookies";
// types & interfaces
import { RefreshResponse } from "../types/auth";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

// public instance of axios configure to use it
export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// This client does not use the normal api response interceptor.
const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

// Avoid multiple simultaneous refresh requests.
let refreshPromise: Promise<string> | null = null;

// Lets the Redux provider clear auth state without importing
// the Redux store into this file.
type SessionExpiredHandler = (() => void) | null;

let sessionExpiredHandler: SessionExpiredHandler = null;

export function setSessionExpiredHandler(handler: SessionExpiredHandler) {
  sessionExpiredHandler = handler;
}

// 1. Attach the current access token to every normal request.
api.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return config;
});

function shouldSkipRefresh(url = ""): boolean {
  const excludedPaths = [
    "/login",
    "/register",
    "/register/provider",
    "/refresh",
    "/reset-password",
    "/forgot-password",
    "/logout",
  ];

  return excludedPaths.some((path) => url.includes(path));
}

async function requestNewAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error("No refresh token is available");
  }

  // The example backend expects the refresh token in the body.
  // Change this to match your backend's contract.
  const { data } = await refreshClient.post<RefreshResponse>(
    "/api/Auth/refresh-token",
    {
      refreshToken,
    },
  );

  if (!data.accessToken || !data.refreshToken) {
    throw new Error("Refresh response has no tokens");
  }

  saveAccessToken(data.accessToken);
  saveRefreshToken(data.refreshToken);

  // Some APIs rotate refresh tokens; others don't.
  if (data.refreshToken) {
    saveRefreshToken(data.refreshToken);
  }

  return data.accessToken;
}

export async function getValidAccessToken(): Promise<string | undefined> {
  const currentToken = getAccessToken();
  if (currentToken) {
    return currentToken;
  }

  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    return undefined;
  }

  try {
    if (!refreshPromise) {
      refreshPromise = requestNewAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    return await refreshPromise;
  } catch {
    clearAuthCookies();
    sessionExpiredHandler?.();
    return undefined;
  }
}

// 2. If a request receives 401, try refreshing the access token.
api.interceptors.response.use(
  (response) => response,

  async (error: any) => {
    console.log("error", error);
    const originalRequest = error.config as RetryConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      shouldSkipRefresh(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = requestNewAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;

      // Retry the original request with the fresh token.
      originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);

      return api(originalRequest);
    } catch (refreshError) {
      // The session can no longer be restored.
      clearAuthCookies();
      sessionExpiredHandler?.();

      return Promise.reject(refreshError);
    }
  },
);
