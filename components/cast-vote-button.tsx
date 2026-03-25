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
    <div className="mt-5 space-y-3">
      <form action={anonymousAction} className="w-full">
        <input type="hidden" name="colleague_id" value={colleagueId} />
        <input type="hidden" name="is_anonymous" value="true" />
        <button
          disabled={anonymousPending}
          className="w-full rounded-2xl bg-[#8B237D] px-4 py-2.5 font-bold text-white shadow-md shadow-[#8B237D]/20 transition-all hover:bg-[#8B237D]/90 disabled:opacity-50"
        >
          {anonymousPending ? "Invio in corso..." : "Voto Anonimo"}
        </button>
      </form>

      <form action={publicAction} className="w-full">
        <input type="hidden" name="colleague_id" value={colleagueId} />
        <input type="hidden" name="is_anonymous" value="false" />
        <button
          disabled={publicPending}
          className="w-full rounded-2xl border-2 border-[#F37021] bg-transparent px-4 py-2 font-bold text-[#F37021] transition-all hover:bg-[#F37021]/10 disabled:opacity-50"
        >
          {publicPending ? "Invio in corso..." : "Voto Pubblico"}
        </button>
      </form>

      {/* Messaggi di errore/successo sotto i bottoni */}
      {anonymousState?.error ? <p className="text-sm font-medium text-red-500">{anonymousState.error}</p> : null}
      {anonymousState?.success ? <p className="text-sm font-medium text-green-600">{anonymousState.success}</p> : null}
      {publicState?.error ? <p className="text-sm font-medium text-red-500">{publicState.error}</p> : null}
      {publicState?.success ? <p className="text-sm font-medium text-green-600">{publicState.success}</p> : null}
    </div>
  );
}