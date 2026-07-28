import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/about")({
  component: About,
});

function About() {
  return (
    <div className="flex p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <h1 className="font-medium">About</h1>
        <p className="text-muted-foreground">
          Add routes by creating files under <code>src/routes</code>. The route tree is regenerated
          automatically while the dev server runs.
        </p>
        <p className="text-muted-foreground">
          Directories wrapped in parentheses — <code>(app)</code>, <code>(auth)</code> — are route
          groups: they organise files and provide a shared layout via <code>route.tsx</code>, but
          contribute nothing to the URL.
        </p>
      </div>
    </div>
  );
}
