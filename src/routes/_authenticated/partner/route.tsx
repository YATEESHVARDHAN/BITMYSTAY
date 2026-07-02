import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Shell } from "@/components/app-shell";
import { partnerNav } from "@/components/sidebar-config";

export const Route = createFileRoute("/_authenticated/partner")({
  component: PartnerLayout,
});

function PartnerLayout() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const title = titleFor(pathname);
  return (
    <Shell groups={partnerNav} title={title}>
      <Outlet />
    </Shell>
  );
}

function titleFor(p: string) {
  if (p === "/partner") return "Partner dashboard";
  if (p.startsWith("/partner/bids")) return "Bid management";
  if (p.startsWith("/partner/bookings")) return "Bookings";
  if (p.startsWith("/partner/inventory")) return "Room inventory";
  if (p.startsWith("/partner/pricing")) return "Pricing rules";
  if (p.startsWith("/partner/revenue")) return "Revenue";
  if (p.startsWith("/partner/analytics")) return "Analytics";
  if (p.startsWith("/partner/reviews")) return "Reviews";
  if (p.startsWith("/partner/payments")) return "Payments";
  if (p.startsWith("/partner/profile")) return "Hotel profile";
  if (p.startsWith("/partner/settings")) return "Account settings";
  if (p.startsWith("/partner/support")) return "Support";
  return "Partner";
}
