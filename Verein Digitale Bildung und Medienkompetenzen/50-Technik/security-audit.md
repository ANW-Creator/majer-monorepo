# Security Audit — MAJER Infrastruktur

**Datum:** 2026-05-08  
**Scope:** VPS 187.127.70.15 · Website apps/verein · DSGVO · Secrets

---

## Status-Übersicht

| Bereich | Status | Kritikalität |
|---|---|---|
| SSH Password Auth | OFFEN — muss deaktiviert werden | KRITISCH |
| Portainer extern erreichbar | BEHOBEN — Port 9443 geblockt, Dienst gestoppt | WAR KRITISCH |
| Website live ohne Audit | BEHOBEN — cloudflared gestoppt, Dienst offline | WAR KRITISCH |
| n8n Credentials | OFFEN — Stärke unbekannt | KRITISCH |
| Offene Ports (vollständige Liste) | OFFEN — noch nicht vollständig geprüft | HOCH |
| .env-Dateien auf VPS | OFFEN — Inhalt unbekannt | HOCH |
| DSGVO: Google Fonts CDN | OFFEN — muss zu next/font migriert werden | HOCH |
| DSGVO: Impressum-Adresse | OFFEN — keine echte Adresse hinterlegt | HOCH |
| DSGVO: AVV mit Hostinger | OFFEN — nicht abgeschlossen | MITTEL |
| Pre-Deployment-Checkliste | OFFEN — existiert nicht | MITTEL |

---

## Kritische Findings

### FINDING-001: SSH Password Authentication aktiv
**Status:** BEHOBEN — 2026-05-08  
**Kritikalität:** WAR KRITISCH  
**Entdeckt:** 2026-05-08 (Security Audit Frage 1)

**Sachverhalt:**  
SSH-Login zum VPS (root@187.127.70.15) funktioniert sowohl mit SSH-Key als auch mit Passwort. Passwort-Authentifizierung für root ist aktiv.

**Risiko:**  
Automatisierte Brute-Force-Bots scannen das gesamte Internet kontinuierlich nach SSH-Ports. Ein öffentlicher VPS mit offenem Port 22 + root-Login + Passwort-Auth wird innerhalb von Minuten nach Erstbereitstellung aktiv angegriffen. Schwache oder wiederverwendete Passwörter führen direkt zur vollständigen Kompromittierung des Servers.

**Fix:**  
In `/etc/ssh/sshd_config` auf dem VPS:
```
PasswordAuthentication no
PermitRootLogin prohibit-password
```
Dann: `systemctl restart sshd`

**Voraussetzung vor dem Fix:**  
Sicherstellen, dass der SSH-Key funktioniert und im authorized_keys eingetragen ist — sonst sperrt man sich selbst aus.

**Aktion:** Heinrich bestätigt SSH-Key-Zugang → dann Fix durchführen.

---

### FINDING-002: Portainer ohne Authentifizierungsschutz öffentlich erreichbar (BEHOBEN)
**Status:** BEHOBEN  
**Kritikalität:** WAR KRITISCH  
**Entdeckt + Behoben:** 2026-05-08

**Sachverhalt:**  
Portainer war auf Port 9443 öffentlich erreichbar. Docker-Management-UI ohne weiteren Zugriffsschutz = vollständiger Server-Zugriff für jeden.

**Durchgeführte Maßnahmen:**
- Portainer-Dienst gestoppt
- UFW-Regel für Port 9443 gelöscht (inkl. IPv6-Variante)
- Portainer darf nur über Traefik mit Auth-Middleware erreichbar sein

---

### FINDING-003: Website live ohne Security Audit (BEHOBEN)
**Status:** BEHOBEN  
**Kritikalität:** WAR KRITISCH  
**Entdeckt + Behoben:** 2026-05-08

**Sachverhalt:**  
Website wurde deployed und DNS gesetzt ohne vorherigen Security Audit und ohne explizite Freigabe durch Heinrich. HITL-Prinzip aus majer-tech-architect SKILL.md §1 und §9 verletzt.

**Durchgeführte Maßnahmen:**
- cloudflared gestoppt (Website offline)
- majer-verein systemd-Service gestoppt
- PreToolUse-Hook in .claude/settings.json implementiert (erzwingt Pflicht-Checks vor apps/verein-Edits)

---

### FINDING-004: Passwort-Wiederverwendung SSH = n8n
**Status:** OFFEN — Fix ausstehend  
**Kritikalität:** KRITISCH  
**Entdeckt:** 2026-05-08 (Security Audit Frage 2)

**Sachverhalt:**  
Das SSH root-Passwort und das n8n-Login-Passwort sind identisch.

**Risiko (kombiniert mit FINDING-001):**  
Wenn ein Angreifer das SSH-Passwort per Brute Force knackt, hat er gleichzeitig:
- Root-Zugang zum gesamten VPS
- Zugang zur n8n-Instanz (Workflows + alle gespeicherten API-Keys)

