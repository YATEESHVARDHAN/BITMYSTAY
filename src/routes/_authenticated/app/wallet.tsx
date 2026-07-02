import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/wallet")({ component: () => <ComingSoon title="Wallet" description="Pre-load credit, store cards and manage refunds in one place." /> });
