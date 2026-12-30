---
title: Bekannte Einschränkungen
description: Was IndexOne braucht und wo seine Grenzen liegen, von Mac und macOS, Aufnahmelänge, Namensmaskierung, Ordnersperren bis Offline-Arbeit.
keywords: bekannte einschränkungen, voraussetzungen, apple silicon, macos, aufnahmelimit, videolänge, arbeitsspeicher, offline, namensmaskierung, backups
---

Lesen Sie diese Seite, bevor Sie sich bei etwas Wichtigem auf IndexOne verlassen oder wenn auf Ihrem Mac eine Funktion fehlt.

## Mac und macOS

- IndexOne braucht einen Mac mit Apple Silicon (M1 oder neuer) und macOS 13.4 oder neuer. Auf Intel-Macs läuft es nicht.
- Die [Bildschirmaufnahme](/docs/screen-recording/) braucht macOS 14 oder neuer.
- Ivy auf diesem Mac braucht genug Arbeitsspeicher. Reicht er nicht, steht unter Einstellungen › Verarbeitung › Mehr **Dieser Mac hat nicht genug Arbeitsspeicher für Ivy.** Dort können Sie eine andere KI wählen. Siehe [Ihre KI wählen](/docs/ai-models/).

## Aufnahmelänge

| Was Sie aufnehmen oder importieren | Längste Dauer |
| --- | --- |
| Eine Aufnahme unter **Auf diesem Mac** oder in **Persönlich**, wenn Ihr Mac das Transkript erstellt | 4 Stunden |
| Eine auf IndexOne-Servern verarbeitete Aufnahme | 2 Stunden |
| Eine in einer Organisation gespeicherte Aufnahme | 2 Stunden |
| Ein importiertes Video | 2 Stunden |

IndexOne warnt Sie 10 Minuten, bevor eine Aufnahme ihr Limit erreicht. Bei einem längeren Meeting beenden Sie die Aufnahme und starten eine neue. Wenig Kontospeicher kann die Zeit weiter verkürzen.

## Datenschutz

- **Namen werden an externe KI gesendet.** In Version 3.42 lässt sich das Modell zur Namensmaskierung nicht herunterladen, die Maskierung funktioniert daher nur auf Macs, die es schon haben. Auch dort kann es Namen übersehen. Siehe [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).
- **Bilder lassen sich nicht maskieren.** Erlauben Sie das Senden von Bildern, gehen Gesichter, Handschrift und Text darin unverändert hinaus.
- **Kontoinhalte sind nicht Ende-zu-Ende-verschlüsselt.** Siehe [Was Ihren Mac verlässt](/docs/data-flow/).

## Sperren

- Geschützte Ordner funktionieren nur unter **Auf diesem Mac**.
- Das Sperren der App stoppt keine laufende Aufnahme.
- Die Bildschirmfreigabe wird an den Fenstern bekannter Apps erkannt, eine Freigabe kann also unbemerkt bleiben.
- Ein geschützter Ordner öffnet sich nur mit dem Schlüssel im Schlüsselbund dieses Mac. Ist der Schlüssel verloren, lässt sich der Inhalt nicht wiederherstellen. Siehe [App und Ordner sperren](/docs/app-lock/).

## Backups

- Backups lassen Ton, Bildschirmaufnahmen, Aufgaben, den Papierkorb und geschützte Ordner aus.
- Backup-Dateien sind nicht verschlüsselt.
- Geplante Backups gibt es nicht. Siehe [Backups](/docs/backups/).

## Offline arbeiten

- **Auf diesem Mac** funktioniert offline, sobald die Modelle heruntergeladen sind, solange Sie Ivy auf diesem Mac nutzen.
- **Persönlich** und Organisationen brauchen beim ersten Mal eine Verbindung. Danach können Sie die Kopie auf Ihrem Mac offline öffnen, und Ihre Änderungen werden gesendet, sobald Sie wieder online sind.
- Claude Code, Codex, Ivy im Web und verbundene Dienste brauchen eine Verbindung.

## Kontoorte

- Ist der Kontospeicher voll, werden neue Aufnahmen und Uploads in das Konto pausiert. Siehe [Speicher](/docs/storage/).
- Quellen in Ivys Antworten zeigen den Zeitpunkt in der Aufnahme nur in **Persönlich** und Organisationen. Unter **Auf diesem Mac** öffnet eine Quelle die Aufnahme ohne Zeitangabe.
