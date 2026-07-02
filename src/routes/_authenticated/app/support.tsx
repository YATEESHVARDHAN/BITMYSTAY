import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/support")({ component: () => <ComingSoon title="Support" description="Reach our travel concierge any time, day or night." /> });
