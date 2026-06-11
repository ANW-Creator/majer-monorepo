import Link from "next/link";
import { fetchChannel, type Rule } from "@/lib/api";
import { notFound } from "next/navigation";

function ConfBar({ value }: { value: number }) {
  const pct = Math.round((value ?? 0) * 100);
  const color = pct >= 70 ? "bg-green" : pct >= 40 ? "bg-amber" : "bg-muted";
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="h-1 flex-1 rounded-full bg-surface2 overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-[10px] text-muted font-mono w-8 text-right">{pct}%</span>
    </div>
  );
}

function RuleCard({ rule, type }: { rule: Rule; type: "buy" | "sell" | "risk" | "timing" }) {
  const text = rule.rule ?? rule.note ?? "";
  const accent =
    type === "buy" ? "border-l-green text-green" :
    type === "sell" ? "border-l-red text-red" :
    type === "risk" ? "border-l-amber text-amber" :
    "border-l-cyan text-cyan";
  const label =
    type === "buy" ? "BUY" : type === "sell" ? "SELL" : type === "risk" ? "RISK" : "TIMING";

  return (
    <div className={`border-l-2 pl-3 py-2 ${accent.split(" ")[0]}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-[9px] font-mono font-medium ${accent.split(" ")[1]}`}>{label}</span>
      </div>
      <p className="text-[12px] text-text leading-relaxed">{text}</p>
      {rule.source_quote && (
        <p className="text-[11px] text-muted italic mt-1 line-clamp-1">"{rule.source_quote}"</p>
      )}
      <ConfBar value={rule.effective_confidence ?? 0} />
    </div>
  );
}

function Section({ title, rules, type, color }: {
  title: string;
  rules: Rule[];
  type: "buy" | "sell" | "risk" | "timing";
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className={`w-2 h-2 rounded-full ${color}`} />
        <h3 className="text-[12px] font-medium text-muted uppercase tracking-widest">{title}</h3>
        <span className="ml-auto text-[11px] font-mono text-muted">{rules.length} rules</span>
      </div>
      {rules.length === 0 ? (
        <p className="text-[12px] text-muted italic">Noch keine Daten</p>
      ) : (
        <div className="space-y-3">
          {rules.map((r, i) => <RuleCard key={i} rule={r} type={type} />)}
        </div>
      )}
    </div>
  );
}

export default async function ChannelPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const data = await fetchChannel(handle).catch(() => null);
  if (!data || "error" in data) notFound();

  const { rules, videos, changelog } = data;

  return (
    <div className="min-h-screen bg-bg">
      {/* Topbar */}
      <header className="sticky top-0 z-10 border-b border-border bg-bg/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-12 flex items-center gap-4">
          <Link href="/strategies" className="text-muted hover:text-text transition-colors text-[12px] font-mono">
            ← back
          </Link>
          <span className="text-[13px] font-mono text-cyan">@{handle}</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">

        {/* Rolling rules grid */}
        <section>
          <h2 className="text-[11px] text-muted uppercase tracking-widest mb-4 font-mono">
            Rolling Rules — 5-Video-Window
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <Section title="Buy" rules={rules?.buy_rules ?? []} type="buy" color="bg-green" />
            <Section title="Sell" rules={rules?.sell_rules ?? []} type="sell" color="bg-red" />
            <Section title="Risk" rules={rules?.risk_notes ?? []} type="risk" color="bg-amber" />
            <Section title="Timing" rules={rules?.timing_notes ?? []} type="timing" color="bg-cyan" />
          </div>
        </section>

        {/* Recent videos */}
        {videos.length > 0 && (
          <section>
            <h2 className="text-[11px] text-muted uppercase tracking-widest mb-4 font-mono">
              Letzte Videos (bis zu 5)
            </h2>
            <div className="space-y-3">
              {videos.map((v, i) => (
                <div key={v.id} className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-mono text-muted">#{i + 1}</span>
                    <a
                      href={`https://youtube.com/watch?v=${v.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] text-cyan font-mono hover:underline"
                    >
                      {v.id}
                    </a>
                    {v.shift?.changed && (
                      <span className="ml-auto text-[10px] bg-purple/10 text-purple border border-purple/20 rounded-full px-2 py-0.5">
                        strategy shift
                      </span>
                    )}
                  </div>
                  {v.summary && (
                    <p className="text-[12px] text-text leading-relaxed line-clamp-3">{v.summary}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Changelog */}
        {changelog && (
          <section>
            <h2 className="text-[11px] text-muted uppercase tracking-widest mb-4 font-mono">
              Strategy Changelog
            </h2>
            <div className="rounded-xl border border-border bg-surface p-5">
              <pre className="text-[11px] text-text/80 font-mono whitespace-pre-wrap leading-relaxed">
                {changelog}
              </pre>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
