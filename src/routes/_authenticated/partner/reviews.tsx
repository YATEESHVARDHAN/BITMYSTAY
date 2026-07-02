import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/reviews")({ component: () => <ComingSoon title="Reviews" description="Read and respond to guest reviews from accepted bids." /> });
