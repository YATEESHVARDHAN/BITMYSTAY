import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const search = z.object({ mode: z.enum(["signin", "signup"]).optional(), role: z.enum(["guest","partner"]).optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: search,
  head: () => ({ meta: [{ title: "Sign in — Bid My Stay" }] }),
  component: AuthPage,
});

function AuthPage() {
  const { mode, role } = Route.useSearch();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"signin" | "signup">(mode === "signup" ? "signup" : "signin");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [selectedRole, setSelectedRole] = useState<"guest" | "partner">(role ?? "guest");

  const dest = selectedRole === "partner" ? "/partner" : "/app";

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { first_name: firstName, last_name: lastName, role: selectedRole },
          },
        });
        if (error) throw error;
        toast.success("Welcome! Check your email to confirm.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back.");
      }
      navigate({ to: dest });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally { setLoading(false); }
  }

  async function handleGoogle() {
    setLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) { toast.error(result.error.message); setLoading(false); return; }
    if (result.redirected) return;
    navigate({ to: dest });
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-primary via-primary to-[oklch(0.58_0.2_22)] text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30" />
        <Logo className="relative text-primary-foreground [&_span:first-child]:bg-white/15 [&_span:last-child]:text-white [&_span:last-child_span]:text-white/80" />
        <div className="relative space-y-6">
          <h1 className="font-display text-5xl leading-[1.05]">Name your price. Stay where you've been dreaming.</h1>
          <p className="max-w-md text-lg text-white/85">Place a private bid on boutique hotels worldwide. Hotels accept, counter, or pass — you only pay if you both agree.</p>
          <div className="flex gap-6 pt-4">
            <Stat n="12k+" l="Boutique stays" />
            <Stat n="38%" l="Avg savings" />
            <Stat n="4.8★" l="Guest rating" />
          </div>
        </div>
        <p className="relative text-sm text-white/60">© Bid My Stay · A better way to book.</p>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-background">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <Tabs value={tab} onValueChange={(v) => setTab(v as "signin" | "signup")}>
            <TabsList className="grid w-full grid-cols-2 rounded-full h-11 p-1 bg-muted">
              <TabsTrigger value="signin" className="rounded-full">Sign in</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-full">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-6 space-y-4">
              <h2 className="font-display text-3xl text-ink">Welcome back</h2>
              <p className="text-sm text-muted-foreground">Sign in to manage your bids and bookings.</p>
            </TabsContent>
            <TabsContent value="signup" className="mt-6 space-y-4">
              <h2 className="font-display text-3xl text-ink">Create your account</h2>
              <div className="flex gap-2 rounded-full bg-muted p-1 text-sm">
                {(["guest","partner"] as const).map(r => (
                  <button key={r} type="button" onClick={() => setSelectedRole(r)}
                    className={`flex-1 rounded-full py-2 transition ${selectedRole===r ? "bg-background shadow text-ink" : "text-muted-foreground"}`}>
                    {r === "guest" ? "I'm traveling" : "I run a hotel"}
                  </button>
                ))}
              </div>
            </TabsContent>

            <form onSubmit={handleEmail} className="mt-2 space-y-4">
              {tab === "signup" && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label>First name</Label>
                    <Input value={firstName} onChange={e => setFirstName(e.target.value)} required maxLength={80} className="h-11 rounded-xl" /></div>
                  <div className="space-y-1.5"><Label>Last name</Label>
                    <Input value={lastName} onChange={e => setLastName(e.target.value)} required maxLength={80} className="h-11 rounded-xl" /></div>
                </div>
              )}
              <div className="space-y-1.5"><Label>Email</Label>
                <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="h-11 rounded-xl" /></div>
              <div className="space-y-1.5"><Label>Password</Label>
                <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} className="h-11 rounded-xl" /></div>
              <Button type="submit" disabled={loading} className="h-11 w-full rounded-full shadow-glow">
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {tab === "signup" ? "Create account" : "Sign in"}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
            </div>
            <Button onClick={handleGoogle} disabled={loading} variant="outline" className="h-11 w-full rounded-full">
              <GoogleIcon /> Continue with Google
            </Button>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              By continuing you agree to our <Link to="/" className="underline">Terms</Link> and <Link to="/" className="underline">Privacy</Link>.
            </p>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return <div><div className="font-display text-2xl">{n}</div><div className="text-xs text-white/70">{l}</div></div>;
}
function GoogleIcon() {
  return (<svg viewBox="0 0 24 24" className="h-4 w-4"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.4-1.6 4.1-5.5 4.1-3.3 0-6-2.7-6-6.2s2.7-6.2 6-6.2c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.7H12z"/></svg>);
}
