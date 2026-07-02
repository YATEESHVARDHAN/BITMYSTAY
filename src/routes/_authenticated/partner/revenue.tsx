import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/revenue")({ component: () => <ComingSoon title="Revenue" description="Track bid revenue, ADR, and forecast against your goals." /> });
