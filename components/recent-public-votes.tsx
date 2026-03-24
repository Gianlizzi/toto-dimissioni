import { formatRelativeDate } from "@/lib/utils";
import type { PublicVoteRow } from "@/lib/types";

export function RecentPublicVotes({ items }: { items: PublicVoteRow[] }) {
  if (!items.length) {
    return <p className="text-sm text-slate-400">Nessun voto pubblico recente.</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.vote_id}
          className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
        >
          <p className="text-sm text-white">
            <span className="font-semibold">{item.voter_name}</span> ha votato{" "}
            <span className="font-semibold">{item.colleague_name}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {formatRelativeDate(item.created_at)}
          </p>
        </div>
      ))}
    </div>
  );
}