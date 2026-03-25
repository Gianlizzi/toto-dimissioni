import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/section-card";
import { createClient } from "@/lib/supabase/server";
import { getMyVoteHistory, getWallet } from "@/lib/rpc";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [wallet, history] = await Promise.all([getWallet(), getMyVoteHistory()]);

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        
        {/* Colonna Wallet */}
        <SectionCard title="Il tuo wallet" subtitle="Stato attuale dei voti disponibili.">
          {wallet ? (
            <div className="space-y-5 text-sm">
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Nome</span>
                <span className="text-lg font-bold text-[#8B237D]">{wallet.display_name}</span>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Voti disponibili</span>
                <span className="text-3xl font-black text-[#F37021]">{wallet.available_votes}</span>
                <span className="font-medium text-slate-400"> / {wallet.max_votes}</span>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Prossimo voto</span>
                <span className="font-medium text-slate-700">{new Date(wallet.next_vote_at).toLocaleString("it-IT")}</span>
              </div>
            </div>
          ) : (
            <p className="text-sm font-medium text-slate-500">Wallet non disponibile.</p>
          )}
        </SectionCard>

        {/* Colonna Storico */}
        <SectionCard
          title="Storico dei tuoi voti"
          subtitle="I voti restano nello storico e non vengono resettati."
        >
          {!history.length ? (
            <p className="text-sm font-medium text-slate-500">Non hai ancora votato.</p>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.vote_id}
                  className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition-all hover:border-[#8B237D]/30 hover:bg-[#8B237D]/5 hover:shadow-md"
                >
                  <p className="text-lg font-bold text-slate-800">
                    {item.colleague_name}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                    <span className={`rounded-full px-2.5 py-1 ${item.is_anonymous ? 'bg-slate-200 text-slate-600' : 'bg-[#F37021]/10 text-[#F37021]'}`}>
                        {item.is_anonymous ? "🕵️‍♂️ Voto Anonimo" : "👁️ Voto Pubblico"}
                    </span>
                    <span>{new Date(item.created_at).toLocaleString("it-IT")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}