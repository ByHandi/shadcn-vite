import { Link, type LinkProps, Outlet, createFileRoute, useLocation } from "@tanstack/react-router";

import Icon from "@/components/ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const Route = createFileRoute("/(app)")({
  component: AppLayout,
});

interface NavItem {
  label: string;
  to: LinkProps["to"];
  icon: React.ComponentProps<typeof Icon>["name"];
}

const navItems: NavItem[] = [
  { label: "Home", to: "/", icon: "house" },
  { label: "Dashboard", to: "/dashboard", icon: "layout-dashboard" },
  { label: "Settings", to: "/settings", icon: "settings" },
  { label: "About", to: "/about", icon: "info" },
];

function AppLayout() {
  const { pathname } = useLocation();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="px-4 py-3">
          <span className="font-heading text-base">shadcn-vite</span>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={pathname === item.to} tooltip={item.label}>
                      <Link to={item.to}>
                        <Icon name={item.icon} />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm text-muted-foreground">Signed in as demo@example.com</span>
        </header>

        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
