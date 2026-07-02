import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

export const getMyProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: profile } = await context.supabase
      .from("profiles").select("*").eq("id", context.userId).maybeSingle();
    const { data: roles } = await context.supabase
      .from("user_roles").select("role").eq("user_id", context.userId);
    const { data: partner } = await context.supabase
      .from("partners").select("*").eq("id", context.userId).maybeSingle();
    return {
      profile,
      partner,
      roles: (roles ?? []).map(r => r.role) as string[],
      isPartner: (roles ?? []).some(r => r.role === "partner"),
    };
  });

const UpdateProfileInput = z.object({
  first_name: z.string().max(80).optional(),
  last_name: z.string().max(80).optional(),
  phone: z.string().max(30).optional(),
  avatar_url: z.string().url().optional().or(z.literal("")),
  date_of_birth: z.string().optional(),
  gender: z.string().max(20).optional(),
  country: z.string().max(80).optional(),
  address: z.string().max(200).optional(),
  language: z.string().max(10).optional(),
  currency: z.string().max(10).optional(),
  timezone: z.string().max(60).optional(),
  theme: z.enum(["light", "dark", "system"]).optional(),
  notif_email: z.boolean().optional(),
  notif_push: z.boolean().optional(),
  notif_sms: z.boolean().optional(),
  notif_promo: z.boolean().optional(),
}).partial();

export const updateMyProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v: unknown) => UpdateProfileInput.parse(v))
  .handler(async ({ data, context }) => {
    const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined && v !== ""));
    const { error } = await context.supabase.from("profiles").update(clean as never).eq("id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const PartnerInput = z.object({
  business_name: z.string().min(2).max(120),
  hotel_type: z.string().max(50).optional(),
  description: z.string().max(2000).optional(),
  contact_email: z.string().email().optional().or(z.literal("")),
  contact_phone: z.string().max(30).optional(),
  address: z.string().max(200).optional(),
  city: z.string().max(80).optional(),
  country: z.string().max(80).optional(),
  gst_number: z.string().max(40).optional(),
});

export const upsertPartner = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v: unknown) => PartnerInput.parse(v))
  .handler(async ({ data, context }) => {
    const { error: pErr } = await context.supabase
      .from("partners").upsert({ id: context.userId, ...data });
    if (pErr) throw new Error(pErr.message);
    // ensure partner role
    await context.supabase.from("user_roles").upsert({ user_id: context.userId, role: "partner" });
    return { ok: true };
  });
