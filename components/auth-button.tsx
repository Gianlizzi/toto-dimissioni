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
        className="text-white border-white/30 bg-white/10 hover:bg-white/20 rounded-full px-4 py-2 text-sm transition-colors"
      >
        Accedi
      </Link>
    );
  }

  return (
    <form action={signOut}>
      <button className="text-white border-white/30 bg-white/10 hover:bg-white/20 rounded-full px-4 py-2 text-sm transition-colors">
        Esci
      </button>
    </form>
  );
}