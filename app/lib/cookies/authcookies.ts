import Cookies from "js-cookie";

const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";

const cookieOptions = {
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

// Example: 15-minute access token and 7-day refresh token.
// These durations must match your backend's token expiration policy.
function saveAuthTokens(accessToken: string, refreshToken: string) {
  saveAccessToken(accessToken);
  saveRefreshToken(refreshToken);
}

// save access token
function saveAccessToken(token: string) {
  Cookies.set(ACCESS_TOKEN, token, {
    ...cookieOptions,
    expires: 15 / (24 * 60),
  });
}
// save refresh token
function saveRefreshToken(token: string) {
  Cookies.set(REFRESH_TOKEN, token, {
    ...cookieOptions,
    expires: 7,
  });
}

function getAccessToken(): string | undefined {
  return typeof window === "undefined" ? undefined : Cookies.get(ACCESS_TOKEN);
}

function getRefreshToken(): string | undefined {
  return typeof window === "undefined" ? undefined : Cookies.get(REFRESH_TOKEN);
}

function hasAuthCookie(): boolean {
  return Boolean(getAccessToken() || getRefreshToken());
}

function clearAuthCookies() {
  if (typeof window === "undefined") return;

  Cookies.remove(ACCESS_TOKEN, { path: "/" });
  Cookies.remove(REFRESH_TOKEN, { path: "/" });
}

export {
  clearAuthCookies,
  hasAuthCookie,
  getAccessToken,
  getRefreshToken,
  saveAuthTokens,
  saveAccessToken,
  saveRefreshToken,
};
