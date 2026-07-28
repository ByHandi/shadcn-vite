import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";

export const Route = createFileRoute("/(app)/reports")({
  component: Reports,
});

function Reports() {
  return (
    <>
      <AppHeader title="Reports" description="Gated behind the `reports` module." />
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Placeholder. This route is reachable only while the <code>reports</code> module is enabled
        and the user holds <code>report.view</code>.
      </div>
    </>
  );
}
