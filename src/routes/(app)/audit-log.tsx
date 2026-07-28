import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";

export const Route = createFileRoute("/(app)/audit-log")({
  component: AuditLog,
});

function AuditLog() {
  return (
    <>
      <AppHeader
        title="Audit Log"
        description="Hidden from the sidebar until the `audit_log` flag is on."
        showBackButton
      />
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Placeholder. The route stays reachable by URL — the feature flag only gates the nav entry,
        which is what dark-launching is for.
      </div>
    </>
  );
}
