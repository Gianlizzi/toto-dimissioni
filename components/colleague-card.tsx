import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { CastVoteButton } from "@/components/cast-vote-button";
import { formatOdds, formatPercent } from "@/lib/utils";
import type { LeaderboardRow } from "@/lib/types";

function TrendIcon({ direction }: { direction: LeaderboardRow["trend_direction"] }) {
  if (direction === "up") return <ArrowUpRight className="h-4 w-4" />;
  if (direction === "down") return <ArrowDownRight className="h-4 w-4" />;
  return <ArrowRight className="h-4 w-4" />;
}

export function ColleagueCard({ item }: { item: LeaderboardRow }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Rank #{item.rank_position}
          </p>
          <h3 className="mt-2 text-xl font-semibold">{item.colleague_name}</h3>
          <p className="mt-1 text-sm text-slate-400">{item.department ?? "Team non specificato"}</p>
        </div>

        <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-right">
          <p className="text-xs text-amber-200/80">Quota</p>
          <p className="text-2xl font-bold text-amber-300">{formatOdds(item.odds)}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-2xl bg-black/20 p-3">
          <p className="text-slate-400">Totali</p>
          <p className="mt-1 text-lg font-semibold">{item.total_votes}</p>
        </div>
        <div className="rounded-2xl bg-black/20 p-3">
          <p className="text-slate-400">Ultimi 7g</p>
          <p className="mt-1 text-lg font-semibold">{item.votes_last_7d}</p>
        </div>
        <div className="rounded-2xl bg-black/20 p-3">
          <p className="text-slate-400">Probabilità</p>
          <p className="mt-1 text-lg font-semibold">
            {formatPercent(item.implied_probability)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
        <TrendIcon direction={item.trend_direction} />
        <span>Trend 7 giorni: {item.trend_delta}</span>
      </div>

      <CastVoteButton colleagueId={item.colleague_id} />
    </article>
  );
}