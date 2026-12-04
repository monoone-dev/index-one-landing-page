---
title: Was Ihren Mac verlässt
description: Was IndexOne auf Ihrem Mac behält, welche drei kleinen Nachrichten es standardmäßig sendet und was nur auf Ihren Wunsch hinausgeht, mit Hinweisen zum Ausschalten.
keywords: Datenschutz, Datenfluss, Netzwerk, Update-Prüfung, Nutzungsstatistik, Telemetrie, Anmeldung, Cloud, offline, was den Mac verlässt, privacy, data flow
---

IndexOne ist darauf ausgelegt, zuerst auf Ihrem Mac zu arbeiten. Diese Seite listet jede Art von Netzwerkverkehr in IndexOne auf: was nie hinausgeht, die drei kleinen Nachrichten, die standardmäßig gesendet werden, und alles, was nur nach Ihrer Entscheidung hinausgeht.


Zu Cloud-Tarifen und Kontingenten siehe [Tarife und Abrechnung](/docs/plans-and-billing/). Standard-Cloud-Inhalte werden auf Servern gespeichert und verarbeitet, die für den Betreiber lesbar sind, nicht Ende-zu-Ende-verschlüsselt. Lokale Sperren auf dem Mac ändern diese Grenze nicht. Musterbasierte Maskierung ist keine vollständige Anonymisierung.

## Bleibt auf diesem Mac

Solange Sie in **On this Mac** arbeiten und **Ivy on this Mac** als KI nutzen, verlassen Ihre Inhalte den Mac nicht:

- Das Audio Ihrer Aufnahmen und das Bildschirmvideo, wenn Sie Ihren Bildschirm aufnehmen.
- Transkripte. Whisper transkribiert auf diesem Mac.
- Notizen, Meetings, Aufgaben, Erinnerungen sowie die Personen und Themen, die IndexOne darin findet.
- Antworten von Ivy on this Mac und der Suchindex hinter Ask.
- Die Schlüssel, die Ihre Bibliothek und Ihre gesperrten Ordner verschlüsseln.

Auch der lokale MCP-Server, über den KI-Apps auf Ihrem Mac IndexOne lesen können, läuft auf diesem Mac. Siehe [MCP](/docs/mcp/).

## Geht standardmäßig hinaus

Drei kleine Nachrichten werden ohne Ihr Zutun gesendet. Keine davon enthält Meetings, Notizen, Transkripte oder Aufnahmen. Die Update-Prüfung und die Nutzungsstatistik können Sie ausschalten. Die Versionsprüfung endet mit der Update-Prüfung, es sei denn, auf diesem Mac war schon einmal ein Konto angemeldet.

| Was | Wohin es geht | Was gesendet wird | So schalten Sie es aus |
| --- | --- | --- | --- |
| Update-Prüfung | GitHub, wo IndexOne veröffentlicht wird | Eine Anfrage nach der neuesten Version von IndexOne. Keine Meetings, Notizen oder Kontodaten | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Versionsprüfung | Der Server von IndexOne | Beim Start und dann jede Stunde: die Frage, ob Ihre Version noch unterstützt wird, mit der App-Version. Keine Meetings, Notizen oder Kontodaten | Läuft, solange **Check for updates on launch** eingeschaltet ist. War auf diesem Mac schon einmal ein Konto angemeldet, läuft sie auch bei ausgeschaltetem Schalter weiter |
| Nutzungsstatistik | Der Server von IndexOne | Einmal am Tag: eine zufällige Installations-ID, die App-Version, die macOS-Version, der Prozessortyp, die Systemsprache und ob Sie angemeldet sind | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

Die Update-Prüfung läuft einmal beim Start. Die Versionsprüfung läuft beim Start und dann jede Stunde und fragt den Server von IndexOne nur, ob die Version, die Sie nutzen, noch unterstützt wird. Ist die Update-Prüfung aus, funktioniert **Check for updates** in Settings › About trotzdem, denn dann fragen Sie selbst nach. Wenn Sie einem Update zustimmen, lädt IndexOne es von der öffentlichen Release-Seite auf GitHub herunter und prüft die Signatur, bevor es installiert. Siehe [Installation und Updates](/docs/install-and-updates/).

