---
title: Bekannte Einschränkungen
description: Was IndexOne nicht kann oder voraussetzt, von Mac- und macOS-Anforderungen über Aufnahmedauer, Speicher und Konten bis zu Datenschutzfunktionen.
keywords: bekannte einschränkungen, anforderungen, apple silicon, intel, macos, aufnahmelimit, arbeitsspeicher, offline, namensmaskierung, grenzen
---

Diese Seite nennt die Einschränkungen von IndexOne, auf die Sie stoßen können, und zwar ohne Umschweife. Jede davon trifft auf die ausgelieferte App zu.

## Mac und macOS

- IndexOne läuft auf Macs mit Apple Silicon (M1 oder neuer) und macOS 13.4 oder neuer. Intel-Macs werden seit 3.19 nicht mehr unterstützt. Siehe [Installation und Updates](/docs/install-and-updates/).
- Die Bildschirmaufnahme braucht macOS 14 oder neuer und das Plugin Screen recording. Auf älteren Systemen ist die Option ausgeblendet. Siehe [Bildschirmaufnahme](/docs/screen-recording/).

## Aufnahme

- Eine Aufnahme, die auf diesem Mac verarbeitet wird, endet nach 4 Stunden. IndexOne warnt Sie, bevor das Limit erreicht ist.
- Eine Aufnahme, die mit Ivy on the web auf den Servern von IndexOne verarbeitet wird, endet nach 2 Stunden.
- Ist der Speicher Ihres IndexOne-Kontos voll, pausieren neue Uploads und Aufnahmen in Ihr Konto, bis Sie Platz schaffen. Siehe [Speicher](/docs/storage/).
- Schaltet eine Organisation die Verarbeitung auf den Servern von IndexOne aus, erhält eine dort gespeicherte Aufnahme vom Server weder Transkript noch Notiz, bis ein Inhaber oder Admin sie wieder einschaltet.

## Ivy on this Mac

- Jedes Ivy-Modell braucht eine Mindestmenge an Arbeitsspeicher. Hat Ihr Mac weniger, als das Modell braucht, steht unter Settings › AI Models „This Mac doesn't have enough memory for Ivy“. IndexOne wählt ein Modell, das zum Arbeitsspeicher Ihres Macs passt. Siehe [KI-Modelle](/docs/ai-models/).
- Modelle werden einmal heruntergeladen, bevor sie laufen können. Bis dahin ist Ivy on this Mac nicht verfügbar.

## Konten und Internet

- Personal und Organisations-Spaces erfordern eine Anmeldung und beim ersten Laden eine Verbindung. Danach öffnet sich ihre Kopie auf diesem Mac auch offline, und Änderungen werden gesendet, sobald Sie wieder online sind.
- Ivy on the web braucht eine Verbindung.
- Zum Durchsuchen und Installieren von Plugins und Ivy-Skills brauchen Sie Ihr IndexOne-Konto. Installierte Plugins funktionieren weiterhin offline.

## Datenschutzfunktionen

- Die Namensmaskierung ist aus, bis Sie ihr Modell herunterladen, und sie erfasst nur Namen auf Polnisch und Englisch. Während einer Aufnahme kann sie nicht laufen. Siehe [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).
- Gesichter, Handschrift und alles andere, was in einem Bild sichtbar ist, lässt sich nicht maskieren. Bilder verlassen den Mac nur, wenn Sie **Send note images to the AI model** einschalten oder Claude Code oder Codex erlauben, die Bilder eines importierten Videos anzusehen. In Personal- und Organisationsbereichen senden Study notes und Fragen zu Bildern ausgewählte Bilder oder Videoframes an den Cloud-KI-Anbieter.
- Sobald die Cloud-Verarbeitung erlaubt ist, gibt es in den Einstellungen keinen Schalter, um sie zurückzunehmen. Um sie zu beenden, wählen Sie für jeden Workspace Ivy on this Mac.
- Die App-Sperre stoppt weder die Aufnahme noch verbundene Apps. Eine KI-App, die über den lokalen MCP-Server verbunden ist, kann die freigegebenen Workspaces weiterhin lesen, während die App gesperrt ist. Siehe [App-Sperre und Touch ID](/docs/app-lock/).
- Sperren und Schutz gibt es nur in On this Mac, nicht in Personal oder Organisations-Spaces.

## Backups und Umzug auf einen neuen Mac

- Backups lassen gesperrte Ordner aus, auch wenn sie für diese Sitzung entsperrt sind. Auch Papierkorb, Aufgaben und mit Ihnen geteilte Einträge sind nicht enthalten. Alles andere wird unverschlüsselt in dem Ordner gespeichert, den Sie wählen. Siehe [Backups](/docs/backups/).
- Der Schlüssel, der Ihre Bibliothek verschlüsselt, bleibt im Schlüsselbund Ihres bisherigen Macs. Für den Umzug auf einen neuen Mac erstellen Sie ein Backup mit eingeschaltetem **Restorable in IndexOne** und stellen es auf dem neuen Mac unter Settings › Imports wieder her.
