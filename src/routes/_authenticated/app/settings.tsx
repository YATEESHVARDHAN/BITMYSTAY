import { createFileRoute } from "@tanstack/react-router";
import { AccountSettings } from "@/components/account-settings";

export const Route = createFileRoute("/_authenticated/app/settings")({
  component: AccountSettings,
});
