import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";
export const Route = createFileRoute("/_authenticated/app/messages")({ component: () => <ComingSoon title="Messages" description="Direct messaging with hotels you've bid with. Available with your first accepted bid." /> });
