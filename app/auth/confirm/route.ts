import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const token_hash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");

  const supabase = await createClient();

  // Caso PKCE / code exchange
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(new URL("/", requestUrl.origin));
    }

    console.error("exchangeCodeForSession error:", error);
    return NextResponse.redirect(new URL("/login?error=auth_code", requestUrl.origin));
  }

  // Fallback per token_hash
  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      type: type as "email" | "recovery" | "invite" | "email_change",
    });

    if (!error) {
      return NextResponse.redirect(new URL("/", requestUrl.origin));
    }

    console.error("verifyOtp error:", error);
  }

  return NextResponse.redirect(new URL("/login?error=auth_confirm", requestUrl.origin));
}