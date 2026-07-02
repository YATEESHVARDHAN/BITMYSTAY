import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/bookings")({ component: () => <ComingSoon title="Booking history" description="Stays you've completed and upcoming reservations land here." /> });
