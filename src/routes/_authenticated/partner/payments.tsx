import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/payments")({ component: () => <ComingSoon title="Payments" description="Payouts, statements and tax documents." /> });
