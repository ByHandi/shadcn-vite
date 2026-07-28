import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";
import { Button } from "@/components/ui/button";
import Icon from "@/components/ui/icon";

export const Route = createFileRoute("/(app)/users")({
  component: Users,
});

function Users() {
  return (
    <>
      <AppHeader
        title="Users"
        description="Demonstrates AppHeader's endContent slot."
        endContent={
          <Button size="sm" startContent={<Icon name="plus" className="size-4" />}>
            Invite user
          </Button>
        }
      />
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Placeholder. Requires the <code>admin</code> module and <code>user.view</code>.
      </div>
    </>
  );
}
