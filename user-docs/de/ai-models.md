---
title: KI in jedem Workspace
description: Wählen Sie pro Workspace eine KI unter Settings › AI Models: Ivy auf diesem Mac, Ivy im Web, Claude Code, Codex oder Ihren eigenen lokalen KI-Server.
keywords: ki-modelle, ki in diesem workspace, ivy auf diesem mac, ivy im web, claude code, codex, lokaler ki-server, whisper, transkription, ivy herunterladen, ki-verarbeitung organisation
---

Jeder Workspace in IndexOne hat eine KI-Einstellung. Diese eine Wahl entscheidet, wer das Transkript, die Notiz und Ivys Antworten für alles in diesem Workspace erstellt. Sie legen sie unter Settings › AI Models fest.

## Eine Wahl pro Workspace

Settings › AI Models beginnt mit **AI in this workspace**. Der Untertitel nennt den Workspace, für den die Wahl gilt, zum Beispiel „Applies only to On this Mac.“ Wechseln Sie im Space-Umschalter den Workspace, um die anderen einzustellen: On this Mac, Personal und jede Ihrer Organisationen behalten ihre eigene Wahl.

Die Wahl gilt für Transkription, Notizen, Ask Ivy, Personen und Themen, Fakten, Übersetzung und den Assistenten im Meeting.

![Die Einstellungsseite AI Models mit Ivy on this Mac für On this Mac, der Download-Zeile von Ivy on this Mac und dem eingeklappten Abschnitt Local AI server](shot:settings-models "Settings › AI Models für On this Mac")

## Die Optionen und wohin Ihr Text geht

Jede Option trägt ein Abzeichen, das zeigt, wo die Arbeit stattfindet.

| Option | Wo sie angeboten wird | Was passiert |
| --- | --- | --- |
| Ivy on this Mac | In jedem Workspace | Wird auf diesem Mac erstellt. In On this Mac geht nichts an eine externe KI. In Personal oder einer Organisation werden Aufnahme, Transkript und Notiz danach in diesem Workspace gespeichert, ohne externe KI. |
| Ivy on the web | Personal und Organisationen | Aufnahmen gehen an IndexOne-Server, die Transkript, Notiz und Antworten erstellen. |
| Claude Code | In jedem Workspace | Transkription auf diesem Mac. Notizen und Antworten gehen an Claude Code, vorher geschwärzt. |
| Codex | In jedem Workspace | Transkription auf diesem Mac. Notizen und Antworten gehen an Codex, vorher geschwärzt. |
| Local AI server | In jedem Workspace, sobald Sie einen eingerichtet haben | Transkription auf diesem Mac. Ein Modell, das Sie selbst betreiben, schreibt Notizen und Antworten. Siehe [Lokaler KI-Server](/docs/local-ai-server/). |

Ivy on this Mac ist die Voreinstellung. Hat ein Mac in Personal oder einer Organisation nicht genug Arbeitsspeicher für Ivy, startet er stattdessen mit Ivy on the web.

Claude Code und Codex richten Sie einmal in Settings › Connectors unter **AI connections** ein, danach können Sie sie in jedem Workspace wählen. Eine Option, die noch nicht bereit ist, zeigt **Needs setup**. Bevor die erste Anfrage diesen Mac verlässt, fragt IndexOne einmalig um Ihre Erlaubnis, und jede Anfrage wird vorher geschwärzt. Siehe [Schwärzung](/docs/redaction/) und [Was Ihren Mac verlässt](/docs/data-flow/).

- **Claude Code** nutzt das auf Ihrem Mac installierte Claude-Kommandozeilenprogramm. In Connectors können Sie IndexOne auf eine andere Claude-Programmdatei verweisen. IndexOne bittet Sie um Bestätigung, bevor es ein neues Programm verwendet.
- **Codex** nutzt Ihr installiertes Codex-Kommandozeilenprogramm. Wenn auf der Karte steht, dass eine Einrichtung nötig ist, führen Sie im Terminal `codex login` aus. Jede Anfrage ist flüchtig, und Codex-Werkzeuge, Lesezugriffe auf den Workspace, Websuche und Konnektoren sind deaktiviert.

> [!NOTE]
> Ollama, die Anthropic API, das AI-Gateway und die Parakeet-Transkription wurden in [3.15](/changelog/#v3.15.0) als eigene Anbieter entfernt. Ollama und ähnliche Server kamen in [3.17.1](/changelog/#v3.17.1) über den Abschnitt Local AI server zurück. Hat ein Workspace einen der entfernten Anbieter genutzt, verwendet er jetzt Ivy on this Mac, und IndexOne weist Sie einmal darauf hin.

## Ivy herunterladen

Ivy on this Mac braucht sein Modell auf Ihrem Mac. In der App ist nichts mitgeliefert. Unter den Workspace-Optionen zeigt die Zeile **Ivy on this Mac** ihren Zustand:

- **Not downloaded**, mit der Größe und einer Schaltfläche **Download**.
- Ein Fortschrittsbalken während des Downloads.
- **Ready**, mit der Größe auf der Festplatte, sobald das Modell bereitliegt.
- „This Mac doesn't have enough memory for Ivy.“ auf einem Mac, der es nicht ausführen kann.

Ist Ivy bereit, nennt die Zeile auch das Modell für Notizen und Antworten, mit Quantisierung und Kontextfenster. Nach dem Download funktioniert Ivy on this Mac auch ohne Netzwerk.

## Transkription mit Whisper

Erstellt ein Workspace seine Transkripte auf diesem Mac (jede Option außer Ivy on the web), wird die Sprache von Whisper auf Ihrem Mac transkribiert. Transkriptionssprache und Modell wählen Sie unter Settings › Transcription. Das Modell wird einmal heruntergeladen und für jede Aufnahme wiederverwendet. Unter **Custom model file** können Sie IndexOne auch auf Ihre eigene Whisper-Modelldatei verweisen.

Bei Ivy on the web erstellt stattdessen der IndexOne-Server das Transkript.

## KI-Verarbeitung in einer Organisation

Eine Organisation hat eine Einstellung **AI processing** für alle ihre Spaces, auch neue. Inhaber und Admins ändern sie unter Settings › Organization › General.

Wenn eine Organisation die Verarbeitung auf IndexOne-Servern ausschaltet:

- Ivy on the web zeigt „Turned off by your organization“ und lässt sich nicht wählen.
- Ein Workspace, der Ivy on the web genutzt hat, wechselt zu Ivy on this Mac, und IndexOne informiert Sie einmal.
- Eine Aufnahme, die in einem Space mit Serververarbeitung gespeichert wird, erhält kein Transkript und keine Notiz, bis ein Inhaber oder Admin die Verarbeitung wieder einschaltet.

Die übrigen Organisationseinstellungen finden Sie unter [Organisationen](/docs/organizations/).
