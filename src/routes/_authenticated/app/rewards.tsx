import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/rewards")({ component: () => <ComingSoon title="Rewards" description="Earn points on every accepted bid. Redeem for upgrades, late check-outs and free nights." /> });
