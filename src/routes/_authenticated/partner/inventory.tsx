import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/inventory")({ component: () => <ComingSoon title="Room inventory" description="Manage room types, capacity and availability calendars." /> });
