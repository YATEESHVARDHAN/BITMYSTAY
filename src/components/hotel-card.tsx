import { Link } from "@tanstack/react-router";
import { Star, MapPin } from "lucide-react";

export type HotelCardData = {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  city: string;
  country: string;
  base_price: number;
  rating: number | null;
  review_count: number | null;
  cover_image: string | null;
  amenities: string[] | null;
  hotel_type: string | null;
};

export function HotelCard({ hotel }: { hotel: HotelCardData }) {
  return (
    <Link
      to="/hotels/$slug"
      params={{ slug: hotel.slug }}
      className="group block overflow-hidden rounded-3xl bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hotel.cover_image ?? ""}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {hotel.hotel_type && (
          <span className="absolute left-4 top-4 rounded-full glass-strong px-3 py-1 text-xs font-medium text-ink">
            {hotel.hotel_type}
          </span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-glow">
          Bid from ${Math.round(Number(hotel.base_price) * 0.6)}
        </span>
      </div>
      <div className="space-y-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-ink line-clamp-1">{hotel.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm text-ink">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {Number(hotel.rating ?? 0).toFixed(1)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-1">{hotel.tagline}</p>
        <div className="flex items-center gap-1.5 text-xs text-ink-soft">
          <MapPin className="h-3.5 w-3.5" /> {hotel.city}, {hotel.country}
        </div>
        <div className="flex items-baseline gap-1 pt-1">
          <span className="text-xs text-muted-foreground line-through">${Math.round(Number(hotel.base_price))}</span>
          <span className="ml-auto text-xs text-muted-foreground">listed/night</span>
        </div>
      </div>
    </Link>
  );
}
