import Link from "next/link";
import { AuthButton } from "@/components/auth-button";

export async function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header con gradiente GPI */}
      <header className="sticky top-0 z-20 bg-gradient-to-r from-[#F37021] to-[#8B237D] shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight text-white">
              Toto-Dimissioni
            </Link>
            <p className="mt-1 text-xs font-medium text-white/80">
              Quote live del collega più vicino alla fuga
            </p>
          </div>
          <nav className="flex items-center gap-5 text-sm font-medium text-white/90">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/profile" className="hover:text-white transition-colors">Profilo</Link>
            <Link href="/rules" className="hover:text-white transition-colors">Regole</Link>
            <AuthButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
    </div>
  );
}