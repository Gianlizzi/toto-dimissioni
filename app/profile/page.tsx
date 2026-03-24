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
        <SectionCard title="Il tuo wallet" subtitle="Stato attuale dei voti disponibili.">
          {wallet ? (
            <div className="space-y-3 text-sm text-slate-300">
              <p>
                <span className="text-slate-400">Nome:</span> {wallet.display_name}
              </p>
              <p>
                <span className="text-slate-400">Voti disponibili:</span>{" "}
                {wallet.available_votes}/{wallet.max_votes}
              </p>
              <p>
                <span className="text-slate-400">Prossimo voto:</span>{" "}
                {new Date(wallet.next_vote_at).toLocaleString("it-IT")}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">Wallet non disponibile.</p>
          )}
        </SectionCard>

        <SectionCard
          title="Storico dei tuoi voti"
          subtitle="I voti restano nello storico e non vengono resettati."
        >
          {!history.length ? (
            <p className="text-sm text-slate-400">Non hai ancora votato.</p>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.vote_id}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                >
                  <p className="font-medium text-white">{item.colleague_name}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.is_anonymous ? "Anonimo" : "Pubblico"} •{" "}
                    {new Date(item.created_at).toLocaleString("it-IT")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </AppShell>
  );
}