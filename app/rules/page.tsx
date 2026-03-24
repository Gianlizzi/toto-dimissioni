import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/section-card";

export default function RulesPage() {
  return (
    <AppShell>
      <SectionCard
        title="Regole del mercato"
        subtitle="Versione iniziale del regolamento."
      >
        <div className="space-y-4 text-sm leading-6 text-slate-300">
          <p>Ogni utente accumula 1 voto ogni 24 ore, fino a un massimo di 7.</p>
          <p>I voti usati restano nello storico e non vengono cancellati.</p>
          <p>Ogni voto può essere lasciato in forma anonima oppure pubblica.</p>
          <p>
            La classifica tiene conto sia del totale storico sia del trend degli
            ultimi 7 giorni.
          </p>
          <p>Il progetto ha un tono ironico e non va interpretato alla lettera.</p>
        </div>
      </SectionCard>
    </AppShell>
  );
}