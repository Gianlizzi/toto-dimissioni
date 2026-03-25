import { WalletRow } from "@/lib/types";

export function AvailableVotesWidget({ wallet }: { wallet: WalletRow | null }) {
  if (!wallet) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/50 p-5">
        <p className="text-sm font-medium text-slate-500">
          Accedi per vedere i tuoi voti disponibili.
        </p>
      </div>
    );
  }

  const progress = (wallet.available_votes / wallet.max_votes) * 100;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-[#8B237D]">Voti disponibili</p>
          <p className="mt-1 text-4xl font-black text-slate-800">{wallet.available_votes}</p>
        </div>
        <div className="text-right text-sm font-medium text-slate-500">
          <p>Massimo {wallet.max_votes}</p>
          <p>Prossimo refill: {new Date(wallet.next_vote_at).toLocaleString("it-IT")}</p>
        </div>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#F37021] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}