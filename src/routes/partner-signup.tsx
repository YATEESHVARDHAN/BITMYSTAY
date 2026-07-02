import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { TrendingUp, ShieldCheck, Sparkles, Check } from "lucide-react";

export const Route = createFileRoute("/partner-signup")({
  head: () => ({ meta: [
    { title: "List your hotel on Bid My Stay" },
    { name: "description", content: "Turn empty rooms into accepted bids. No public discounting." },
  ]}),
  component: PartnerLanding,
});

function PartnerLanding() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-medium text-accent-foreground">
              <Sparkles className="h-3 w-3" /> For hotels & partners
            </span>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] text-ink lg:text-6xl">
              Stop discounting<br/>in public.
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink-soft">
              Bid My Stay sends you private offers from real travelers. Accept what works, counter what's close, pass on what isn't.
            </p>
            <div className="mt-8 flex gap-3">
              <Button asChild size="lg" className="rounded-full shadow-glow">
                <Link to="/auth" search={{ mode: "signup", role: "partner" }}>List your hotel</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to="/auth">Sign in</Link>
              </Button>
            </div>
            <ul className="mt-10 grid gap-3 text-sm text-ink-soft">
              {["0% listing fees, ever.","48h decision window.","Set a private floor price — never shown to guests.","Accept, counter, or reject in two taps."].map(t => (
                <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            {[
              { icon: <TrendingUp />, t: "+24% average ADR uplift", d: "Partners earn more per accepted bid than from OTA listed rates." },
              { icon: <ShieldCheck />, t: "Your brand stays premium", d: "No coupon codes. No flash sales. Bids are private and invisible to the open web." },
              { icon: <Sparkles />, t: "Designed for the way you work", d: "CRM-style inbox, counter offers, and revenue analytics — built for revenue managers." },
            ].map(c => (
              <div key={c.t} className="rounded-3xl bg-card p-6 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">{c.icon}</span>
                <h3 className="mt-4 font-display text-xl text-ink">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
