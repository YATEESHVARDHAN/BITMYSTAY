import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { listHotels } from "@/lib/hotels.functions";
import { SiteHeader } from "@/components/site-header";
import { HotelCard } from "@/components/hotel-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Users, SlidersHorizontal, Sparkles, ShieldCheck, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bid My Stay — Name your price for boutique hotels" },
      { name: "description", content: "Bid on boutique and luxury hotels worldwide. Hotels accept, counter, or pass — you only pay if you both agree." },
      { property: "og:title", content: "Bid My Stay" },
      { property: "og:description", content: "Name your price for boutique stays around the world." },
      { property: "og:image", content: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200" },
    ],
  }),
  component: Landing,
});

const AMENITIES = ["AC", "Pool", "Breakfast", "Spa", "Pet-friendly", "WiFi", "Bar", "Beach"];
const ROOM_TYPES = ["Single", "Double", "Suite"];

function Landing() {
  const [q, setQ] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [room, setRoom] = useState<string | null>(null);

  const fetchHotels = useServerFn(listHotels);
  const { data: hotels = [], isLoading } = useQuery({
    queryKey: ["hotels", q, selectedAmenities],
    queryFn: () => fetchHotels({ data: { q: q || undefined, amenities: selectedAmenities.length ? selectedAmenities : undefined } }),
  });

  function toggleAmenity(a: string) {
    setSelectedAmenities(s => s.includes(a) ? s.filter(x => x !== a) : [...s, a]);
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute inset-x-0 top-0 h-[640px] bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-ink-soft">
              <Sparkles className="h-3 w-3 text-primary" /> Booking, reimagined as a conversation
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Stop paying<br/>the listed rate.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
              Bid My Stay lets you privately offer your price on boutique hotels worldwide. Hotels accept, counter, or pass — you only pay if you both agree.
            </p>
          </div>

          {/* SEARCH BAR */}
          <div className="relative mx-auto mt-12 max-w-5xl">
            <div className="glass-strong rounded-full p-2 shadow-card">
              <div className="grid grid-cols-1 gap-1 md:grid-cols-[1.4fr_1fr_0.9fr_auto] md:items-center md:divide-x md:divide-border/60">
                <Field icon={<Search className="h-4 w-4" />} label="Where">
                  <Input value={q} onChange={e => setQ(e.target.value)} placeholder="City, region, or hotel" className="h-7 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
                </Field>
                <Field icon={<Calendar className="h-4 w-4" />} label="When">
                  <Input type="text" defaultValue="Jul 12 — Jul 15" className="h-7 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
                </Field>
                <Field icon={<Users className="h-4 w-4" />} label="Guests">
                  <Input type="text" defaultValue="2 guests, 1 room" className="h-7 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
                </Field>
                <div className="p-2 md:p-1">
                  <Button size="lg" className="h-12 w-full rounded-full px-7 shadow-glow md:w-auto"><Search className="h-4 w-4" /> Search</Button>
                </div>
              </div>
            </div>

            {/* FILTER CHIPS */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft shadow-soft">
                <SlidersHorizontal className="h-3 w-3" /> Filters
              </span>
              {ROOM_TYPES.map(r => (
                <button key={r} onClick={() => setRoom(room === r ? null : r)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${room === r ? "bg-ink text-background" : "bg-surface text-ink-soft shadow-soft hover:bg-secondary"}`}>{r}</button>
              ))}
              <span className="mx-1 h-4 w-px bg-border" />
              {AMENITIES.map(a => (
                <button key={a} onClick={() => toggleAmenity(a)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${selectedAmenities.includes(a) ? "bg-primary text-primary-foreground shadow-glow" : "bg-surface text-ink-soft shadow-soft hover:bg-secondary"}`}>{a}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl text-ink">Trending stays this week</h2>
            <p className="mt-1 text-sm text-muted-foreground">{hotels.length} curated boutique hotels, all biddable.</p>
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-3xl bg-muted" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {hotels.map(h => <HotelCard key={h.id} hotel={h} />)}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t bg-surface-elevated py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Three steps to your best price.</h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { n: "01", t: "Pick where you want to be", d: "Browse curated boutique stays, filter by amenities, dates, and room type." },
              { n: "02", t: "Name your price", d: "Tell the hotel what you'd happily pay. Add a short note if you'd like." },
              { n: "03", t: "They accept, counter, or pass", d: "You'll know within 48 hours. Only pay if you both agree." },
            ].map(s => (
              <div key={s.n} className="rounded-3xl bg-card p-8 shadow-soft">
                <div className="font-display text-5xl text-primary/30">{s.n}</div>
                <h3 className="mt-4 font-display text-xl text-ink">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <Feature icon={<ShieldCheck />} t="No charge unless accepted" d="Your card is only debited if the hotel says yes."/>
            <Feature icon={<MessageSquare />} t="Talk to the hotel" d="Send a note with your bid — explain why you're traveling."/>
            <Feature icon={<Sparkles />} t="Curated, not crowded" d="Every hotel is reviewed for quality and design."/>
          </div>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-12 text-background lg:p-16">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary blur-3xl opacity-40" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">For hotels</p>
              <h2 className="mt-3 font-display text-4xl text-background lg:text-5xl">Turn empty rooms into accepted bids.</h2>
              <p className="mt-4 max-w-md text-background/70">Set your floor price privately. Accept what works, counter what's close, pass on what isn't. No public discounting.</p>
              <div className="mt-8 flex gap-3">
                <Button asChild size="lg" className="rounded-full shadow-glow"><Link to="/auth" search={{ mode: "signup", role: "partner" }}>List your hotel</Link></Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-background/30 bg-transparent text-background hover:bg-background/10"><a href="#how">Learn more</a></Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "+24%", l: "Average ADR uplift on bids" },
                { n: "48h", l: "Time to decision" },
                { n: "0%", l: "Listing fees" },
                { n: "12k+", l: "Active travelers" },
              ].map(s => (
                <div key={s.l} className="rounded-2xl bg-background/5 p-6 backdrop-blur">
                  <div className="font-display text-3xl text-background">{s.n}</div>
                  <div className="mt-1 text-xs text-background/70">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted-foreground flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bid My Stay. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-ink">Terms</Link>
            <Link to="/" className="hover:text-ink">Privacy</Link>
            <Link to="/" className="hover:text-ink">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-3 px-5 py-3 cursor-text">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-ink-soft">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft">{label}</span>
        {children}
      </span>
    </label>
  );
}
function Feature({ icon, t, d }: { icon: React.ReactNode; t: string; d: string }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-foreground">{icon}</span>
      <div><h4 className="font-semibold text-ink">{t}</h4><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
    </div>
  );
}
