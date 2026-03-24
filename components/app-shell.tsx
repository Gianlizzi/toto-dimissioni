import Link from "next/link";
import { AuthButton } from "@/components/auth-button";

export async function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              Toto-Dimissioni
            </Link>
            <p className="mt-1 text-xs text-slate-400">
              Quote live del collega più vicino alla fuga
            </p>
          </div>

          <nav className="flex items-center gap-5 text-sm text-slate-300">
            <Link href="/">Home</Link>
            <Link href="/profile">Profilo</Link>
            <Link href="/rules">Regole</Link>
            <AuthButton />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
    </div>
  );
}