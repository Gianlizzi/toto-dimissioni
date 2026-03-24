"use client";

import { useActionState, useEffect, useState } from "react";
import { signInWithMagicLink, type ActionState } from "@/lib/actions";

const initialState: ActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    signInWithMagicLink,
    initialState
  );

  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (state?.success) {
      setCooldown(45);
    }
  }, [state?.success]);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const disabled = pending || cooldown > 0;

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <input
        type="email"
        name="email"
        placeholder="nome@azienda.it"
        className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-slate-500"
        required
      />

      <button
        disabled={disabled}
        className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-slate-900 hover:opacity-90 disabled:opacity-50"
      >
        {pending
          ? "Invio..."
          : cooldown > 0
          ? `Riprova tra ${cooldown}s`
          : "Invia magic link"}
      </button>

      {state?.error ? (
        <p className="text-sm text-rose-400">{state.error}</p>
      ) : null}

      {state?.success ? (
        <p className="text-sm text-emerald-400">{state.success}</p>
      ) : null}
    </form>
  );
}