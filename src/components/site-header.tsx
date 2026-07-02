import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function SiteHeader() {
  const { data: session } = useQuery({
    queryKey: ["session"],
    queryFn: async () => (await supabase.auth.getSession()).data.session,
  });
  return (
    <header className="sticky top-0 z-40 glass-strong">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
          <Link to="/" className="hover:text-ink">Browse</Link>
          <a href="#how" className="hover:text-ink">How it works</a>
          <Link to="/partner-signup" className="hover:text-ink">For hotels</Link>
        </nav>
        <div className="flex items-center gap-2">
          {session ? (
            <Button asChild className="rounded-full"><Link to="/app">Open app</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost" className="rounded-full hidden sm:inline-flex"><Link to="/auth">Sign in</Link></Button>
              <Button asChild className="rounded-full shadow-glow"><Link to="/auth" search={{ mode: "signup" }}>Get started</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
