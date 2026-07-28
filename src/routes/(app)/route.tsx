import { Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";

import { toast } from "sonner";

import AppSidebar, { type SidebarUser } from "@/components/app-sidebar";
import { MobileFloatingNav } from "@/components/mobile-floating-nav";
import { SIDEBAR_COOKIE_NAME, SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { FeatureKey, ModuleKey } from "@/config/navigation";

export const Route = createFileRoute("/(app)")({
  component: AppLayout,
});

// Stand-ins for whatever your auth/context endpoint returns. Swap these for real
// data — a route `loader`, a react-query call, or a context provider.
const currentUser: SidebarUser = { name: "Demo User", email: "demo@example.com" };
const permissions = ["user.view", "report.view", "settings.view"];
const enabledModules: ModuleKey[] = ["reports", "admin"];
// Leave "audit_log" out to see the flag hide its nav entry (dark-launch).
const features: FeatureKey[] = [];

/**
 * SidebarProvider writes the collapsed/expanded choice to the `sidebar_state`
 * cookie but never reads it back — upstream expects a server to do that and hand
 * it in as `defaultOpen`. There is no server here, so read it ourselves.
 * Absent cookie → open, matching the provider's own default.
 */
function readSidebarDefaultOpen(): boolean {
  const entry = document.cookie
    .split(";")
    .map((row) => row.trim())
    .find((row) => row.startsWith(`${SIDEBAR_COOKIE_NAME}=`));

  return entry?.slice(SIDEBAR_COOKIE_NAME.length + 1) !== "false";
}

function AppLayout() {
  const navigate = useNavigate();
  // Only seeds the provider's initial state; it owns the value from then on.
  const defaultOpen = readSidebarDefaultOpen();

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar
        user={currentUser}
        permissions={permissions}
        enabledModules={enabledModules}
        features={features}
        onLogout={async () => {
          // Replace with a real sign-out call.
          toast.success("Signed out");
          await navigate({ to: "/login" });
        }}
      />

      <SidebarInset className="pb-20 md:pb-0">
        <Outlet />
      </SidebarInset>

      {/* The only way to open the sidebar on mobile — the desktop rail is hidden there. */}
      <MobileFloatingNav />
    </SidebarProvider>
  );
}
