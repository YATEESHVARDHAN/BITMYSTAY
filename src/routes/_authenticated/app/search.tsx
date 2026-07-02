import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listHotels } from "@/lib/hotels.functions";
import { HotelCard } from "@/components/hotel-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_authenticated/app/search")({
  component: SearchPage,
});

const AMENITIES = ["AC", "Pool", "Breakfast", "Spa", "Pet-friendly", "WiFi", "Bar", "Beach"];

function SearchPage() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const fetchHotels = useServerFn(listHotels);
  const { data: hotels = [], isLoading } = useQuery({
    queryKey: ["hotels", q, selected],
    queryFn: () => fetchHotels({ data: { q: q || undefined, amenities: selected.length ? selected : undefined } }),
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="rounded-3xl glass-strong p-3 shadow-soft">
        <div className="flex items-center gap-3 px-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by city, country, or hotel name" className="h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0" />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {AMENITIES.map(a => (
          <button key={a} onClick={() => setSelected(s => s.includes(a) ? s.filter(x => x !== a) : [...s, a])}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${selected.includes(a) ? "bg-primary text-primary-foreground shadow-glow" : "bg-surface text-ink-soft shadow-soft hover:bg-secondary"}`}>{a}</button>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{hotels.length} hotels match your search.</p>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading ? Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-3xl bg-muted" />)
          : hotels.map(h => <HotelCard key={h.id} hotel={h} />)}
      </div>
    </div>
  );
}
