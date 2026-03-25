import { AppShell } from "@/components/app-shell";
import { AvailableVotesWidget } from "@/components/available-votes-widget";
import { Leaderboard } from "@/components/leaderboard";
import { RecentPublicVotes } from "@/components/recent-public-votes";
import { SectionCard } from "@/components/section-card";
import { getLeaderboard, getRecentPublicVotes, getWallet } from "@/lib/rpc";

export default async function HomePage() {
  const [leaderboard, wallet, recentVotes] = await Promise.all([
    getLeaderboard(),
    getWallet(),
    getRecentPublicVotes(8),
  ]);

  return (
    <AppShell>
      <section className="mb-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F37021]">
            Mercato live
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-[#8B237D]">
            Toto-Dimissioni
          </h1>
          <p className="mt-3 max-w-2xl text-base font-medium text-slate-600">
            Vota il collega più probabile, guarda le quote muoversi e segui il trend
            degli ultimi 7 giorni.
          </p>
        </div>

        <AvailableVotesWidget wallet={wallet} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <SectionCard
          title="Leaderboard"
          subtitle="Classifica live con quote, probabilità implicita e momentum settimanale."
        >
          <Leaderboard items={leaderboard} />
        </SectionCard>

        <SectionCard
          title="Ultimi voti pubblici"
          subtitle="Qui compaiono solo i voti lasciati come pubblici."
        >
          <RecentPublicVotes items={recentVotes} />
        </SectionCard>
      </section>
    </AppShell>
  );
}