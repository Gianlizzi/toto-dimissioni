"use client";

import CountUp from 'react-countup';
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
    <article className="group flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/50 hover:border-[#8B237D]/40 hover:shadow-[#8B237D]/10 transition-all duration-300">
      
      {/* Intestazione: Rank, Nome, Reparto e Quota */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B237D]/60">
            Rank #{item.rank_position}
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#8B237D] transition-colors group-hover:text-[#F37021]">
            {item.colleague_name}
          </h3>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {item.department ?? "Team non specificato"}
          </p>
        </div>

        <div className="min-w-[90px] rounded-2xl border border-[#F37021]/20 bg-[#F37021]/5 px-4 py-3 text-right">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Quota
          </p>
          <p className="text-2xl font-black text-[#F37021]">
            <CountUp 
              start={0} 
              end={item.odds} 
              decimals={2} 
              duration={1.5} 
              separator="." 
              decimal=","
            />
          </p>
        </div>
      </div>

      {/* Griglia Statistiche: Adattata al tema chiaro */}
      <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
          <p className="text-slate-500">Totali</p>
          <p className="mt-1 text-lg font-bold text-slate-800">{item.total_votes}</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
          <p className="text-slate-500">Ultimi 7g</p>
          <p className="mt-1 text-lg font-bold text-slate-800">{item.votes_last_7d}</p>
        </div>
        <div className="rounded-2xl border border-[#8B237D]/10 bg-[#8B237D]/5 p-3">
          <p className="text-[#8B237D]/70 font-medium">Probabilità</p>
          <p className="mt-1 text-lg font-bold text-[#8B237D]">
            {formatPercent(item.implied_probability)}
          </p>
        </div>
      </div>

      {/* Sezione Trend e Finto Sparkline */}
      <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <TrendIcon direction={item.trend_direction} />
          <span>Trend 7g: {item.trend_delta > 0 ? '+' : ''}{item.trend_delta}</span>
        </div>
        
        <div className="h-6 w-16 opacity-80">
          {item.trend_direction === 'up' && (
            <svg viewBox="0 0 100 30" className="stroke-[#F37021] fill-none" strokeWidth="3" strokeLinecap="round">
              <path d="M0 30 Q 25 25, 50 15 T 100 0" />
            </svg>
          )}
          {item.trend_direction === 'down' && (
            <svg viewBox="0 0 100 30" className="stroke-[#22c55e] fill-none" strokeWidth="3" strokeLinecap="round">
              <path d="M0 0 Q 25 15, 50 20 T 100 30" />
            </svg>
          )}
          {item.trend_direction === 'flat' && (
            <svg viewBox="0 0 100 30" className="stroke-slate-300 fill-none" strokeWidth="3" strokeLinecap="round">
              <path d="M0 15 L 100 15" />
            </svg>
          )}
        </div>
      </div>

      {/* Pulsante di Voto */}
      <CastVoteButton colleagueId={item.colleague_id} />
    </article>
  );
}