Das verdoppelt den Schadenspfad. Selbst wenn einer der beiden Angriffsvektoren scheitert, reicht der andere.

**Fix:**  
1. SSH Password Auth deaktivieren (FINDING-001-Fix) → dann ist das SSH-Passwort irrelevant
2. n8n-Passwort separat ändern auf ein zufälliges, langes Passwort (Passwort-Manager)

---

### FINDING-005: Zweiter User `amadeus` auf dem VPS
**Status:** GEKLÄRT — kein Risiko  
**Entdeckt:** 2026-05-08

Eigener Test-User von Heinrich für frühere openclaw-Experimente. Kein externer Zugriff.

---

### FINDING-006: Kernel-Update ausstehend
**Status:** OFFEN — Neustart ausstehend  
**Kritikalität:** MITTEL  
**Entdeckt:** 2026-05-09

**Sachverhalt:**  
VPS läuft auf Kernel `6.8.0-106-generic`, verfügbar ist `6.8.0-111-generic`. Bekannte CVEs im alten Kernel sind aktiv, der Patch ist installiert aber noch nicht aktiv.

**Fix:** `reboot` — danach läuft der neue Kernel. Erst durchführen wenn alle Dienste stabil konfiguriert sind.

---

### FINDING-007: Verwaiste n8n-Instanz (Hetzner-Altinstanz) öffentlich erreichbar
**Status:** OFFEN — Stopp ausstehend  
**Kritikalität:** HOCH  
**Entdeckt:** 2026-05-09

**Sachverhalt:**  
Auf dem VPS lief eine n8n-Instanz aus der Hetzner-Zeit (`n8n-n8n-1`, `n8n-traefik-1`). Diese war über `https://n8n.nova-tive.com` öffentlich erreichbar. Credentials unbekannt (aus altem Setup). 5 NOVA-Workflows gesichert (`/root/n8n-workflows-export.json`, `/root/n8n-database-backup.sqlite`).

**Durchgeführte Maßnahmen:**
- Workflows exportiert: `/root/n8n-workflows-export.json`
- SQLite-Datenbank gesichert: `/root/n8n-database-backup.sqlite`
- Container gestoppt und entfernt: `docker stop/rm n8n-n8n-1 n8n-traefik-1`
- Status: BEHOBEN — 2026-05-09

---

### FINDING-008: DSGVO — Google Fonts CDN
**Status:** KEIN RISIKO — bereits korrekt gelöst  
**Entdeckt + Geprüft:** 2026-05-09

`apps/verein/app/layout.tsx` verwendet `next/font/google` (nicht CDN). Fonts werden beim Build lokal gebündelt. Es findet kein Abruf externer Server statt. DSGVO-konform.

---

### FINDING-009: DSGVO — Impressum unvollständig / gefakte E-Mail
**Status:** BEHOBEN — 2026-05-09  
**Kritikalität:** WAR HOCH

Impressum enthielt keine vollständige Adresse und eine nicht existierende E-Mail (`vorstand@digitale-bildung-berlin.de`).

**Maßnahmen:**
- Vollständige Adresse eingetragen: Große Teich Straße 6, 18337 Marlow
- Echte E-Mail: heinrichmajer2005@gmail.com
- Datenschutzerklärung komplett neu geschrieben — akkurat, ohne erfundene Dienste
- Hinweis AVV Hostinger: als "wird aktuell abgeschlossen" transparent kommuniziert

**Offen:** AVV mit Hostinger formal abschließen (kein Abmahnrisiko, aber DSGVO-Best-Practice).

---

## Offene Punkte nach Audit

| # | Punkt | Priorität |
|---|---|---|
| 1 | FINDING-004: n8n-Passwort ändern (im neuen Setup) | KRITISCH |
| 2 | FINDING-006: VPS Kernel-Neustart (`reboot`) | MITTEL |
| 3 | AVV mit Hostinger abschließen | NIEDRIG |
| 4 | Git-History auf Secrets prüfen | MITTEL |
| 5 | CORS-Konfiguration prüfen (wenn API live geht) | MITTEL |
| 6 | Impressum-E-Mail → offizielle Domain-E-Mail ersetzen | NIEDRIG |

---

## Pre-Deployment-Checkliste

Bevor eine Domain live geht, müssen alle Punkte auf GRÜN stehen:

- [x] SSH Password Auth deaktiviert
- [x] Portainer gestoppt und Port geblockt
- [x] Verwaiste Container entfernt
- [x] Offene Ports geprüft: nur Port 22 öffentlich
- [x] Echtes Impressum mit vollständiger Adresse
- [x] Datenschutzerklärung akkurat
- [x] Google Fonts lokal gebündelt (next/font)
- [ ] n8n mit neuem starkem Passwort (im neuen Setup)
- [ ] AVV mit Hostinger abgeschlossen
- [ ] Git-History auf Secrets geprüft
- [ ] Heinrich hat explizit "deploy" gesagt
- [ ] cloudflared-Config geprüft vor Aktivierung
