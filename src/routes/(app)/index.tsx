import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(app)/")({
  component: Home,
});

function Home() {
  return (
    <>
      <AppHeader
        title="Project ready!"
        description="You may now add components and start building."
      />

      <div className="flex p-4 md:p-6">
        <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
          <div>
            <p>We&apos;ve already added the button component for you.</p>
            <Button className="mt-2">Button</Button>
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            (Press <kbd>d</kbd> to toggle dark mode)
          </div>
        </div>
      </div>
    </>
  );
}
