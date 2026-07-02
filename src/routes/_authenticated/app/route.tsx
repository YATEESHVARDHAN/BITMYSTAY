import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/app-shell";
import { guestNav } from "@/components/sidebar-config";
import { useRouterState } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/app")({
  component: GuestLayout,
});

function GuestLayout() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const title = titleFor(pathname);
  return (
    <Shell groups={guestNav} title={title}>
      <Outlet />
    </Shell>
  );
}

function titleFor(p: string) {
  if (p === "/app") return "Welcome back";
  if (p.startsWith("/app/search")) return "Search hotels";
  if (p.startsWith("/app/bid/")) return "Place your bid";
  if (p.startsWith("/app/bids")) return "My bids";
  if (p.startsWith("/app/bookings")) return "Booking history";
  if (p.startsWith("/app/wishlist")) return "Wishlist";
  if (p.startsWith("/app/rewards")) return "Rewards";
  if (p.startsWith("/app/wallet")) return "Wallet";
  if (p.startsWith("/app/notifications")) return "Notifications";
  if (p.startsWith("/app/messages")) return "Messages";
  if (p.startsWith("/app/profile")) return "Profile";
  if (p.startsWith("/app/settings")) return "Account settings";
  if (p.startsWith("/app/support")) return "Support";
  return "Bid My Stay";
}
