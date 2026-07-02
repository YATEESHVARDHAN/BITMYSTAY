import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/pricing")({ component: () => <ComingSoon title="Pricing rules" description="Set seasonal floors, weekday/weekend price bands, and auto-accept thresholds." /> });
