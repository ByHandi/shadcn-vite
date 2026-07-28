import type { LinkProps } from "@tanstack/react-router";

import type Icon from "@/components/ui/icon";

type IconName = React.ComponentProps<typeof Icon>["name"];

/**
 * Catalog of toggleable modules. Drives two things: which nav groups exist, and
 * the order they render in. A module shows only when it is enabled for the
 * active context *and* has at least one permitted item.
 *
 * Replace these with your own domains.
 */
export const MODULES = [
  { key: "reports", label: "Reports", order: 1 },
  { key: "admin", label: "Administration", order: 2 },
] as const;

export type ModuleKey = (typeof MODULES)[number]["key"];

/** Authz keys. Widen this union as you add permissions. */
export type PermissionCode = "user.view" | "report.view" | "settings.view";

/** Dark-launch flags. Widen this union as you add features. */
export type FeatureKey = "audit_log";

export interface NavItem {
  title: string;
  /** Typed against the generated route tree, so a typo fails `tsc`. */
  href: NonNullable<LinkProps["to"]>;
  icon: IconName;
  /**
   * When set, the item only renders if the current user has this permission
   * code — the canonical authz key, not the display name.
   */
  permission?: PermissionCode;
  /**
   * When set, the item belongs to a module and only shows when that module is
   * enabled. Also groups the item under the module's label, ordered by MODULES.
   * Items without a module are platform-level (always available, permission
   * aside).
   */
  module?: ModuleKey;
  /**
   * When set, the item only shows if this feature flag is enabled — hide a
   * feature's nav until it is rolled out.
   */
  feature?: FeatureKey;
}

// Grouped in the sidebar by `module`, in MODULES order: Platform → Reports →
// Administration. Keep this list ordered by module to mirror how it renders.
export const navItems: NavItem[] = [
  // ── Platform (always available) ─────────────────────────────────────────
  { title: "Dashboard", href: "/dashboard", icon: "layout-dashboard" },
  { title: "Home", href: "/", icon: "house" },
  { title: "Settings", href: "/settings", icon: "settings", permission: "settings.view" },
  { title: "About", href: "/about", icon: "info" },

  // ── Reports ─────────────────────────────────────────────────────────────
  {
    title: "Overview",
    href: "/reports",
    icon: "chart-line",
    permission: "report.view",
    module: "reports",
  },

  // ── Administration ──────────────────────────────────────────────────────
  {
    title: "Users",
    href: "/users",
    icon: "users",
    permission: "user.view",
    module: "admin",
  },
  {
    title: "Audit Log",
    href: "/audit-log",
    icon: "scroll-text",
    permission: "user.view",
    module: "admin",
    feature: "audit_log",
  },
];
