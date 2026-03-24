import { AppShell } from "@/components/app-shell";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Accesso</p>
        <h1 className="mt-2 text-3xl font-bold">Entra con magic link</h1>
        <p className="mt-3 text-slate-300">
          Inserisci la tua email. Ti arriverà un link per accedere senza password.
        </p>

        <LoginForm />
      </div>
    </AppShell>
  );
}