Die Nutzungsstatistik wird zum ersten Mal kurz nach dem Start gesendet, danach höchstens einmal am Tag. Ist der Schalter aus, wird nichts gesendet.

> [!NOTE]
> Wenn Sie in Ihrem IndexOne-Konto angemeldet sind, wird die tägliche Nutzungsnachricht wie andere Anfragen an Ihr Konto mit Ihrer Anmeldung gesendet. Schalten Sie den Schalter aus, wenn Sie das nicht möchten.

## Geht nur hinaus, wenn Sie es wählen

Alles Folgende geschieht erst, nachdem Sie es einschalten, sich anmelden oder eine Schaltfläche drücken.

| Was Sie wählen | Was Ihren Mac verlässt | Wohin es geht |
| --- | --- | --- |
| Anmelden | Ihre Anmeldedaten oder eine Anmeldung mit Apple, Google oder GitHub | Der Server von IndexOne |
| In Personal oder einem Organisationsbereich speichern | Das Meeting oder die Notiz mit Aufnahme, Transkript, Notiz und Dateien | Ihr IndexOne-Konto |
| Ivy on the web | Aufnahmen und Fragen, für Transkript, Notiz und Antworten; für Study notes und Fragen zu Bildern auch ausgewählte Bilder oder Videoframes | Die Server von IndexOne und ihr KI-Modellanbieter |
| Claude Code oder Codex | Transkripte, Notizen und Fragen, vorher von persönlichen Angaben bereinigt | Anthropic (Claude Code) oder OpenAI (Codex), über das Programm auf Ihrem Mac |
| Local AI server auf einem anderen Rechner | Meeting-Text, vorher von persönlichen Angaben bereinigt | Nur die Adresse, die Sie eingegeben und bestätigt haben |
| Notizbilder | Bis zu vier Bilder pro Frage oder bis zu 36 Einzelbilder einer Bildschirmaufnahme pro Notiz | Claude Code |
| Bilder eines importierten Videos | Einzelbilder des Videos, gelesen, um bis zu 45 Screenshots in der Notiz zu platzieren, nur wenn Sie es für dieses Video erlauben | Claude Code oder Codex |
| Connectors | Ihre Suchanfrage, vorher von persönlichen Angaben bereinigt | Brave, Jira, Slack, Notion oder ClickUp |
| Plugins und Ivy-Skills | Ihre Anfrage, sie zu durchsuchen, zu installieren oder einzuschalten | Ihr IndexOne-Konto |
| Feedback | Ihr Bericht sowie der Screenshot, die Bilder und die technischen Angaben, die Sie angehängt lassen | Der Server von IndexOne |
| Fehlerberichte | Nur wenn Sie zustimmen: der Fehlertyp, die Stelle im Code, die App- und Systemversion, die Bildschirmvorlage und eine zufällige Berichtsnummer. Keine Meetings, Notizen, Fehlertexte, Konto- oder E-Mail-Angaben. Ausschalten unter Settings › Privacy & Security | Der Server von IndexOne |
| Modell-Downloads | Eine Download-Anfrage. Kein Meeting-Inhalt | Hugging Face |

### Persönliche und Organisationsbereiche

Der Bereichswechsler oben in der Seitenleiste zeigt **On this Mac**, **Personal** und Ihre Organisationen. On this Mac liegt nur auf Ihrem Mac. Personal und Organisationsbereiche liegen in Ihrem IndexOne-Konto, ihre Inhalte sind also auf den Servern von IndexOne gespeichert. Siehe [Organisationen](/docs/organizations/).

Personal und jede Organisation, der Sie angehören, behalten außerdem eine verschlüsselte Kopie auf diesem Mac. So öffnen sie sich auch ohne Netzwerkverbindung. Offline gemachte Änderungen werden gesendet, sobald Sie wieder online sind. Um eine Aufnahme aus ihrer Organisation herauszunehmen, wählen Sie im Menü des Meetings **Move to On this Mac**. Sie bleibt dann nur auf diesem Mac.

### Wo Cloud-Bereiche laufen

