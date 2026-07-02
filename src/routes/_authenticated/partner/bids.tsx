import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listPartnerBids, partnerBidAction } from "@/lib/bids.functions";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { EmptyState } from "@/components/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search as SearchIcon, Gavel, Check, X, MessageSquare, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/partner/bids")({
  component: PartnerBidsPage,
});

const TABS = [
  { key: "open", label: "Open" },
  { key: "counter", label: "Counter offers" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
  { key: "closed", label: "Closed" },
  { key: "expired", label: "Missed" },
] as const;

type Bid = {
  id: string; status: string; bid_amount: number; counter_amount: number | null; counter_message: string | null;
  check_in: string; check_out: string; guests_count: number; message: string | null; rejection_reason: string | null; created_at: string;
  hotels?: { name?: string; city?: string; country?: string; cover_image?: string; base_price?: number };
  room_types?: { name?: string; listed_price?: number };
  profiles?: { first_name?: string; last_name?: string; avatar_url?: string };
};

function PartnerBidsPage() {
  const fetch = useServerFn(listPartnerBids);
  const { data: bids = [] } = useQuery({ queryKey: ["partner-bids"], queryFn: () => fetch() });
  const [q, setQ] = useState("");

  const filtered = (bids as Bid[]).filter(b =>
    !q || b.hotels?.name?.toLowerCase().includes(q.toLowerCase()) ||
    (b.profiles?.first_name + " " + b.profiles?.last_name).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by hotel or guest…" className="h-11 rounded-full pl-10" />
        </div>
        <p className="text-sm text-muted-foreground">{filtered.length} of {bids.length} bids</p>
      </div>

      <Tabs defaultValue="open">
        <TabsList className="h-11 w-full justify-start overflow-x-auto rounded-full bg-muted p-1">
          {TABS.map(t => {
            const n = filtered.filter(b => b.status === t.key).length;
            return (
              <TabsTrigger key={t.key} value={t.key} className="rounded-full px-4 whitespace-nowrap">
                {t.label} {n > 0 && <span className="ml-1.5 rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">{n}</span>}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {TABS.map(t => {
          const list = filtered.filter(b => b.status === t.key);
          return (
            <TabsContent key={t.key} value={t.key} className="mt-6 space-y-3">
              {list.length === 0 ? (
                <EmptyState icon={<Gavel className="h-6 w-6" />} title={`No ${t.label.toLowerCase()} bids`} description="They'll appear here the moment a guest submits one." />
              ) : list.map(b => <BidRow key={b.id} bid={b} />)}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}

function BidRow({ bid }: { bid: Bid }) {
  const action = useServerFn(partnerBidAction);
  const qc = useQueryClient();
  const [open, setOpen] = useState<null | "counter" | "reject">(null);
  const [counter, setCounter] = useState<number>(Math.round(Number(bid.bid_amount) * 1.15));
  const [msg, setMsg] = useState("");

  const listed = Number(bid.room_types?.listed_price ?? bid.hotels?.base_price ?? 0);
  const market = Math.round(listed * 0.85);
  const suggested = Math.round(listed * 0.78);
  const userBid = Number(bid.bid_amount);

  const mutation = useMutation({
    mutationFn: (vars: { action: "accept"|"reject"|"counter"; counter_amount?: number; counter_message?: string; rejection_reason?: string }) =>
      action({ data: { bid_id: bid.id, ...vars } }),
    onSuccess: () => { toast.success("Bid updated"); qc.invalidateQueries({ queryKey: ["partner-bids"] }); setOpen(null); },
    onError: (e: Error) => toast.error(e.message),
  });

  const guestName = `${bid.profiles?.first_name ?? "Guest"} ${(bid.profiles?.last_name ?? "")[0] ?? ""}.`;
  const initials = ((bid.profiles?.first_name?.[0] ?? "G") + (bid.profiles?.last_name?.[0] ?? "")).toUpperCase();
  const showActions = bid.status === "open" || bid.status === "counter";

  return (
    <div className="rounded-3xl bg-card p-6 shadow-soft">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Avatar className="h-12 w-12"><AvatarFallback className="bg-primary/15 text-primary font-semibold">{initials}</AvatarFallback></Avatar>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ink">{guestName}</span>
              <span className="text-xs text-muted-foreground">bidding on</span>
              <span className="font-medium text-ink">{bid.hotels?.name}</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>{bid.hotels?.city}, {bid.hotels?.country}</span>
              <span>•</span>
              <span>{bid.check_in} → {bid.check_out}</span>
              <span>•</span>
              <span>{bid.guests_count} guest{bid.guests_count>1?"s":""}</span>
              <span>•</span>
              <span>{bid.room_types?.name ?? "Any room"}</span>
            </div>
            {bid.message && <div className="mt-2 flex items-start gap-1.5 text-xs text-ink-soft"><MessageSquare className="h-3.5 w-3.5 mt-0.5" /><span className="italic">"{bid.message}"</span></div>}
          </div>
        </div>

        {/* Pricing strip */}
        <div className="flex shrink-0 items-center gap-5 rounded-2xl bg-secondary/60 px-5 py-3 text-center">
          <Stat label="User bid" value={`$${userBid.toFixed(0)}`} highlight />
          <Stat label="Market" value={`$${market}`} />
          <Stat label="Suggested" value={`$${suggested}`} accent />
        </div>

        {showActions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button size="sm" disabled={mutation.isPending} onClick={() => mutation.mutate({ action: "accept" })} className="rounded-full bg-success text-success-foreground hover:bg-success/90">
              <Check className="h-4 w-4" /> Accept
            </Button>
            <Button size="sm" variant="outline" onClick={() => setOpen("counter")} className="rounded-full">
              Counter
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setOpen("reject")} className="rounded-full text-destructive hover:bg-destructive/10">
              <X className="h-4 w-4" /> Reject
            </Button>
          </div>
        )}
        {bid.status === "accepted" && <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">Accepted</span>}
        {bid.status === "rejected" && <span className="rounded-full bg-destructive/15 px-3 py-1 text-xs font-semibold text-destructive">Rejected</span>}
        {(bid.status === "expired" || bid.status === "closed") && <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{bid.status}</span>}
      </div>

      {bid.status === "counter" && bid.counter_amount && (
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-warning/10 px-4 py-3 text-sm">
          <span><span className="font-semibold text-warning-foreground">Your counter:</span> ${Number(bid.counter_amount).toFixed(0)}{bid.counter_message ? ` — "${bid.counter_message}"` : ""}</span>
          <span className="text-xs text-muted-foreground">Awaiting guest response</span>
        </div>
      )}

      {/* Counter dialog */}
      <Dialog open={open === "counter"} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send a counter offer</DialogTitle>
            <DialogDescription>The guest will see your new price and message. They have 48 hours to decide.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div><Label>Counter amount per night</Label><Input type="number" value={counter} onChange={e => setCounter(Number(e.target.value))} className="mt-1 h-11" /></div>
            <div><Label>Message <span className="font-normal text-muted-foreground">(optional)</span></Label><Textarea value={msg} onChange={e => setMsg(e.target.value)} maxLength={500} rows={3} placeholder="Add context — why this price works for the dates." className="mt-1" /></div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(null)} className="rounded-full">Cancel</Button>
            <Button onClick={() => mutation.mutate({ action: "counter", counter_amount: counter, counter_message: msg || undefined })} disabled={mutation.isPending} className="rounded-full shadow-glow">
              {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Send counter
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reject dialog */}
      <Dialog open={open === "reject"} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject this bid?</DialogTitle>
            <DialogDescription>Optionally tell the guest why — it improves future offers.</DialogDescription>
          </DialogHeader>
          <Textarea value={msg} onChange={e => setMsg(e.target.value)} maxLength={500} rows={3} placeholder="Reason (optional)" />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(null)} className="rounded-full">Cancel</Button>
            <Button variant="destructive" onClick={() => mutation.mutate({ action: "reject", rejection_reason: msg || undefined })} disabled={mutation.isPending} className="rounded-full">Reject bid</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value, highlight, accent }: { label: string; value: string; highlight?: boolean; accent?: boolean }) {
  return (
    <div>
      <div className={`text-[10px] uppercase tracking-wider ${accent ? "text-accent-foreground" : "text-muted-foreground"}`}>{label}</div>
      <div className={`font-display text-lg ${highlight ? "text-primary" : accent ? "text-accent-foreground" : "text-ink"}`}>{value}</div>
    </div>
  );
}
