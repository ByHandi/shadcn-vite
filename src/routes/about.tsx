import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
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
      </div>
    </div>
  );
}
