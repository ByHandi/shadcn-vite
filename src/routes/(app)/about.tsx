import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";

export const Route = createFileRoute("/(app)/about")({
  component: About,
});

function About() {
  return (
    <>
      <AppHeader title="About" description="How routing is wired in this boilerplate." />

      <div className="flex p-4 md:p-6">
        <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
          <p className="text-muted-foreground">
            Add routes by creating files under <code>src/routes</code>. The route tree is
            regenerated automatically while the dev server runs.
          </p>
          <p className="text-muted-foreground">
            Directories wrapped in parentheses — <code>(app)</code>, <code>(auth)</code> — are route
            groups: they organise files and provide a shared layout via <code>route.tsx</code>, but
            contribute nothing to the URL.
          </p>
          <p className="text-muted-foreground">
            Sidebar entries live in <code>src/config/navigation.ts</code> and are gated by
            permission, module, and feature flag.
          </p>
        </div>
      </div>
    </>
  );
}
