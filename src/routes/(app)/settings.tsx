import { createFileRoute } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

import AppHeader from "@/components/app-header";
import InputSwitch from "@/components/form/input-switch";
import InputText from "@/components/form/input-text";
import InputTextarea from "@/components/form/input-textarea";
import { Button } from "@/components/ui/button";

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
    <>
      <AppHeader title="Settings" description="Manage how your profile appears." />

      <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-4 p-4 md:p-6">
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
    </>
  );
}
