import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/partner/bookings")({ component: () => <ComingSoon title="Bookings" description="Confirmed stays, check-in status and invoices live here." /> });
