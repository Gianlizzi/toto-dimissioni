import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/section-card";

export default function RulesPage() {
  return (
    <AppShell>
      <SectionCard
        title="Regole del mercato"
        subtitle="Versione iniziale del regolamento."
      >
        <div className="space-y-5 text-base leading-relaxed text-slate-700">
          <p>
            🔹 Ogni utente accumula <strong className="text-[#F37021]">1 voto ogni 24 ore</strong>, fino a un massimo di 7 voti accumulabili nel portafoglio.
          </p>
          <p>
            🔹 I voti utilizzati restano nello storico e <strong className="text-[#8B237D]">non vengono mai cancellati</strong>. La tua scelta pesa!
          </p>
          <p>
            🔹 Ogni voto può essere lasciato in forma <strong>anonima</strong> (nascosto agli altri utenti nel feed live) oppure <strong>pubblica</strong>.
          </p>
          <p>
            🔹 La classifica live (le <em>Quote</em>) tiene conto sia del totale storico assoluto, sia del <strong>trend degli ultimi 7 giorni</strong>, premiando le "scalate" recenti.
          </p>
          
          <div className="mt-8 rounded-2xl border border-[#F37021]/30 bg-[#F37021]/5 p-5 text-sm font-medium text-[#F37021]">
            ⚠️ <strong>Nota Bene:</strong> Questo progetto ha un tono esclusivamente ironico e parodistico. Non va interpretato alla lettera e non ha alcun valore reale aziendale. Giocate responsabilmente!
          </div>
        </div>
      </SectionCard>
    </AppShell>
  );
}