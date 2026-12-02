---
title: Rundgang durch Settings
description: Jeder Bereich der IndexOne-Settings in der Reihenfolge der Seitenleiste, mit dem, was er enthält, und Hinweisen, wo Sie mehr dazu lesen.
keywords: settings, einstellungen, plan and usage, billing and seats, tarif und nutzung, abrechnung und plätze, konto löschen, delete account, darstellung, fenstertransparenz, surface, audio, transkription, speicher, notizen, ki-modelle, ivy, konnektoren, konto, datenschutz, import, backups, health check, entwickler, feedback, info
---

Settings öffnet sich über der App, mit den Bereichen in einer Seitenleiste links. Ein Feld **Search** oben in der Seitenleiste findet jede Einstellung nach ihrem Namen. Diese Seite führt Sie durch die Bereiche in der Reihenfolge der Seitenleiste.

## General und Appearance

- **General**: **Run setup again** öffnet die Ersteinrichtung erneut. Ihre vorhandenen Einstellungen bleiben erhalten und sind vorausgefüllt.
- **Appearance**: die **App language** (standardmäßig System, ein Wechsel lädt das Fenster neu), **Light & dark** (Light, Dark oder System), **Window transparency**, die **Accent color** (standardmäßig Blue, oder Warm orange, Teal, Green, Orange oder Pink) und wo die **Formatting toolbar** des Notiz-Editors sitzt (**Top bar** oder **Dock**).

IndexOne hat auf dem Mac und im Web ein einziges Erscheinungsbild namens Surface. Die älteren Looks Studio, Paper und Minimalist wurden in [3.16](/changelog/#v3.16.0) entfernt. Das Mac-Fenster ist über der Seitenleiste durchsichtig. Window transparency legt fest, wie viel von Ihrem Schreibtisch durch das Milchglas scheint: 0 % ist am stärksten getrübt. Ist in macOS „Transparenz reduzieren“ eingeschaltet, wird das Fenster undurchsichtig.

## Capture

- **Audio & Capture**: das Mikrofon, **Capture system audio**, **Smart speech detection**, **Keep high-fidelity masters**, **Split "Others" into individual speakers**, **Recognise speakers across meetings**, **Remove speaker echo from recordings** und der **Voice trigger**. Siehe [Aufnahme](/docs/recording/).
- **Transcription**: die Transkriptionssprache (Auto-detect oder eine feste Sprache), das Whisper-Modell, das auf diesem Mac läuft und einmal heruntergeladen wird, und eine optionale **Custom model file**.
- **Storage**: wie viel Festplatte Ihre Aufnahmen auf diesem Mac belegen, ein Speicherlimit, das automatische Löschen alter Aufnahmen, **Free up space now** und zu rettende Aufnahmen. Siehe [Speicher](/docs/storage/).

## Notes & AI

- **Notes**: wie Meeting-Notizen geschrieben und abgelegt werden: der **Summary style** und Ihre eigenen Vorlagen, wie **Your typed notes** verwendet werden, die Notizsprache, ein **Workspace glossary**, **Flag potentially unsupported claims** und **Automatic filing**. Siehe [Notizen](/docs/notes/).
- **AI Models**: wer in jedem Workspace Transkripte, Notizen und Antworten erstellt, der Download von Ivy on this Mac und der Local AI server. Siehe [KI in jedem Workspace](/docs/ai-models/) und [Lokaler KI-Server](/docs/local-ai-server/).
- **Ivy**: was Ihr Assistent tut und woran er sich erinnert: der Sprachassistent im Meeting und proaktive Hinweise, der Notiz-Assistent, das Gedächtnis über Meetings hinweg, der Suchindex, die wöchentliche Vault-Prüfung und wie lange Ivy auf dem Gerät geladen bleibt. Siehe [Ivy](/docs/ivy/).
- **Connectors**: Werkzeuge, die Ivy erreichen kann (Websuche, Jira, Slack, Notion und ClickUp, jeweils aus, bis Sie sie erlauben), die **AI connections** für Claude Code und Codex und der **Local server for Claude**. Siehe [Was Ivy kann](/docs/ivy-tools/) und [Der lokale MCP-Server](/docs/mcp/).

## Plugins

Diese Gruppe erscheint nur, wenn an dem Ort, an dem Sie arbeiten, ein Plugin mit Einstellungen aktiv ist, etwa **Screen recording**, **Languages** oder **Study notes**. Die Einstellungen jedes Plugins sind hier ein Abschnitt. Plugins installieren und entfernen Sie auf dem Bildschirm Plugins. Siehe [Plugins](/docs/plugins/).

## Organization

- **Plan and usage** und **Billing and seats**: Ihr Tarif, wie viel seiner Kontingente Sie verbraucht haben, und die Plätze einer Organisation. Einen Tarif kaufen und ändern Sie in der Web-App. Siehe [Tarife und Abrechnung](/docs/plans-and-billing/).
- **Account**: Ohne Anmeldung ist das das Anmeldeformular selbst. Angemeldet zeigt es das Konto, mit dem Sie angemeldet sind, mit **Sign out**. Außerdem listet es alle **Old shared links** aus dem eingestellten Teilen auf, damit Sie sie beenden können. Um Ihr Konto zu löschen, melden Sie sich bei IndexOne im Web an und wählen Sie in Settings › Account **Delete account**.
- **Organization**: erscheint, wenn im Space-Umschalter eine Organisation gewählt ist. Es hat Tabs für General (Name, AI processing, Zugriff), Members, Spaces & access und Storage sowie einen Tab für jedes in der Organisation installierte Plugin. Siehe [Organisationen](/docs/organizations/).

## Privacy & Data

- **Cloud storage**: erscheint, solange Sie angemeldet sind. Alles, was Sie in Ihr IndexOne-Konto aufgenommen oder hochgeladen haben, in jedem Space und jeder Organisation. Siehe [Speicher](/docs/storage/).
- **Privacy & Security**: die **App lock**, was vor dem Verlassen des Textes entfernt wird (einschließlich Namensmaskierung), die Einwilligung zur Cloud-Verarbeitung, Bilder in Notizen, gesperrte Ordner, die Update-Prüfung und **Send anonymous usage statistics**. Siehe [App-Sperre](/docs/app-lock/), [Schwärzung](/docs/redaction/) und [Was Ihren Mac verlässt](/docs/data-flow/).
- **Imports**: Notizen aus Notion, Obsidian, Markdown-Dateien und Apple Notes übernehmen, ein IndexOne-Backup wiederherstellen und Ordner zu und von IndexOne im Web verschieben. Siehe [Import und Export](/docs/imports-and-export/).
- **Backups**: alles als einfaches Markdown sichern, wiederherstellbar in IndexOne. Siehe [Backups und Health Check](/docs/backups/).
- **Health Check**: ob alles, was IndexOne braucht, funktioniert. Siehe [Backups und Health Check](/docs/backups/#health-check).
- **Developer**: der Entwicklermodus und das App-Protokoll. Siehe [Entwicklermodus und Diagnose](/docs/diagnostics/).

## Help

- **Feedback**: die Fehler, die Sie gemeldet, und die Ideen, die Sie gesendet haben, mit Status und den Antworten des Teams. Siehe [Feedback senden](/docs/feedback/).
- **About**: die Version, die Sie nutzen, **Check for updates** und das Installieren eines Updates sowie die Open-Source-Modelle, die IndexOne verwendet. Siehe [Installation und Updates](/docs/install-and-updates/).
