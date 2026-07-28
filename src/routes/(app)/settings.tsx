import { createFileRoute } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import InputSwitch from "@/components/ui/input-switch";
import InputText from "@/components/ui/input-text";
import InputTextarea from "@/components/ui/input-textarea";
import { Separator } from "@/components/ui/separator";

export const Route = createFileRoute("/(app)/settings")({
  component: Settings,
});

interface SettingsValues {
  displayName: string;
  bio: string;
  emailNotifications: boolean;
}

function Settings() {
  const { control, handleSubmit, formState } = useForm<SettingsValues>({
    defaultValues: { displayName: "", bio: "", emailNotifications: true },
  });

  const onSubmit = handleSubmit(() => {
    toast.success("Settings saved");
  });

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage how your profile appears.</p>
      </div>

      <Separator />

      <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-4">
        <InputText.WithRHF
          control={control}
          name="displayName"
          label="Display name"
          placeholder="Jane Doe"
          required
        />
        <InputTextarea.WithRHF
          control={control}
          name="bio"
          label="Bio"
          description="Shown on your public profile."
          rows={4}
        />
        <InputSwitch.WithRHF
          control={control}
          name="emailNotifications"
          label="Email notifications"
        />

        <Button
          type="submit"
          className="self-start"
          isLoading={formState.isSubmitting}
          loadingText="Saving"
        >
          Save changes
        </Button>
      </form>
    </div>
  );
}
