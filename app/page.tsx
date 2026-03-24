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
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">
            Mercato live
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-white">
            Toto-Dimissioni
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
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