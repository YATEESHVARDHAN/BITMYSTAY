import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyProfile, updateMyProfile } from "@/lib/profile.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/app/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const fetchMe = useServerFn(getMyProfile);
  const update = useServerFn(updateMyProfile);
  const qc = useQueryClient();
  const { data: me } = useQuery({ queryKey: ["me"], queryFn: () => fetchMe() });

  type FormState = { first_name: string; last_name: string; phone: string; avatar_url: string; date_of_birth: string; gender: string; country: string; address: string };
  const [form, setForm] = useState<FormState>({ first_name: "", last_name: "", phone: "", avatar_url: "", date_of_birth: "", gender: "", country: "", address: "" });
  useEffect(() => {
    if (me?.profile) setForm({
      first_name: me.profile.first_name ?? "", last_name: me.profile.last_name ?? "", phone: me.profile.phone ?? "",
      avatar_url: me.profile.avatar_url ?? "", date_of_birth: me.profile.date_of_birth ?? "",
      gender: me.profile.gender ?? "", country: me.profile.country ?? "", address: me.profile.address ?? "",
    });
  }, [me]);

  const mutation = useMutation({
    mutationFn: () => update({ data: form }),
    onSuccess: () => { toast.success("Profile updated"); qc.invalidateQueries({ queryKey: ["me"] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  const initials = ((form.first_name?.[0] ?? "") + (form.last_name?.[0] ?? "")).toUpperCase() || "U";

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="rounded-3xl bg-card p-8 shadow-soft">
        <div className="flex items-center gap-5">
          <div className="relative">
            <Avatar className="h-20 w-20"><AvatarImage src={form.avatar_url || undefined} /><AvatarFallback className="bg-primary/15 text-primary font-display text-2xl">{initials}</AvatarFallback></Avatar>
            <button className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"><Camera className="h-4 w-4" /></button>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">{form.first_name} {form.last_name}</h2>
            <p className="text-sm text-muted-foreground">{me?.profile?.email}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Field label="First name"><Input value={form.first_name} onChange={e => setForm(f => ({ ...f, first_name: e.target.value }))} /></Field>
          <Field label="Last name"><Input value={form.last_name} onChange={e => setForm(f => ({ ...f, last_name: e.target.value }))} /></Field>
          <Field label="Mobile"><Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></Field>
          <Field label="Date of birth"><Input type="date" value={form.date_of_birth} onChange={e => setForm(f => ({ ...f, date_of_birth: e.target.value }))} /></Field>
          <Field label="Gender"><Input value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))} /></Field>
          <Field label="Country"><Input value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} /></Field>
          <Field label="Profile picture URL" full><Input value={form.avatar_url} onChange={e => setForm(f => ({ ...f, avatar_url: e.target.value }))} placeholder="https://…" /></Field>
          <Field label="Address" full><Textarea rows={2} value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></Field>
        </div>

        <div className="mt-8 flex justify-end">
          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending} className="h-11 rounded-full px-7 shadow-glow">
            {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return <div className={`space-y-1.5 ${full ? "sm:col-span-2" : ""}`}><Label>{label}</Label>{children}</div>;
}
