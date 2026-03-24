import { ColleagueCard } from "@/components/colleague-card";
import type { LeaderboardRow } from "@/lib/types";

export function Leaderboard({ items }: { items: LeaderboardRow[] }) {
  if (!items.length) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-slate-400">
        Nessun dato disponibile.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <ColleagueCard key={item.colleague_id} item={item} />
      ))}
    </div>
  );
}