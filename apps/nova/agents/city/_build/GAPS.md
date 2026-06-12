# Was fehlt Heinrich (Gap-Analyse)

Stand: Start Agent-City. Lücken zwischen PDF-Vision und realer Infrastruktur. Sortiert nach Blocker-Grad.

## Blocker (ohne das läuft die Stadt nicht 24/7)
1. **Always-On-Host.** Fast jeder Bürger braucht 24/7 (Insider-Cron, Hermes/Railway, TV-Bot, Airdrop-PM2, TAO-PM2, Daily-Video-Cron, Paperclip:3100). Aktuell: nur Laptop (`:3002` node). Laptop zu = alles tot. CLAUDE.md nennt Hostinger VPS + Docker/Traefik geplant, aber Deploy = "🔲 nächste Aufgabe". → **VPS aufsetzen + deployen** ist Voraussetzung für die Trading/Commercial-Bürger.
2. **Secrets-Vault.** Bürger brauchen verstreut: Anthropic, Gmail-App-PW, Telegram-Bot, Higgsfield-Credits, Exchange-API (BitGet…), Apify, CoinGecko, OpenWeatherMap, Railway, Hostinger, Paperclip. Aktuell `.env.example` (4KB) vorhanden, aber kein zentrales Secret-Management pro Säule. → ein Vault (z.B. Doppler/Infisical/SOPS oder Pocketbase-verschlüsselt), Keys getrennt pro Säule.
3. **Master-Orchestrator existiert nicht.** Der oberste CEO der alle Bürger handled. Muss gebaut werden (Phase S5).

## Hoch (Recht/Geld — Fehler = teuer, DE)
4. **Steuer-Aggregation.** Trading-Bot schreibt `trades.csv`, TAO-Staking + Airdrops sind steuerbar (DE). Kein zentrales Steuer-Ledger über alle Geld-Bürger. → ein Tax-Tracker (Skills `trade-accounting`/`crypto-tax-export`/`tax-liability-tracking` lokal vorhanden) als eigener Infra-Bürger.
5. **Säulen-Trennung technisch, nicht nur konzeptionell.** Verein (gemeinnützig) DARF NICHT mit Commercial/Trading vermischt werden — getrennte DB/Accounts/Identitäten/Secrets. Aktuell alles im selben Monorepo/Vault. → harte Isolation pro Säule (eigene Pocketbase-Scopes, eigene Google/YouTube-Accounts, eigene Wallets).
6. **HITL-Approval-Queue.** Heinrich bleibt Freigeber, aber kein zentraler Inbox wo Bürger "darf ich posten/traden/Geld ausgeben?" stellen und er Ja/Nein klickt. → Approval-Collection + Dashboard-Panel.
7. **legal-guardrail als Pflicht-Gate.** Skill existiert, ist aber nicht verdrahtet als Zwangs-Schritt vor externem Content/Aktion.

## Mittel (Funktion/Sichtbarkeit)
8. **Event/Status-Bus.** Dashboard soll "was macht wer JETZT" zeigen. Kein Bus/Event-Store. → Phase K4.
9. **Inter-Agent-Kommunikation.** Wie Bürger miteinander reden. Paperclip hat Issues/Comments (nur Trading-Firma). Stadtweit fehlt ein Message-Bus.
10. **Kapital.** Trading/Airdrop/TAO brauchen echtes ETH/TAO/Exchange-Guthaben. Heinrichs Entscheidung wieviel pro Säule (paper-first, dann gated live).
11. **Identitäten/Auth Social.** Pro Thema getrennte YouTube/Insta/TikTok-Accounts (Verein-Account ≠ Commercial-Account). Müssen existieren bevor Channel-Bürger publishen.

## Niedrig (später)
12. **Domain/DNS pro Säule** (Cloudflare geplant). 13. **Monitoring/Alerting** der Bürger selbst (Uptime Kuma :3201 vorhanden — nutzen). 14. **Backup/Restore** der State-DBs + Wallets/Mnemonics (offline).

## Sofort beantwortbar von Heinrich (nicht F1, nur Klärung)
- VPS: existiert einer schon (Hostinger geplant)? Wenn ja: SSH-Zugang. Wenn nein: jetzt holen?
- Kapital-Rahmen pro Trading-Bürger (paper bleibt default bis Freigabe).
- Getrennte Social-Accounts pro Säule schon vorhanden?

## Update 2026-06-12 (Heinrich)
- VPS: VORHANDEN (Hostinger). Blocker 1 entschaerft — Deploy-Item folgt nach Phase S. SSH-Zugangsdaten noch einsammeln (HITL).
- Laptop bleibt offen, Ruhemodus aus → Self-Cron laeuft durch.
