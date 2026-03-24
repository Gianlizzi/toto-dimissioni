import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/actions";

export async function AuthButton() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
      >
        Accedi
      </Link>
    );
  }

  return (
    <form action={signOut}>
      <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">
        Esci
      </button>
    </form>
  );
}