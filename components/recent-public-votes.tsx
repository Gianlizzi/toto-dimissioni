import { formatRelativeDate } from "@/lib/utils";
import type { PublicVoteRow } from "@/lib/types";

export function RecentPublicVotes({ items }: { items: PublicVoteRow[] }) {
  if (!items.length) {
    return <p className="text-sm font-medium text-slate-500">Nessun voto pubblico recente.</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.vote_id}
          className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 shadow-sm transition-hover hover:border-[#8B237D]/20 hover:bg-[#8B237D]/5"
        >
          <p className="text-sm text-slate-700">
            <span className="font-bold text-[#F37021]">{item.voter_name}</span> ha votato per{" "}
            <span className="font-bold text-[#8B237D]">{item.colleague_name}</span>
          </p>
          <p className="mt-1 text-xs font-medium text-slate-400">
            {formatRelativeDate(item.created_at)}
          </p>
        </div>
      ))}
    </div>
  );
}