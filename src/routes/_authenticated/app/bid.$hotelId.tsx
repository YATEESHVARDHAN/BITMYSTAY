import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { getHotel } from "@/lib/hotels.functions";
import { submitBid } from "@/lib/bids.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const search = z.object({ hotelId: z.string().optional() });

export const Route = createFileRoute("/_authenticated/app/bid/$hotelId")({
  validateSearch: search,
  component: BidPage,
});

function BidPage() {
  const { hotelId } = Route.useParams();
  const navigate = useNavigate();

  // Need slug to fetch hotel by id — load directly via supabase publishable read? Simpler: pass through getHotel by id-via-slug.
  // For demo: fetch all and pick. (small dataset)
  // Better: a getHotelById server fn — but to keep it simple, call supabase client directly.
  const { data: hotel } = useQuery({
    queryKey: ["hotel-by-id", hotelId],
    queryFn: async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data: h } = await supabase.from("hotels").select("*").eq("id", hotelId).maybeSingle();
      const { data: rooms } = await supabase.from("room_types").select("*").eq("hotel_id", hotelId).order("listed_price");
      return { hotel: h, rooms: rooms ?? [] };
    },
  });

  const submit = useServerFn(submitBid);
  type BidInput = { hotel_id: string; room_type_id?: string; check_in: string; check_out: string; guests_count: number; bid_amount: number; message?: string };
  const mutation = useMutation({
    mutationFn: (vars: BidInput) => submit({ data: vars }),
    onSuccess: () => { toast.success("Bid submitted! The hotel has 48 hours to respond."); navigate({ to: "/app/bids" }); },
    onError: (e: Error) => toast.error(e.message),
  });

  const [roomId, setRoomId] = useState<string | undefined>();
  const [checkIn, setCheckIn] = useState(new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10));
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10));
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState("");

  const listed = Number(hotel?.hotel?.base_price ?? 0);
  const floor = Math.round(listed * 0.4);
  const ceiling = Math.round(listed * 1.0);
  const suggested = Math.round(listed * 0.65);
  const [bid, setBid] = useState(suggested);

  // Refresh suggested when hotel loads
  if (hotel?.hotel && bid === 0) setBid(suggested);

  if (!hotel?.hotel) return <div className="p-12 text-center text-muted-foreground">Loading…</div>;

  const acceptanceOdds = bid >= listed * 0.85 ? "High" : bid >= listed * 0.7 ? "Medium" : "Low";
  const oddsTone = acceptanceOdds === "High" ? "bg-success/15 text-success" : acceptanceOdds === "Medium" ? "bg-warning/15 text-warning-foreground" : "bg-destructive/15 text-destructive";

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <img src={hotel.hotel.cover_image ?? ""} alt="" className="h-64 w-full object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink">{hotel.hotel.name}</h2>
            <p className="text-sm text-muted-foreground">{hotel.hotel.city}, {hotel.hotel.country}</p>
          </div>

          <div className="rounded-3xl bg-card p-6 shadow-soft space-y-5">
            <div>
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Room type</Label>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {hotel.rooms.map((r: { id: string; name: string; listed_price: number; capacity: number }) => (
                  <button key={r.id} type="button" onClick={() => setRoomId(r.id)}
                    className={`rounded-2xl border p-4 text-left transition ${roomId === r.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:bg-secondary"}`}>
                    <div className="font-medium text-ink">{r.name}</div>
                    <div className="text-xs text-muted-foreground">Sleeps {r.capacity}</div>
                    <div className="mt-2 text-sm font-semibold text-ink">${Math.round(Number(r.listed_price))}<span className="text-xs font-normal text-muted-foreground">/night</span></div>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><Label>Check in</Label><Input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="mt-1 h-11 rounded-xl" /></div>
              <div><Label>Check out</Label><Input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="mt-1 h-11 rounded-xl" /></div>
              <div><Label>Guests</Label><Input type="number" min={1} max={10} value={guests} onChange={e => setGuests(Number(e.target.value))} className="mt-1 h-11 rounded-xl" /></div>
            </div>
            <div>
              <Label>Message to the hotel <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Textarea value={message} onChange={e => setMessage(e.target.value)} maxLength={500} rows={3} className="mt-1 rounded-xl" placeholder="Why this trip? Why this hotel?" />
            </div>
          </div>
        </div>

        {/* Bid panel */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl bg-card p-7 shadow-card">
            <div className="flex items-center gap-2 text-xs text-primary"><Sparkles className="h-3.5 w-3.5" />Your offer</div>
            <div className="mt-3 font-display text-5xl text-ink">${bid}</div>
            <div className="text-xs text-muted-foreground">per night · listed ${listed}</div>

            <div className="mt-6">
              <Slider min={floor} max={ceiling} step={5} value={[bid]} onValueChange={(v) => setBid(v[0])} />
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                <span>${floor} floor</span>
                <span>${suggested} suggested</span>
                <span>${ceiling} listed</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl bg-secondary p-4">
              <div className="text-xs text-muted-foreground">Acceptance odds</div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${oddsTone}`}>{acceptanceOdds}</span>
            </div>

            <Button
              disabled={mutation.isPending || !roomId}
              onClick={() => mutation.mutate({ hotel_id: hotelId, room_type_id: roomId, check_in: checkIn, check_out: checkOut, guests_count: guests, bid_amount: bid, message: message || undefined })}
              className="mt-6 h-12 w-full rounded-full shadow-glow">
              {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit bid for ${bid}/night
            </Button>
            {!roomId && <p className="mt-2 text-center text-xs text-warning-foreground">Pick a room type to continue.</p>}
            <p className="mt-3 text-center text-xs text-muted-foreground">No charge until the hotel accepts. Response within 48 hours.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
