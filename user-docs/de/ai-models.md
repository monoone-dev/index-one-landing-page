---
title: Ihre KI wählen
description: Wählen Sie pro Ort, welche KI Notizen und Antworten schreibt, von Ivy auf dem Mac oder im Web bis Claude Code, Codex oder Ihrem Server.
keywords: verarbeitung, ki-modelle, ivy auf diesem mac, ivy im web, claude code, codex, cloud-verarbeitung, whisper, transkriptionsmodell, ivy herunterladen, processing
---

Sie entscheiden, welche KI Ihre Notizen und Antworten schreibt und ob das auf Ihrem Mac geschieht. **Auf diesem Mac**, **Persönlich** und jede Organisation behalten ihre eigene Wahl.

![Die Seite zur Verarbeitung in den Einstellungen: Ivy auf diesem Mac schreibt den Text, darunter die Abschnitte zur Cloud-Verarbeitung sowie zu Bildern und Maskierung](shot:settings-ai "Einstellungen › Verarbeitung")

## Die KI für einen Ort ändern

1. Wechseln Sie oben in der Seitenleiste mit dem Umschalter zum Ort.
2. Öffnen Sie Einstellungen › Verarbeitung.
3. Wählen Sie neben **Wer den Text schreibt** die Option **Ändern**.
4. Wählen Sie eine KI. IndexOne zeigt, was wohin gesendet würde, und bittet Sie um Bestätigung.

Die Änderung gilt ab der nächsten Notiz oder Frage. Was Sie schon haben, bleibt, wie es ist. **Ansehen** neben **Beispielanfrage** zeigt den Weg, den Ihr Text jetzt nimmt.

## Was jede Wahl bewirkt

| Wahl | Transkript | Notizen und Antworten |
| --- | --- | --- |
| **Ivy auf diesem Mac** | Auf diesem Mac | Auf diesem Mac |
| **Ivy im Web** (nur **Persönlich** und Organisationen) | Auf IndexOne-Servern | Auf IndexOne-Servern |
| **Claude Code** | Auf diesem Mac | An Claude Code gesendet |
| **Codex** | Auf diesem Mac | An Codex gesendet |
| **Lokaler KI-Server** (sobald eingerichtet) | Auf diesem Mac | Auf Ihrem Server |

Ivy auf diesem Mac ist die Voreinstellung. In **Persönlich** und Organisationen beginnt ein Mac ohne genug Arbeitsspeicher dafür mit Ivy im Web.

Mit Ivy auf diesem Mac geht nichts an eine externe KI. In **Persönlich** oder einer Organisation werden die fertige Aufnahme, das Transkript und die Notiz dennoch an diesem Ort gespeichert. Das vollständige Bild gibt [Was Ihren Mac verlässt](/docs/data-flow/).

## Ivy herunterladen

Ivy auf diesem Mac braucht ein Modell, das Sie einmal herunterladen. Öffnen Sie Einstellungen › Verarbeitung › Mehr. Die Zeile **Ivy auf diesem Mac** zeigt die Größe und eine Schaltfläche **Herunterladen** oder **Bereit**, wenn das Modell vorhanden ist. Kann Ihr Mac es nicht ausführen, sagt die Zeile das.

## Claude Code oder Codex nutzen

Beide nutzen das auf Ihrem Mac installierte Kommandozeilenwerkzeug und Ihre eigene Anmeldung dort.

1. Installieren Sie das Werkzeug und melden Sie sich darin an. Codex muss Version 0.147 oder neuer sein.
2. Öffnen Sie Einstellungen › Verarbeitung › Mehr und prüfen Sie die Karte unter **KI-Verbindungen**. Fehlt etwas, sagt die Karte, was zu tun ist.
3. Wählen Sie das Werkzeug unter **Wer den Text schreibt**.
4. Ist die Cloud-Verarbeitung aus, wählen Sie **Erlauben und verwenden**.

Diese Erlaubnis gilt für beide Werkzeuge an jedem Ort, der sie nutzt. Um sie zu widerrufen, wählen Sie unter **Cloud-Verarbeitung** die Option **Ausschalten**. Danach können sie keine neuen Notizen oder Antworten schreiben, bis Sie es wieder erlauben.

E-Mail-Adressen, Telefonnummern, Kartennummern und Kontonummern werden vor dem Senden maskiert. Namen werden nur maskiert, wenn die Namensmaskierung an ist und das Modell schon auf Ihrem Mac liegt. In Version 3.42 lässt sich dieses Modell nicht laden. Siehe [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).

## Das Transkriptionsmodell wählen

Auf Ihrem Mac erstellte Transkripte nutzen Whisper. Unter Einstellungen › Ton und Sprecher legen Sie **Gesprochene Sprache** fest, sehen das **Modell auf dem Mac** und laden ein anderes herunter. Mit **Eigene Datei** nutzen Sie eine Whisper-Modelldatei, die Sie schon haben.

## Wenn eine Organisation die Verarbeitung ausschaltet

Inhaber und Admins können die Verarbeitung auf IndexOne-Servern ausschalten. Ivy im Web zeigt dann „Von deiner Organisation ausgeschaltet“ und lässt sich nicht wählen. Die Verarbeitung auf Ihrem Mac funktioniert weiter. Siehe [Persönlich und Organisationen](/docs/organizations/).
