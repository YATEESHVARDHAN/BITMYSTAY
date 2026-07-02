import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow transition-transform group-hover:scale-105">
        <Sparkles className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-ink">
        bid<span className="text-primary">my</span>stay
      </span>
    </Link>
  );
}
