import { api, refreshSession } from "./client";
import { AUTH_ENDPOINTS, LOGIN_PATH } from "./config";
import { ApiError } from "./errors";
import { clearAccessToken, getAccessToken, setAccessToken } from "./token";

interface Session {
  access_token?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export async function login(credentials: LoginCredentials): Promise<void> {
  const res = await api.post<Session>(AUTH_ENDPOINTS.login, credentials);
  const token = res.data?.access_token;

  if (!token) {
    throw new ApiError("Sign-in succeeded but no access token was returned.", 500);
  }

  setAccessToken(token);
}

/**
 * Registers the account. Returns whether the API also opened a session — some
 * back ends sign you straight in, others want an email confirmation first.
 */
export async function register(payload: RegisterPayload): Promise<{ signedIn: boolean }> {
  const res = await api.post<Session>(AUTH_ENDPOINTS.register, payload);
  const token = res.data?.access_token;

  if (!token) return { signedIn: false };

  setAccessToken(token);
  return { signedIn: true };
}

export async function requestPasswordReset(email: string): Promise<void> {
  await api.post(AUTH_ENDPOINTS.forgotPassword, { email });
}

export async function logout(): Promise<void> {
  // Best-effort revocation — a failure here must not strand the user in a
  // half-signed-out state, so the local teardown happens either way.
  await api.post(AUTH_ENDPOINTS.logout).catch(() => undefined);

  clearAccessToken();
  // Full reload for the same reason as an expired session: it clears the
  // react-query cache and all component state.
  window.location.assign(LOGIN_PATH);
}

let bootstrap: Promise<void> | null = null;

/**
 * Access tokens live in memory only, so every reload starts with none. Trade the
 * httpOnly refresh cookie for a fresh token — once per page load, however many
 * route guards ask for it.
 *
 * Never rejects: "no session" is a normal outcome, and the guards decide what to
 * do about it.
 */
export function ensureSession(): Promise<void> {
  bootstrap ??= refreshSession().then(() => undefined);
  return bootstrap;
}

export function isAuthenticated(): boolean {
  return getAccessToken() !== null;
}
