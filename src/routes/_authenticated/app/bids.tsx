import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listMyBids } from "@/lib/bids.functions";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { Gavel } from "lucide-react";

export const Route = createFileRoute("/_authenticated/app/bids")({
  component: MyBidsPage,
});

const STATUSES = [
  { key: "open", label: "Active" },
  { key: "counter", label: "Counter offers" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
  { key: "expired", label: "Closed" },
] as const;

function MyBidsPage() {
  const fetch = useServerFn(listMyBids);
  const { data: bids = [] } = useQuery({ queryKey: ["my-bids"], queryFn: () => fetch() });
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Tabs defaultValue="open">
        <TabsList className="h-11 rounded-full bg-muted p-1">
          {STATUSES.map(s => {
            const n = bids.filter(b => b.status === s.key).length;
            return <TabsTrigger key={s.key} value={s.key} className="rounded-full px-4">{s.label} {n > 0 && <span className="ml-1 rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">{n}</span>}</TabsTrigger>;
          })}
        </TabsList>
        {STATUSES.map(s => {
          const list = bids.filter(b => b.status === s.key);
          return (
            <TabsContent key={s.key} value={s.key} className="mt-6">
              {list.length === 0 ? (
                <EmptyState icon={<Gavel className="h-6 w-6" />} title={`No ${s.label.toLowerCase()} bids`} description="Find a hotel you love and place your first bid."
                  action={<Button asChild className="rounded-full"><Link to="/app/search">Find a hotel</Link></Button>} />
              ) : (
                <div className="space-y-3">
                  {list.map(b => {
                    const h = (b as { hotels?: { name?: string; city?: string; country?: string; cover_image?: string; slug?: string } }).hotels;
                    return (
                      <div key={b.id} className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-soft">
                        <img src={h?.cover_image ?? ""} className="h-20 w-28 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-ink">{h?.name}</div>
                          <div className="text-xs text-muted-foreground">{h?.city}, {h?.country}</div>
                          <div className="mt-1 text-xs text-muted-foreground">{b.check_in} → {b.check_out} · {b.guests_count} guest{b.guests_count>1?"s":""}</div>
                          {b.status === "counter" && b.counter_amount && <div className="mt-2 text-xs text-warning-foreground">Hotel countered with ${Number(b.counter_amount).toFixed(0)}/night{b.counter_message ? ` — "${b.counter_message}"` : ""}</div>}
                          {b.status === "rejected" && b.rejection_reason && <div className="mt-2 text-xs text-destructive">"{b.rejection_reason}"</div>}
                        </div>
                        <div className="text-right">
                          <div className="font-display text-2xl text-ink">${Number(b.bid_amount).toFixed(0)}</div>
                          <div className="text-[10px] text-muted-foreground">your bid / night</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
