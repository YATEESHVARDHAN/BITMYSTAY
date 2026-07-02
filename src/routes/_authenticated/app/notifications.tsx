import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/notifications")({ component: () => <ComingSoon title="Notifications" description="Every accept, counter and price drop will appear here." /> });
