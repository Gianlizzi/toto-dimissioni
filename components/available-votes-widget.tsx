import { WalletRow } from "@/lib/types";

export function AvailableVotesWidget({ wallet }: { wallet: WalletRow | null }) {
  if (!wallet) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-5">
        <p className="text-sm text-slate-400">
          Accedi per vedere i tuoi voti disponibili.
        </p>
      </div>
    );
  }

  const progress = (wallet.available_votes / wallet.max_votes) * 100;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Voti disponibili</p>
          <p className="mt-1 text-3xl font-bold">{wallet.available_votes}</p>
        </div>
        <div className="text-right text-sm text-slate-400">
          <p>Massimo {wallet.max_votes}</p>
          <p>Prossimo refill: {new Date(wallet.next_vote_at).toLocaleString("it-IT")}</p>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-amber-400"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}