import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyProfile, upsertPartner } from "@/lib/profile.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Building2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/partner/profile")({
  component: PartnerProfile,
});

function PartnerProfile() {
  const fetchMe = useServerFn(getMyProfile);
  const save = useServerFn(upsertPartner);
  const qc = useQueryClient();
  const { data: me } = useQuery({ queryKey: ["me"], queryFn: () => fetchMe() });

  const [form, setForm] = useState({
    business_name: "", hotel_type: "Boutique", description: "", contact_email: "",
    contact_phone: "", address: "", city: "", country: "", gst_number: "",
  });
  useEffect(() => {
    if (me?.partner) setForm({
      business_name: me.partner.business_name ?? "", hotel_type: me.partner.hotel_type ?? "Boutique",
      description: me.partner.description ?? "", contact_email: me.partner.contact_email ?? "",
      contact_phone: me.partner.contact_phone ?? "", address: me.partner.address ?? "",
      city: me.partner.city ?? "", country: me.partner.country ?? "", gst_number: me.partner.gst_number ?? "",
    });
  }, [me]);

  const mutation = useMutation({
    mutationFn: () => save({ data: form }),
    onSuccess: () => { toast.success("Hotel profile saved"); qc.invalidateQueries({ queryKey: ["me"] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-10">
      <section className="rounded-3xl bg-card p-8 shadow-soft">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><Building2 className="h-5 w-5" /></span>
          <div>
            <h2 className="font-display text-2xl text-ink">Hotel information</h2>
            <p className="text-sm text-muted-foreground">Shown to guests on your listing.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <F label="Hotel name" full><Input value={form.business_name} onChange={e => setForm(f => ({ ...f, business_name: e.target.value }))} /></F>
          <F label="Hotel type"><Input value={form.hotel_type} onChange={e => setForm(f => ({ ...f, hotel_type: e.target.value }))} placeholder="Boutique, Resort, Lodge…" /></F>
          <F label="Contact phone"><Input value={form.contact_phone} onChange={e => setForm(f => ({ ...f, contact_phone: e.target.value }))} /></F>
          <F label="Contact email"><Input type="email" value={form.contact_email} onChange={e => setForm(f => ({ ...f, contact_email: e.target.value }))} /></F>
          <F label="GST / tax #"><Input value={form.gst_number} onChange={e => setForm(f => ({ ...f, gst_number: e.target.value }))} /></F>
          <F label="City"><Input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} /></F>
          <F label="Country"><Input value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} /></F>
          <F label="Address" full><Input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></F>
          <F label="Description" full><Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4} /></F>
        </div>
        <div className="mt-8 flex justify-end">
          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending} className="h-11 rounded-full px-7 shadow-glow">
            {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Save hotel profile
          </Button>
        </div>
      </section>

      <section className="rounded-3xl bg-card p-8 shadow-soft">
        <h2 className="font-display text-xl text-ink">Business information</h2>
        <p className="text-sm text-muted-foreground">Bank account, payment methods, and tax details. Coming soon.</p>
      </section>
      <section className="rounded-3xl bg-card p-8 shadow-soft">
        <h2 className="font-display text-xl text-ink">Staff management</h2>
        <p className="text-sm text-muted-foreground">Invite team members with roles and permissions. Coming soon.</p>
      </section>
    </div>
  );
}
function F({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return <div className={`space-y-1.5 ${full ? "sm:col-span-2" : ""}`}><Label>{label}</Label>{children}</div>;
}
