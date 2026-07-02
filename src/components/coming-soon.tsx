import { Sparkles } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

export function ComingSoon({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <EmptyState
        icon={<Sparkles className="h-6 w-6" />}
        title={title}
        description={description ?? "We're polishing this module right now. It will land in the next release."}
        action={<Button variant="outline" className="rounded-full">Notify me when ready</Button>}
      />
    </div>
  );
}
