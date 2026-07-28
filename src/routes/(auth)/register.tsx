import { Link, createFileRoute } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

import InputText from "@/components/form/input-text";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(auth)/register")({
  component: Register,
});

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function Register() {
  const { control, handleSubmit, formState, getValues } = useForm<RegisterValues>({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = handleSubmit((values) => {
    // Replace with a real sign-up call.
    toast.success("Account created", { description: values.email });
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl">Create account</h1>
        <p className="text-sm text-muted-foreground">Takes less than a minute.</p>
      </div>

      <div className="flex flex-col gap-4">
        <InputText.WithRHF
          control={control}
          name="name"
          label="Full name"
          autoComplete="name"
          required
        />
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
          description="At least 8 characters."
          autoComplete="new-password"
          required
          rules={{ minLength: { value: 8, message: "Use at least 8 characters" } }}
        />
        <InputText.WithRHF
          control={control}
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          required
          rules={{
            validate: (value) => value === getValues("password") || "Passwords do not match",
          }}
        />
      </div>

      <Button type="submit" isLoading={formState.isSubmitting} loadingText="Creating account">
        Create account
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link to="/login" className="text-foreground underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </form>
  );
}
