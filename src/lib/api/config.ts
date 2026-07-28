const DEV_FALLBACK = "http://localhost:4000";

function resolveApiUrl(): string {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  // A production build cannot reach here — `vite.config.ts` fails the build when
  // VITE_API_URL is unset, precisely so this never ships pointing at localhost.
  console.warn(`VITE_API_URL is not set — falling back to ${DEV_FALLBACK}. See .env.example.`);
  return DEV_FALLBACK;
}

export const API_URL = resolveApiUrl();

export const AUTH_ENDPOINTS = {
  login: "/auth/login",
  register: "/auth/register",
  forgotPassword: "/auth/forgot-password",
  refresh: "/auth/refresh-token",
  logout: "/auth/logout",
} as const;

/** Where the gate sends you once the session is unrecoverable. */
export const LOGIN_PATH = "/login";
