---
title: Willkommen bei IndexOne
description: Was IndexOne ist, wo Ihre Notizen liegen (On this Mac, Personal, Organisationen), was lokal bleibt und welchen Mac Sie zum Betrieb brauchen.
keywords: willkommen, überblick, erste schritte, local-first, on this mac, personal, organisationen, systemvoraussetzungen, apple silicon
---

IndexOne nimmt Ihre Meetings auf, transkribiert sie und schreibt aus jedem eine saubere Notiz. Ohne weitere Einrichtung geschieht das alles auf Ihrem Mac, und Ihre Notizen können die App jederzeit als einfaches Markdown verlassen.


Zu Cloud-Tarifen und Kontingenten siehe [Tarife und Abrechnung](/docs/plans-and-billing/). Standard-Cloud-Inhalte werden auf Servern gespeichert und verarbeitet, die für den Betreiber lesbar sind, und sind nicht Ende-zu-Ende-verschlüsselt. Lokale Sperren auf dem Mac ändern daran nichts. Musterschwärzung ist keine vollständige Anonymisierung.

## Drei Orte, an denen Ihre Arbeit liegt

Der Space-Umschalter oben in der Seitenleiste wählt, wo Sie arbeiten. Es gibt drei Arten von Orten, und jeder sagt in einer kurzen Zeile, wo seine Notizen liegen.

| Ort | Wer ihn sieht | Wo er gespeichert ist |
| --- | --- | --- |
| **On this Mac** | Nur Sie | In einer verschlüsselten Bibliothek auf diesem Mac. Kein Konto nötig. |
| **Personal** | Nur Sie | In Ihrem IndexOne-Konto, mit einer verschlüsselten Kopie auf diesem Mac. |
| Eine **Organisation** | Die Mitglieder jedes Spaces | In der Organisation in Ihrem IndexOne-Konto, mit einer verschlüsselten Kopie auf diesem Mac. |

On this Mac ist der Ort, an dem Sie beginnen. Er funktioniert ohne Konto und ohne Netzwerkverbindung. Personal und Organisationen erscheinen, nachdem Sie sich bei einem IndexOne-Konto angemeldet haben. Ihre Inhalte werden im Konto gespeichert, daher sehen andere Personen in einer Organisation und IndexOne im Web dieselben Spaces wie Sie. Die Kopie auf Ihrem Mac lässt sie auch offline öffnen. Siehe [Organisationen und Personal](/docs/organizations/).

## Local-first

- **On this Mac bleibt auf diesem Mac.** Aufnahme und Transkription laufen auf Ihrem Mac. Standardmäßig schreibt auch Ivy, der KI-Assistent, Notizen und Antworten mit einem Modell auf Ihrem Mac (Ivy on this Mac).
- **Cloud-KI ist eine Wahl.** Jeder Ort hat unter Settings › AI Models eine KI-Einstellung. Claude Code, Codex und, für Personal und Organisationen, Ivy on the web sind freiwillig. Bevor Text an Claude Code oder Codex geht, entfernt IndexOne E-Mail-Adressen, Telefonnummern und Kartennummern und kann Namen maskieren. Siehe [KI-Modelle](/docs/ai-models/).
- **Ein Speicher.** In On this Mac hält eine verschlüsselte Datenbank Ihre Bibliothek. Die App und der lokale MCP-Server lesen denselben Speicher, es gibt also nie eine zweite Kopie, die auseinanderläuft.
- **Ihnen gehört alles.** Ein Meeting lässt sich als Markdown oder PDF kopieren oder speichern, und ein Backup schreibt Ihre Notizen und Transkripte als einfache `.md`-Dateien.

> [!NOTE]
> Einiges nutzt durchaus das Netzwerk. IndexOne prüft beim Start auf GitHub, ob es eine neue Version gibt, und sendet einmal am Tag eine kleine Nutzungsmeldung (ohne Notizen, Aufnahmen oder Namen, nur anonym, solange Sie abgemeldet sind). Beides lässt sich in Settings › Privacy & Security ausschalten. Inhalte von Personal und Organisationen liegen in Ihrem IndexOne-Konto. Plugins und Ivy-Skills setzen voraus, dass Sie angemeldet sind, und eine Feedback-Meldung, die Sie senden, geht an das IndexOne-Team. [Datenfluss](/docs/data-flow/) listet alles auf, was Ihren Mac verlässt.

## Systemvoraussetzungen

- Ein Mac mit Apple Silicon (M1 oder neuer). Intel-Macs werden ab 3.19 nicht unterstützt.
- macOS 13.4 oder neuer.
- Festplattenplatz für das Sprachmodell, das Sie wählen, und für Ihre Aufnahmen.

## Wie es weitergeht

- [Ihre erste Aufnahme](/docs/first-recording/): vom Start bis zur fertigen Notiz.
- [Workspaces und Ordner](/docs/workspaces/): wie On this Mac organisiert ist.
- [Organisationen und Personal](/docs/organizations/): anmelden, Arbeit mit einem Team teilen.
- [Ivy](/docs/ivy/): Fragen zu Ihren Meetings und Notizen stellen.
- [KI-Modelle](/docs/ai-models/): wählen, wer Ihre Transkripte, Notizen und Antworten schreibt.
- [Datenfluss](/docs/data-flow/): was auf Ihrem Mac bleibt und was ihn verlässt.
