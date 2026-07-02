import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/support")({ component: () => <ComingSoon title="Partner support" description="Talk to your dedicated revenue partner." /> });
