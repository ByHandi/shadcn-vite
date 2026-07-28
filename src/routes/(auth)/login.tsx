import { Link, createFileRoute } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

import InputText from "@/components/form/input-text";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(auth)/login")({
  component: Login,
});

interface LoginValues {
  email: string;
  password: string;
}

function Login() {
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit((values) => {
    // Replace with a real sign-in call.
    toast.success("Signed in", { description: values.email });
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl">Sign in</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back. Enter your credentials to continue.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <InputText.WithRHF
          control={control}
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <InputText.WithRHF
          control={control}
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          required
        />
      </div>

      <div className="flex flex-col gap-3">
        <Button type="submit" isLoading={formState.isSubmitting} loadingText="Signing in">
          Sign in
        </Button>
        <Link
          to="/forgot-password"
          className="text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          Forgot your password?
        </Link>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        No account?{" "}
        <Link to="/register" className="text-foreground underline underline-offset-4">
          Create one
        </Link>
      </p>
    </form>
  );
}
