export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export const AUTH_ENDPOINTS = {
  login: "/auth/login",
  register: "/auth/register",
  forgotPassword: "/auth/forgot-password",
  refresh: "/auth/refresh-token",
  logout: "/auth/logout",
} as const;

/** Where the gate sends you once the session is unrecoverable. */
export const LOGIN_PATH = "/login";
