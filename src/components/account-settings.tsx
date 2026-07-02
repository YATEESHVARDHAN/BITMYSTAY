import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { EmptyState } from "@/components/empty-state";
import { User, SlidersHorizontal, Shield, CreditCard, Lock, Bell, LifeBuoy, Plus, Smartphone, KeyRound } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyProfile, updateMyProfile } from "@/lib/profile.functions";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const TABS = [
  { v: "personal", label: "Personal", icon: User },
  { v: "preferences", label: "Preferences", icon: SlidersHorizontal },
  { v: "security", label: "Security", icon: Lock },
  { v: "payment", label: "Payment", icon: CreditCard },
  { v: "privacy", label: "Privacy", icon: Shield },
  { v: "notifications", label: "Notifications", icon: Bell },
  { v: "support", label: "Support", icon: LifeBuoy },
];

export function AccountSettings() {
  const fetchMe = useServerFn(getMyProfile);
  const update = useServerFn(updateMyProfile);
  const qc = useQueryClient();
  const { data: me } = useQuery({ queryKey: ["me"], queryFn: () => fetchMe() });

  const [prefs, setPrefs] = useState({ language: "en", currency: "USD", timezone: "UTC", theme: "system" as "light"|"dark"|"system" });
  const [notif, setNotif] = useState({ email: true, push: true, sms: false, promo: true });
  useEffect(() => {
    if (me?.profile) {
      setPrefs({
        language: me.profile.language ?? "en", currency: me.profile.currency ?? "USD",
        timezone: me.profile.timezone ?? "UTC", theme: (me.profile.theme ?? "system") as "light"|"dark"|"system",
      });
      setNotif({ email: !!me.profile.notif_email, push: !!me.profile.notif_push, sms: !!me.profile.notif_sms, promo: !!me.profile.notif_promo });
    }
  }, [me]);

  const save = useMutation({
    mutationFn: (data: Record<string, unknown>) => update({ data }),
    onSuccess: () => { toast.success("Saved"); qc.invalidateQueries({ queryKey: ["me"] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Tabs defaultValue="personal" orientation="vertical" className="flex flex-col gap-6 lg:flex-row">
        <TabsList className="flex h-auto w-full flex-row flex-wrap gap-1 rounded-2xl bg-muted p-1.5 lg:w-60 lg:flex-col lg:items-stretch lg:justify-start">
          {TABS.map(t => (
            <TabsTrigger key={t.v} value={t.v} className="justify-start rounded-xl px-3 py-2 text-sm data-[state=active]:bg-background lg:w-full">
              <t.icon className="h-4 w-4" /> {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="flex-1 space-y-6">
          <TabsContent value="personal" className="space-y-4">
            <Card title="Personal information" subtitle="All details from signup, editable any time.">
              <p className="text-sm text-muted-foreground">Manage from the <a href="/app/profile" className="text-primary underline">Profile</a> page — first name, last name, phone, date of birth, gender, country, address, and avatar.</p>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-4">
            <Card title="Account preferences" subtitle="Language, currency, time zone, theme.">
              <div className="grid gap-4 sm:grid-cols-2">
                <Pair label="Language">
                  <Select value={prefs.language} onValueChange={v => setPrefs(p => ({ ...p, language: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{[["en","English"],["es","Spanish"],["fr","French"],["de","German"],["ja","Japanese"]].map(([v,l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
                  </Select>
                </Pair>
                <Pair label="Currency">
                  <Select value={prefs.currency} onValueChange={v => setPrefs(p => ({ ...p, currency: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{["USD","EUR","GBP","JPY","INR","MXN"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </Pair>
                <Pair label="Time zone">
                  <Select value={prefs.timezone} onValueChange={v => setPrefs(p => ({ ...p, timezone: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{["UTC","America/New_York","Europe/London","Europe/Paris","Asia/Tokyo","Asia/Kolkata"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </Pair>
                <Pair label="Theme">
                  <Select value={prefs.theme} onValueChange={v => setPrefs(p => ({ ...p, theme: v as "light"|"dark"|"system" }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{["light","dark","system"].map(c => <SelectItem key={c} value={c}>{c[0].toUpperCase()+c.slice(1)}</SelectItem>)}</SelectContent>
                  </Select>
                </Pair>
              </div>
              <Button onClick={() => save.mutate(prefs)} className="mt-5 rounded-full">Save preferences</Button>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card title="Password" subtitle="Choose a strong password and update it often.">
              <div className="grid gap-3 sm:grid-cols-2 max-w-lg">
                <Pair label="Current password"><Input type="password" /></Pair>
                <Pair label="New password"><Input type="password" /></Pair>
              </div>
              <Button variant="outline" className="mt-4 rounded-full">Update password</Button>
            </Card>
            <Card title="Two-factor authentication" subtitle="Add a code from your phone to every sign in.">
              <div className="flex items-center justify-between rounded-2xl border p-4">
                <div className="flex items-center gap-3"><Smartphone className="h-5 w-5 text-muted-foreground" /><div><div className="font-medium">Authenticator app</div><p className="text-xs text-muted-foreground">Not configured</p></div></div>
                <Button variant="outline" size="sm" className="rounded-full">Set up</Button>
              </div>
            </Card>
            <Card title="Active sessions" subtitle="Devices currently signed in.">
              <EmptyState icon={<KeyRound className="h-5 w-5" />} title="No other active sessions" description="Sign in from another device to see it here." />
            </Card>
          </TabsContent>

          <TabsContent value="payment" className="space-y-4">
            <Card title="Saved payment methods" subtitle="Cards, UPI, wallets, and bank accounts.">
              <EmptyState icon={<CreditCard className="h-5 w-5" />} title="No saved methods" description="Add a card or wallet to speed up bids that get accepted." action={<Button className="rounded-full"><Plus className="h-4 w-4" /> Add payment method</Button>} />
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-4">
            <Card title="Privacy" subtitle="What other people and partners can see.">
              <ToggleRow label="Show my name to hotels with my bids" desc="Hotels see your first name. Last name stays private." defaultChecked />
              <ToggleRow label="Allow personalized recommendations" desc="Lets us tailor your trending stays." defaultChecked />
              <ToggleRow label="Marketing emails" desc="Deals, new boutique hotels, and partner offers." />
            </Card>
            <Card title="Your data" subtitle="Download or delete your account.">
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="rounded-full">Download my data</Button>
                <Button variant="outline" className="rounded-full text-destructive hover:bg-destructive/10">Delete account</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card title="Notification preferences" subtitle="Pick how you want us to reach you.">
              <ToggleRow label="Email" checked={notif.email} onChange={v => setNotif(n => ({ ...n, email: v }))} />
              <ToggleRow label="Push notifications" checked={notif.push} onChange={v => setNotif(n => ({ ...n, push: v }))} />
              <ToggleRow label="SMS" checked={notif.sms} onChange={v => setNotif(n => ({ ...n, sms: v }))} />
              <ToggleRow label="Promotional offers" checked={notif.promo} onChange={v => setNotif(n => ({ ...n, promo: v }))} />
              <Button onClick={() => save.mutate({ notif_email: notif.email, notif_push: notif.push, notif_sms: notif.sms, notif_promo: notif.promo })} className="mt-4 rounded-full">Save</Button>
            </Card>
          </TabsContent>

          <TabsContent value="support" className="space-y-4">
            <Card title="Support" subtitle="We respond within 24 hours.">
              <div className="grid gap-3 sm:grid-cols-2">
                <Button variant="outline" className="h-auto justify-start gap-3 rounded-2xl p-4"><LifeBuoy className="h-5 w-5" /><span className="text-left"><span className="block font-medium">Contact support</span><span className="block text-xs text-muted-foreground">Talk to a person</span></span></Button>
                <Button variant="outline" className="h-auto justify-start gap-3 rounded-2xl p-4"><User className="h-5 w-5" /><span className="text-left"><span className="block font-medium">FAQs & help center</span><span className="block text-xs text-muted-foreground">Browse common questions</span></span></Button>
              </div>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-card p-7 shadow-soft">
      <h3 className="font-display text-xl text-ink">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
function Pair({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}
function ToggleRow({ label, desc, checked, defaultChecked, onChange }: { label: string; desc?: string; checked?: boolean; defaultChecked?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-4 last:border-0">
      <div><div className="font-medium text-ink">{label}</div>{desc && <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>}</div>
      <Switch checked={checked} defaultChecked={defaultChecked} onCheckedChange={onChange} />
    </div>
  );
}
