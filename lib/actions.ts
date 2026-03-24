"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ActionState = {
  success?: string;
  error?: string;
};

export async function signInWithMagicLink(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get("email") || "").trim();

  if (!email) {
    return { error: "Inserisci una mail valida." };
  }

  const supabase = await createClient();

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/confirm`,
    },
  });

  if (error) {
    console.error("signInWithOtp error:", error);

    if (error.code === "over_email_send_rate_limit") {
      return {
        error:
          "Hai richiesto troppi magic link in poco tempo. Aspetta un attimo prima di riprovare.",
      };
    }

    return { error: "Invio magic link non riuscito." };
  }

  return { success: "Ti abbiamo inviato un link di accesso." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function castVoteAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const colleagueId = String(formData.get("colleague_id") || "");
  const isAnonymous = String(formData.get("is_anonymous") || "true") === "true";

  if (!colleagueId) {
    return { error: "Collega non valido." };
  }

  const supabase = await createClient();

  const { error } = await supabase.rpc("cast_vote", {
    p_colleague_id: colleagueId,
    p_is_anonymous: isAnonymous,
  });

  if (error) {
    return { error: error.message || "Voto non registrato." };
  }

  revalidatePath("/");
  revalidatePath("/profile");

  return { success: "Voto registrato." };
}