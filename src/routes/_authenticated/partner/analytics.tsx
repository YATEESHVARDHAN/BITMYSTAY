import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/analytics")({ component: () => <ComingSoon title="Analytics" description="Occupancy, acceptance rate, and source-of-bid breakdowns." /> });
