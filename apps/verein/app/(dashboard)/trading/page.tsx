export default function TradingPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Trading</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          Nova EA — algorithmisches Trading-System
        </p>
      </div>

      <div className="bg-white rounded-lg border border-[#e5e0d8] px-8 py-16 text-center">
        <h2 className="font-display text-xl text-[#1a1a1a] mb-3">
          Modul in Vorbereitung
        </h2>
        <p className="text-sm font-sans text-[#6b6b6b] max-w-sm mx-auto leading-relaxed">
          Nova EA Integration folgt nach VPS-Deployment und MT5-Bridge-Setup.
          Die Architektur steht — Echtzeit-Daten werden hier angezeigt sobald
          Nova EA Log-Daten liefert.
        </p>
        <div className="mt-8 text-left inline-block">
          <p className="text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-3">
            Geplante Komponenten
          </p>
          <ul className="space-y-2 text-sm font-sans text-[#1a1a1a]">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#d4d0c8]" />
              Offene Positionen (MT5 Bridge)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#d4d0c8]" />
              P&L-Übersicht (täglich / wöchentlich / monatlich)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#d4d0c8]" />
              COT-Analyse-Ergebnisse
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#d4d0c8]" />
              Drawdown-Warnungen
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full border border-[#d4d0c8]" />
              EA-Status (läuft / gestoppt / Fehler)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
