import { createFileRoute } from "@tanstack/react-router";

import AppHeader from "@/components/app-header";
import Icon from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";

export const Route = createFileRoute("/(app)/dashboard")({
  component: Dashboard,
});

const stats = [
  { label: "Revenue", value: "Rp 412,8 jt", delta: "+12,4%", icon: "trending-up" },
  { label: "Open invoices", value: "38", delta: "-4", icon: "file-text" },
  { label: "Active users", value: "1.204", delta: "+86", icon: "users" },
] as const;

function Dashboard() {
  return (
    <>
      <AppHeader
        title="Dashboard"
        description="Everything below is placeholder content — swap it for your own widgets."
      />

      <div className="flex flex-col gap-6 p-4 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 rounded-lg border p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm">{stat.label}</span>
                <Icon name={stat.icon} className="size-4" />
              </div>
              <span className="font-heading text-2xl">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.delta} vs last month</span>
            </div>
          ))}
        </div>

        <Separator />

        <p className="text-sm text-muted-foreground">
          This page lives at <code>src/routes/(app)/dashboard.tsx</code> and inherits the sidebar
          from <code>src/routes/(app)/route.tsx</code>.
        </p>
      </div>
    </>
  );
}
