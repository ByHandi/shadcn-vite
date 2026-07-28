import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

import { Toaster } from "@/components/ui/sonner";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <nav className="flex gap-4 p-4 text-sm">
          <Link
            to="/"
            className="text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
            activeOptions={{ exact: true }}
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
          >
            About
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <Toaster />
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col gap-4 p-6 text-sm">
      <div>
        <h1 className="font-medium">Page not found</h1>
        <p className="text-muted-foreground">The page you were looking for does not exist.</p>
      </div>

      <Link to="/" className="underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
