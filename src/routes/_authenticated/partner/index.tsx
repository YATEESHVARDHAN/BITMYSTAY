import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listPartnerBids } from "@/lib/bids.functions";
import { TrendingUp, Gavel, BedDouble, DollarSign, ArrowUpRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export const Route = createFileRoute("/_authenticated/partner/")({
  component: PartnerDashboard,
});

const SAMPLE_TREND = Array.from({ length: 14 }).map((_, i) => ({
  d: `D${i + 1}`,
  v: Math.round(800 + Math.sin(i / 2) * 220 + i * 35 + Math.random() * 90),
}));

function PartnerDashboard() {
  const fetch = useServerFn(listPartnerBids);
  const { data: bids = [] } = useQuery({ queryKey: ["partner-bids"], queryFn: () => fetch() });
  const open = bids.filter(b => b.status === "open").length;
  const accepted = bids.filter(b => b.status === "accepted").length;
  const revenue = bids.filter(b => b.status === "accepted").reduce((s, b) => s + Number(b.bid_amount), 0);
  const acceptance = bids.length ? Math.round((accepted / bids.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-10">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPI icon={<Gavel />} label="Open bids" value={open} delta="+12% wk"/>
        <KPI icon={<TrendingUp />} label="Acceptance rate" value={`${acceptance}%`} delta="+4 pts"/>
        <KPI icon={<DollarSign />} label="Bid revenue" value={`$${revenue.toFixed(0)}`} delta="MTD"/>
        <KPI icon={<BedDouble />} label="Occupancy" value="72%" delta="this month"/>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <div className="rounded-3xl bg-card p-7 shadow-soft">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-ink">Revenue (14 days)</h2>
              <p className="text-sm text-muted-foreground">Accepted bid revenue, daily.</p>
            </div>
            <Link to="/partner/revenue" className="text-sm font-medium text-primary hover:underline">Details →</Link>
          </div>
          <div className="mt-6 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SAMPLE_TREND} margin={{ left: 0, right: 0, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.68 0.21 22)" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="oklch(0.68 0.21 22)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Tooltip cursor={{ stroke: "var(--border)" }} contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }}/>
                <Area type="monotone" dataKey="v" stroke="oklch(0.68 0.21 22)" strokeWidth={2.5} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-ink to-[oklch(0.18_0.04_268)] p-7 text-background shadow-card">
          <h3 className="font-display text-xl">Tonight's opportunity</h3>
          <p className="mt-2 text-sm text-background/70">You have <span className="text-primary font-semibold">{open}</span> open bids waiting for a response. Average time-to-accept is 6h.</p>
          <Link to="/partner/bids" className="mt-6 inline-flex items-center gap-1 rounded-full bg-background/10 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-background/20">
            Review bids <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function KPI({ icon, label, value, delta }: { icon: React.ReactNode; label: string; value: React.ReactNode; delta: string }) {
  return (
    <div className="rounded-3xl bg-card p-6 shadow-soft">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">{icon}</div>
      <div className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-4xl text-ink">{value}</div>
      <div className="mt-1 text-xs text-success">{delta}</div>
    </div>
  );
}
