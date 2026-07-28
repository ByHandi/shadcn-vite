import { Link, createFileRoute } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

import InputText from "@/components/form/input-text";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(auth)/forgot-password")({
  component: ForgotPassword,
});

interface ForgotPasswordValues {
  email: string;
}

function ForgotPassword() {
  const { control, handleSubmit, formState } = useForm<ForgotPasswordValues>({
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit((values) => {
    // Replace with a real password-reset call.
    toast.success("Reset link sent", { description: values.email });
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl">Reset password</h1>
        <p className="text-sm text-muted-foreground">
          We&apos;ll email you a link to choose a new one.
        </p>
      </div>

      <InputText.WithRHF
        control={control}
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        required
      />

      <Button type="submit" isLoading={formState.isSubmitting} loadingText="Sending link">
        Send reset link
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link to="/login" className="text-foreground underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
