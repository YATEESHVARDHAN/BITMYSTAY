import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getHotel } from "@/lib/hotels.functions";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Star, MapPin, ArrowLeft, Wifi, Snowflake, Coffee, Waves, PawPrint, Dumbbell, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/hotels/$slug")({
  loader: ({ params }) => getHotel({ data: { slug: params.slug } }),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.hotel ? `${loaderData.hotel.name} — Bid My Stay` : "Hotel" },
      { name: "description", content: loaderData?.hotel?.tagline ?? "" },
      { property: "og:title", content: loaderData?.hotel?.name ?? "" },
      { property: "og:image", content: loaderData?.hotel?.cover_image ?? "" },
    ],
  }),
  component: HotelPage,
});

const ICONS: Record<string, React.ReactNode> = {
  AC: <Snowflake className="h-4 w-4" />, WiFi: <Wifi className="h-4 w-4" />,
  Breakfast: <Coffee className="h-4 w-4" />, Pool: <Waves className="h-4 w-4" />,
  "Pet-friendly": <PawPrint className="h-4 w-4" />, Gym: <Dumbbell className="h-4 w-4" />,
};

function HotelPage() {
  const { slug } = Route.useParams();
  const fetchHotel = useServerFn(getHotel);
  const { data } = useQuery({ queryKey: ["hotel", slug], queryFn: () => fetchHotel({ data: { slug } }), initialData: Route.useLoaderData() });
  const navigate = useNavigate();
  const [hasSession, setHasSession] = useState(false);
  useEffect(() => { supabase.auth.getSession().then(({ data }) => setHasSession(!!data.session)); }, []);

  if (!data?.hotel) return <div className="p-12 text-center">Hotel not found.</div>;
  const { hotel, rooms } = data;

  function handleBid() {
    if (!hasSession) { navigate({ to: "/auth", search: { mode: "signup", role: "guest" } }); return; }
    navigate({ to: "/app/bid/$hotelId", params: { hotelId: hotel.id } });
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to results</Link>

        {/* Gallery */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4 md:grid-rows-2 md:h-[480px]">
          <div className="md:col-span-2 md:row-span-2 overflow-hidden rounded-3xl">
            <img src={hotel.cover_image ?? ""} alt={hotel.name} className="h-full w-full object-cover" />
          </div>
          {(hotel.gallery ?? []).slice(0, 4).map((g: string, i: number) => (
            <div key={i} className="overflow-hidden rounded-2xl hidden md:block">
              <img src={g} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-ink-soft">
                  <span className="rounded-full bg-secondary px-2.5 py-1 font-medium">{hotel.hotel_type}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{hotel.city}, {hotel.country}</span>
                </div>
                <h1 className="mt-3 font-display text-5xl text-ink">{hotel.name}</h1>
                <p className="mt-2 text-lg text-ink-soft">{hotel.tagline}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-warning text-warning" /><span className="font-semibold">{Number(hotel.rating).toFixed(1)}</span></div>
                <p className="text-xs text-muted-foreground">{hotel.review_count} reviews</p>
              </div>
            </div>

            <div className="mt-8 prose prose-sm max-w-none text-ink-soft">{hotel.description}</div>

            <h3 className="mt-10 font-display text-2xl text-ink">What's included</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {(hotel.amenities ?? []).map((a: string) => (
                <div key={a} className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent-foreground">{ICONS[a] ?? <Sparkles className="h-4 w-4" />}</span>
                  <span className="text-sm font-medium">{a}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-10 font-display text-2xl text-ink">Rooms</h3>
            <div className="mt-4 space-y-3">
              {rooms.map((r: { id: string; name: string; description: string | null; capacity: number; listed_price: number }) => (
                <div key={r.id} className="flex items-center justify-between rounded-2xl bg-card p-5 shadow-soft">
                  <div>
                    <h4 className="font-semibold text-ink">{r.name}</h4>
                    <p className="text-sm text-muted-foreground">{r.description} · Sleeps {r.capacity}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Listed</div>
                    <div className="font-display text-xl text-ink">${Math.round(Number(r.listed_price))}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bid card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-card p-7 shadow-card">
              <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold">Bid your price</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl text-ink">${Math.round(Number(hotel.base_price) * 0.6)}</span>
                <span className="text-sm text-muted-foreground">suggested floor / night</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Listed at ${Math.round(Number(hotel.base_price))} / night. You decide what to offer.</p>
              <Button onClick={handleBid} size="lg" className="mt-6 h-12 w-full rounded-full shadow-glow">
                Bid My Stay
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">No charge until the hotel accepts.</p>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
                {[
                  ["48h", "Avg response"],
                  ["67%", "Acceptance"],
                  ["Free", "Cancellation"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-xl bg-secondary py-3">
                    <div className="font-display text-base text-ink">{n}</div>
                    <div className="text-[10px] text-muted-foreground">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
