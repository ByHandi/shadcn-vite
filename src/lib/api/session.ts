import { queryOptions } from "@tanstack/react-query";

import { api } from "./client";
import { ApiError } from "./errors";

import type { FeatureKey, ModuleKey } from "@/config/navigation";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role?: {
    id: number;
    name: string;
    /** Canonical authz keys — what the nav gates on. */
    permissionCodes: string[];
  } | null;
}

/** What the active context enables, independent of who the user is. */
interface ActiveContext {
  modules: ModuleKey[];
  permissions: string[];
  features: string[];
}

export interface SessionContext {
  user: CurrentUser;
  permissions: string[];
  enabledModules: ModuleKey[];
  features: FeatureKey[];
}

/**
 * Turns whatever the API exposes into exactly what the app shell needs. Mirrors
 * the split this project's API uses — `/me` for identity, `/context` for what the
 * active entity enables. If your API answers both in one request, collapse this
 * into a single call; nothing outside this function knows the difference.
 */
async function fetchSessionContext(): Promise<SessionContext> {
  const [me, context] = await Promise.all([
    api.get<CurrentUser>("/me"),
    // Best-effort: without an active entity the API may not serve this, and the
    // user's global role is a valid fallback. A hard failure here would block the
    // whole shell over data the sidebar can degrade without.
    api.get<ActiveContext>("/context").catch((error: unknown) => {
      console.warn("Falling back to the global role — /context failed:", error);
      return null;
    }),
  ]);

  const user = me.data;
  if (!user) {
    throw new ApiError("Signed in, but /me returned no user.", 500);
  }

  return {
    user,
    // Effective codes for the active entity; the global role when there is none.
    permissions: context?.data?.permissions ?? user.role?.permissionCodes ?? [],
    enabledModules: context?.data?.modules ?? [],
    features: (context?.data?.features ?? []) as FeatureKey[],
  };
}

export const SESSION_CONTEXT_KEY = ["session", "context"] as const;

export function sessionContextQuery() {
  return queryOptions({
    queryKey: SESSION_CONTEXT_KEY,
    queryFn: fetchSessionContext,
    // The shell reads this on every navigation; refetching that often is waste.
    staleTime: 5 * 60_000,
  });
}
