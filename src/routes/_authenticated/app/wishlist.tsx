import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/wishlist")({ component: () => <ComingSoon title="Your wishlist" description="Save boutique hotels you love and bid when timing is right." /> });
