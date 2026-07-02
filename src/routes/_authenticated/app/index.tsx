import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listMyBids } from "@/lib/bids.functions";
import { listHotels } from "@/lib/hotels.functions";
import { HotelCard } from "@/components/hotel-card";
import { Gavel, Calendar, Gift, Heart, ArrowUpRight, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_authenticated/app/")({
  component: Dashboard,
});

function Dashboard() {
  const fetchBids = useServerFn(listMyBids);
  const fetchHotels = useServerFn(listHotels);
  const { data: bids = [] } = useQuery({ queryKey: ["my-bids"], queryFn: () => fetchBids() });
  const { data: hotels = [] } = useQuery({ queryKey: ["hotels", "recommended"], queryFn: () => fetchHotels({ data: undefined }) });

  const active = bids.filter(b => b.status === "open").length;
  const counter = bids.filter(b => b.status === "counter").length;
  const accepted = bids.filter(b => b.status === "accepted").length;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-6 py-10">
      {/* Hero metric strip */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric icon={<Gavel />} label="Active bids" value={active} tone="primary" cta={{ to: "/app/bids", label: "Review" }} />
        <Metric icon={<TrendingUp />} label="Counter offers" value={counter} tone="accent" cta={{ to: "/app/bids", label: "View" }} />
        <Metric icon={<Calendar />} label="Upcoming bookings" value={accepted} tone="success" cta={{ to: "/app/bookings", label: "Open" }} />
        <Metric icon={<Gift />} label="Rewards points" value={"1,240"} tone="warning" cta={{ to: "/app/rewards", label: "Redeem" }} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl bg-card p-7 shadow-soft">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-ink">Recent bids</h2>
              <p className="text-sm text-muted-foreground">Your last 5 bids and their status.</p>
            </div>
            <Link to="/app/bids" className="text-sm font-medium text-primary hover:underline">All bids →</Link>
          </div>
          <div className="mt-5 divide-y divide-border">
            {bids.slice(0, 5).map(b => (
              <Link key={b.id} to="/app/bids" className="flex items-center gap-4 py-4 hover:bg-secondary/40 -mx-3 px-3 rounded-xl">
                <img src={(b as { hotels?: { cover_image?: string } }).hotels?.cover_image ?? ""} className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-ink truncate">{(b as { hotels?: { name?: string } }).hotels?.name}</div>
                  <div className="text-xs text-muted-foreground">{b.check_in} → {b.check_out} · {b.guests_count} guest{b.guests_count>1?"s":""}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-ink">${Number(b.bid_amount).toFixed(0)}</div>
                  <StatusPill status={b.status} />
                </div>
              </Link>
            ))}
            {bids.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-sm text-muted-foreground">No bids yet.</p>
                <Link to="/app/search" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Find a hotel to bid on →</Link>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-primary via-primary to-[oklch(0.6_0.2_22)] p-7 text-primary-foreground shadow-glow">
          <Heart className="h-6 w-6" />
          <h3 className="mt-3 font-display text-2xl">You save more when you bid early.</h3>
          <p className="mt-2 text-sm text-white/85">Hotels accept 67% more bids placed 14+ days in advance.</p>
          <Link to="/app/search" className="mt-6 inline-flex items-center gap-1 rounded-full bg-background/15 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-background/25">
            Start a new bid <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-display text-2xl text-ink">Picked for you</h2>
          <Link to="/app/search" className="text-sm font-medium text-primary hover:underline">Browse all →</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {hotels.slice(0, 4).map(h => <HotelCard key={h.id} hotel={h} />)}
        </div>
      </section>
    </div>
  );
}

function Metric({ icon, label, value, tone, cta }: { icon: React.ReactNode; label: string; value: React.ReactNode; tone: "primary"|"accent"|"success"|"warning"; cta: { to: string; label: string } }) {
  const toneBg = { primary: "bg-primary/10 text-primary", accent: "bg-accent/15 text-accent-foreground", success: "bg-success/15 text-success", warning: "bg-warning/15 text-warning-foreground" }[tone];
  return (
    <div className="group rounded-3xl bg-card p-6 shadow-soft transition hover:shadow-card">
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${toneBg}`}>{icon}</div>
      <div className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-4xl text-ink">{value}</div>
      <Link to={cta.to} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-70 transition group-hover:opacity-100">
        {cta.label} <ArrowUpRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    open: "bg-secondary text-ink",
    counter: "bg-warning/20 text-warning-foreground",
    accepted: "bg-success/20 text-success",
    rejected: "bg-destructive/15 text-destructive",
    expired: "bg-muted text-muted-foreground",
    closed: "bg-muted text-muted-foreground",
  };
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${map[status] ?? "bg-secondary"}`}>{status}</span>;
}
