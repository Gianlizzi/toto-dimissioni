"use client";

import { useActionState } from "react";
import { castVoteAction } from "@/lib/actions";

const initialState: { success?: string; error?: string } = {};

export function CastVoteButton({
  colleagueId,
}: {
  colleagueId: string;
}) {
  const [publicState, publicAction, publicPending] = useActionState(
    castVoteAction,
    initialState
  );

  const [anonymousState, anonymousAction, anonymousPending] = useActionState(
    castVoteAction,
    initialState
  );

  return (
    <div className="mt-4 space-y-3">
      <form action={anonymousAction} className="w-full">
        <input type="hidden" name="colleague_id" value={colleagueId} />
        <input type="hidden" name="is_anonymous" value="true" />
        <button
          disabled={anonymousPending}
          className="w-full rounded-2xl bg-white px-4 py-2 font-medium text-slate-900 transition hover:opacity-90 disabled:opacity-50"
        >
          {anonymousPending ? "Invio..." : "Vota anonimo"}
        </button>
      </form>

      <form action={publicAction} className="w-full">
        <input type="hidden" name="colleague_id" value={colleagueId} />
        <input type="hidden" name="is_anonymous" value="false" />
        <button
          disabled={publicPending}
          className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10 disabled:opacity-50"
        >
          {publicPending ? "Invio..." : "Vota pubblico"}
        </button>
      </form>

      {anonymousState?.error ? (
        <p className="text-xs text-rose-400">{anonymousState.error}</p>
      ) : null}
      {anonymousState?.success ? (
        <p className="text-xs text-emerald-400">{anonymousState.success}</p>
      ) : null}

      {publicState?.error ? (
        <p className="text-xs text-rose-400">{publicState.error}</p>
      ) : null}
      {publicState?.success ? (
        <p className="text-xs text-emerald-400">{publicState.success}</p>
      ) : null}
    </div>
  );
}