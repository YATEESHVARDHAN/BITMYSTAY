import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { z } from "zod";

function publicClient() {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
  );
}

const ListInput = z.object({
  q: z.string().optional(),
  city: z.string().optional(),
  amenities: z.array(z.string()).optional(),
  roomType: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
}).optional();

export const listHotels = createServerFn({ method: "GET" })
  .inputValidator((v: unknown) => ListInput.parse(v))
  .handler(async ({ data }) => {
    const sb = publicClient();
    let q = sb.from("hotels").select("id, name, slug, tagline, city, country, base_price, rating, review_count, cover_image, amenities, hotel_type");
    if (data?.q) q = q.or(`name.ilike.%${data.q}%,city.ilike.%${data.q}%,country.ilike.%${data.q}%`);
    if (data?.city) q = q.ilike("city", `%${data.city}%`);
    if (data?.amenities?.length) q = q.contains("amenities", data.amenities);
    if (data?.minPrice != null) q = q.gte("base_price", data.minPrice);
    if (data?.maxPrice != null) q = q.lte("base_price", data.maxPrice);
    const { data: rows, error } = await q.order("rating", { ascending: false });
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const getHotel = createServerFn({ method: "GET" })
  .inputValidator((v: unknown) => z.object({ slug: z.string() }).parse(v))
  .handler(async ({ data }) => {
    const sb = publicClient();
    const { data: hotel, error } = await sb.from("hotels").select("*").eq("slug", data.slug).maybeSingle();
    if (error) throw new Error(error.message);
    if (!hotel) return null;
    const { data: rooms } = await sb.from("room_types").select("*").eq("hotel_id", hotel.id).order("listed_price");
    return { hotel, rooms: rooms ?? [] };
  });
