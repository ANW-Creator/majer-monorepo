# Decision Log

Append-only. When a meaningful decision is made, log it here.

Format: [YYYY-MM-DD] DECISION: ... | REASONING: ... | CONTEXT: ...

---

[2026-06-03] DECISION: Domain majer-bildung.de gekauft (nicht majer-ev.de) | REASONING: majer-ev.de war nicht verfügbar oder nicht gewählt. majer-bildung.de beschreibt die Mission direkt und ist als Domain professionell. | CONTEXT: E-Mails aktiv: vorstand@majer-bildung.de, schatzmeister@majer-bildung.de via Proton Mail for Business

[2026-05-30] DECISION: Command Center auf apps/verein gebaut — kein externes Framework (AIS-OS abgelehnt) | REASONING: Monorepo-Kontext passt besser zur Vision. Next.js Route Groups ((marketing)/(dashboard)) trennen Public-Site und Cockpit ohne URL-Änderungen. Kein zusätzlicher Stack. | CONTEXT: Heinrich hat AIS-OS explizit abgelehnt: "deine repos hier passen viel mehr auf meine vision"

[2026-05-30] DECISION: Config-as-Code für Agenten via config/agents.yaml | REASONING: Agent-Definitionen sind kritische Infrastruktur — versionierbar, deploybar, lesbar. Pocketbase agent_logs nur für Heartbeat/Events, nicht für Definitionen. | CONTEXT: 3 Agenten initial: Dr. Monet (Finanz), Content-KAI (Bildung), Data-Guard (Technik)

[2026-05-30] DECISION: n8n-Trigger-Buttons im UI vorbereitet, aber deaktiviert (Stub-Modus) | REASONING: n8n-VPS-Deployment folgt nach e.V.-Eintragung. Infrastruktur fertig (/api/agents/[id]/trigger), Buttons disabled solange n8n_workflow_id leer. | CONTEXT: Kein n8n bisher deployed

[2026-05-30] DECISION: Kein Auth im Command Center — Lokal-First auf localhost:3001 | REASONING: Sole-Operator-System. VPS-Zugang via SSH-Tunnel oder IP-Allowlist. Login würde Stack unnötig verkomplizieren in Phase 0. | CONTEXT: Gilt bis VPS-Deployment mit Traefik

[2026-05-30] DECISION: Transaktionsanalyse als Säule 1 (verpflichtend, kein optionales Modul) | REASONING: TA erklärt wissenschaftlich belegbar warum Menschen lernen/nicht lernen. Unterscheidet MAJER von anderen digitalen Bildungsvereinen. Didaktisches Fundament aller Lernpfade. | CONTEXT: 6-Säulen-Curriculum — Säule 1 = TA (verpflichtend)

[2026-05-15] DECISION: 30 Businessmodelle geparkt — soll organisch entstehen | REASONING: Zu viele Optionen führen zu Diffusion. Verein braucht erst e.V.-Status und 3 erfolgreiche Workshops. | CONTEXT: Liste in memory/project_businessmodels_majer.md archiviert
