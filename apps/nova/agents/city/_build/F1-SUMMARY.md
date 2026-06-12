# F1 — Build-Zusammenfassung + finale Entscheidungen

Stand 2026-06-12. Vorbedingung erfüllt: Wissensschicht + alle Repos + Social-Orchestrator-Infra fertig.

## Was steht (gebaut + committed, Branch feat/agent-city)
- **Zerlegung:** 173-S-PDF → 12 Bürger-Manifeste → ~42 atomare Work-Orders (Vault `60-Agent-City/Auftraege/`), INDEX komplett, dual-use (Airdrop) gesperrt in `_REVIEW/`.
- **Wissensschicht (ADR-001):** bestehender Obsidian-Vault + agentmemory (Laufzeit) + codegraph (optional Code-Schicht).
- **Fundament-Design:** ARCHITECTURE (4 Schichten), pillars.json (Säulen-Isolation), Master-Orchestrator-Skelett, Dashboard-Spec.
- **Social-Orchestrator:** soul.md (Heinrichs Voice), Channel-Registry (6 Kanäle), Review-/legal-guardrail-/HITL-Flow.
- **Repos:** 10 evaluiert. 4 Bürger (video-factory/MoneyPrinterTurbo, agentmemory, ViMax, token-optimizer/headroom), 3 Tools (codegraph, stop-slop, SkillSpector), 3 Skip.
- **Dashboard LIVE (:3002/city):** Bürger-Grid (4 Säulen), Detail-Reiter, HITL-Approval-Inbox (Ja/Nein), Event-Bus. Alles getestet.

## Offen — nur Heinrich entscheidet (HITL)
1. VPS-Deploy (Hostinger vorhanden) — jetzt always-on, oder local-first?
2. Welcher Bürger zuerst end-to-end live?
3. Airdrop-Farm — droppen / Quarantäne / Rechts-Check?
4. agentmemory + headroom (token-optimizer) als Infra-Fundament jetzt installieren?
5. (später) Kapital-Rahmen Trading (paper bleibt default), getrennte Social-Accounts pro Säule.

## Status Queue
K fertig · V (Videos) Metadaten+Analyse fertig, Transkripte offen (Codex-Limit) · R fertig · S Fundament fertig · Bürger-WOs offen (Bau-Phase).

## Heinrichs Entscheidungen (2026-06-12)
1. Hosting: **VPS-Deploy starten** → SSH-Zugang von Heinrich nötig (HITL).
2. Erster Bürger: **Infra-Memory zuerst** (agentmemory).
3. Airdrop-Farm: **endgültig gedroppt** (Files via git rm entfernt, aus pillars.json/INDEX raus).
4. Infra-Tools: **agentmemory + headroom jetzt installieren**.

→ Nächste Schritte: (a) agentmemory + headroom installieren, (b) SSH einsammeln + VPS-Deploy-Plan, (c) Bürger-Bau startet mit Infra-Memory.

## Umsetzung (2026-06-12, Forts.)
- agentmemory MCP gewired in Projekt-`.mcp.json` (npx @agentmemory/mcp, 0.9.27). Lädt bei Claude-Code-Neustart. = erster Infra-Memory-Bürger.
- Native-Skills (npx skills add) bewusst übersprungen (Skill-Liste eh groß; 53 Memory-Tools kommen via MCP).
- headroom: bare npm = falsche Lib (headroom.js). Sauberer WO-INF-headroom angelegt statt Blind-Install.
- OFFEN/HITL: SSH-Zugang VPS (Hostinger) für Always-On-Deploy.

## VPS-Deploy (2026-06-12) — Plan A isoliert, ERLEDIGT
- VPS 187.127.70.15 (Ubuntu, srv1581166). Key-Auth ok. Domain: nova-tive.com.
- Bestand respektiert: Verein-Site LÄUFT auf :3001 via cloudflared (dashboard-managed token-tunnel), n8n :5678, Portainer. NICHT angefasst.
- nova City-Dashboard: isolierter git-worktree `/opt/majer-city` (feat/agent-city), `pnpm install` + `pnpm --filter nova build`, läuft via pm2 `nova-city` auf :3002. pm2 save + `systemctl enable pm2-root` → reboot-fest.
- Build-Fix: TS-strict PillarKey-Fehler (dev nicht gefangen, build schon) → lokal gefixt/getestet/gepusht. LESSON: vor Deploy `tsc --noEmit`.
- OFFEN (HITL, NUR Heinrich): Public-Hostname in Cloudflare Zero Trust → Tunnel → Public Hostname → `city.nova-tive.com` → Service `HTTP://localhost:3002`. Tunnel ist dashboard-managed, config.yml unused → CLI-Edit sinnlos + Live-Risiko, daher Heinrich-Klick.
- Verify ohne CF: `ssh -L 3002:localhost:3002 root@187.127.70.15` dann lokal http://localhost:3002/city.