Wir hosten die Server und die Datenbank von IndexOne in der Europäischen Union (AWS, Schweden). Im Cloud-Standardmodus von Ivy geht der Text, der für eine Aufgabe nötig ist, an Anthropic, das ihn möglicherweise außerhalb des EWR verarbeitet. Für Study notes und für Fragen zu Bildern gehen auch ausgewählte Bilder oder Videoframes dorthin. Einzelheiten stehen in der [Datenschutzerklärung](https://app.index-one.io/legal/en/privacy-policy.html).

### Cloud-KI

Jeder Workspace hat eine KI-Einstellung unter Settings › AI Models › AI in this workspace. **Ivy on this Mac** und ein Local AI server auf diesem Mac behalten alles hier. Diese Auswahlmöglichkeiten senden Inhalte vom Mac weg:

- **Ivy on the web** (Personal und Organisationen): Aufnahmen gehen an die Server von IndexOne, die Transkript, Notiz und Antworten erstellen. Für Study notes und Fragen zu Bildern gehen auch ausgewählte Bilder oder Videoframes an den KI-Modellanbieter.
- **Claude Code** und **Codex**: Aufnahmen werden auf diesem Mac transkribiert. Transkript, Notizen und Fragen gehen über das Programm `claude` oder `codex` auf Ihrem Mac an Anthropic oder OpenAI. E-Mail-Adressen, Karten- und Kontonummern sowie Telefonnummern werden vorher entfernt, Namen ebenfalls, wenn Sie die Namensmaskierung einschalten.

Claude Code und Codex bleiben aus, bis Sie die Cloud-Verarbeitung einmal erlauben, in Settings › Privacy & Security › Cloud processing. Auch für Fragen an Ivy on the web brauchen Sie diese Erlaubnis. Was entfernt wird und wie Sie sehen, was gesendet wurde, lesen Sie unter [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).

### Local AI server

Ein Local AI server unter `localhost` auf diesem Mac behält alles hier. Ein Server unter einer anderen Adresse wird erst genutzt, nachdem Sie genau diese Adresse bestätigt haben. Er erhält dieselbe Schwärzung wie ein Cloud-Anbieter, und IndexOne kontaktiert nur die Adresse, die Sie eingegeben haben. Siehe [Local AI server](/docs/local-ai-server/).

### Connectors

Websuche, Jira, Slack, Notion und ClickUp unter Settings › Connectors sind standardmäßig aus. Jeder fragt einmalig nach Ihrer Einwilligung, bevor er etwas sendet, und sendet nur Ihre Suchanfrage, vorher geschwärzt, nie Ihre Notizen oder Transkripte. Ihre Schlüssel und Tokens bleiben im Schlüsselbund Ihres Macs.

### Plugins und Ivy-Skills

Zum Durchsuchen, Installieren und Einschalten von Plugins und Ivy-Skills brauchen Sie Ihr IndexOne-Konto. Einmal installiert, arbeiten Plugins weiter, wenn Ihr Mac offline ist. Siehe [Plugins](/docs/plugins/) und [Ivy-Skills](/docs/ivy-skills/).

### Feedback

**Send feedback** sendet Ihren Titel und Text an das IndexOne-Team. Ihre Notizen, Aufnahmen und Transkripte werden nie angehängt. Ein Screenshot des Fensters, von Ihnen hinzugefügte Bilder und technische Angaben (App- und Systemversion, der Bildschirm, auf dem Sie waren, die Sprache und ein eventueller Fehlercode) werden nur gesendet, wenn Sie sie im Bericht lassen. Ein Screenshot zeigt alles, was im Fenster zu sehen ist, prüfen Sie ihn also vor dem Senden. Siehe [Feedback](/docs/feedback/).

### Modell-Downloads

Modelle für Whisper, Ivy, Sprechererkennung, semantische Suche und Namensmaskierung werden von Hugging Face geladen, wenn Sie sie einrichten oder wenn eine Funktion eines zum ersten Mal braucht. Ein Download sendet keinen Meeting-Inhalt.

## Sehen, was gesendet wurde

Analytics hat ein Feld **What leaves this Mac**. Es zeigt für die letzten 7, 30 oder 90 Tage die Cloud-Aufrufe, die gesendeten Tokens, was vor dem Senden entfernt wurde, und jeden neueren Aufruf mit Ziel und Modell. Siehe [Graph und Analytics](/docs/graph-and-analytics/).
