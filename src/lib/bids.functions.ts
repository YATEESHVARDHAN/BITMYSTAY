import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const SubmitInput = z.object({
  hotel_id: z.string().uuid(),
  room_type_id: z.string().uuid().optional(),
  check_in: z.string(),
  check_out: z.string(),
  guests_count: z.number().int().min(1).max(20),
  bid_amount: z.number().positive().max(100000),
  message: z.string().max(500).optional(),
});

export const submitBid = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v: unknown) => SubmitInput.parse(v))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("bids")
      .insert({ ...data, guest_id: context.userId })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return row;
  });

export const listMyBids = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("bids")
      .select("*, hotels(name, city, country, cover_image, slug)")
      .eq("guest_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const listPartnerBids = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("bids")
      .select("*, hotels!inner(id, name, city, country, cover_image, partner_id, base_price), room_types(name, listed_price), profiles!bids_guest_id_fkey(first_name, last_name, avatar_url)")
      .eq("hotels.partner_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

const ActionInput = z.object({
  bid_id: z.string().uuid(),
  action: z.enum(["accept", "reject", "counter"]),
  counter_amount: z.number().positive().optional(),
  counter_message: z.string().max(500).optional(),
  rejection_reason: z.string().max(500).optional(),
});

export const partnerBidAction = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v: unknown) => ActionInput.parse(v))
  .handler(async ({ data, context }) => {
    const patch: Record<string, unknown> = {};
    if (data.action === "accept") patch.status = "accepted";
    if (data.action === "reject") { patch.status = "rejected"; patch.rejection_reason = data.rejection_reason ?? null; }
    if (data.action === "counter") {
      if (!data.counter_amount) throw new Error("Counter amount required");
      patch.status = "counter";
      patch.counter_amount = data.counter_amount;
      patch.counter_message = data.counter_message ?? null;
    }
    const { data: row, error } = await context.supabase
      .from("bids").update(patch as never).eq("id", data.bid_id).select().single();
    if (error) throw new Error(error.message);
    return row;
  });
