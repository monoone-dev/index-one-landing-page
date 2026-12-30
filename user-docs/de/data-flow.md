---
title: Was Ihren Mac verlässt
description: Was IndexOne auf dem Mac behält, was es standardmäßig sendet, wie Sie jeden Punkt abschalten und was nur auf Ihren Wunsch den Mac verlässt.
keywords: datenschutz, datenfluss, netzwerk, update-prüfung, nutzungsstatistiken, fehlerberichte, telemetrie, cloud-verarbeitung, konto, offline, modellaufrufe, privacy
---

Auf dieser Seite entscheiden Sie, was IndexOne senden darf: was auf Ihrem Mac bleibt, was standardmäßig hinausgeht und was Ihren Mac erst verlässt, wenn Sie es wählen.

## Was auf diesem Mac bleibt

Arbeiten Sie unter **Auf diesem Mac** und schreibt **Ivy auf diesem Mac** den Text, werden Ihre Inhalte auf Ihrem Computer erstellt und aufbewahrt:

- Ton- und Bildschirmaufnahmen
- Transkripte, erstellt von einem Sprachmodell auf Ihrem Mac
- Notizen, Aufgaben, Erinnerungen, Personen und Themen
- Fragen an Ivy, ihre Antworten und der Suchindex
- Verschlüsselungsschlüssel, die im macOS-Schlüsselbund liegen

Dafür brauchen Sie kein Konto. Sind die Modelle heruntergeladen, funktioniert es ohne Netzwerkverbindung.

## Was IndexOne standardmäßig sendet

Keine dieser Nachrichten enthält Meetings, Notizen, Transkripte oder Dateinamen.

| Was | Was darin steht | So schalten Sie es ab |
| --- | --- | --- |
| Update-Prüfung, einmal bei jedem Start | Eine Anfrage an GitHub nach der neuesten Version, mit Name und Version der App | Einstellungen › Updates › Mehr › **Beim Start nach Updates suchen** |
| Versionsprüfung, beim Start und dann jede Stunde | Ihre App-Version, an IndexOne gesendet, um zu erfahren, ob sie noch unterstützt wird | Derselbe Schalter, falls auf diesem Mac noch kein Konto genutzt wurde |
| Nutzungsstatistiken, höchstens einmal am Tag | Eine zufällige Installations-ID, App-Version, macOS-Version, Prozessortyp, Systemsprache und Region | Einstellungen › Problem melden › **Nutzungsstatistiken senden** |
| Hilfsmodelle für Sprache, beim ersten Mal, wenn eine Aufnahme sie braucht | Eine Download-Anfrage an Hugging Face | Einstellungen › Ton und Sprecher › **Stille überspringen** und **Stimmen in der Aufnahme unterscheiden**, vor Ihrer ersten Aufnahme |

Wurde auf diesem Mac ein Konto genutzt, läuft die Versionsprüfung auch bei ausgeschaltetem Schalter. Nutzungsstatistiken werden ohne Ihr Konto gesendet.

## Was nur auf Ihren Wunsch hinausgeht

### Berichte an IndexOne

- **Fehlerberichte.** IndexOne fragt einmal, ob Sie sie senden wollen. Stimmen Sie zu, enthält ein Bericht Fehlertyp und -code, die Stelle im Code der App, App- und macOS-Version, die Zeit, die Art des Bildschirms und eine zufällige Berichts-ID. Fehlertext, Ihre Inhalte und Ihr Konto lässt er weg. Ändern Sie das unter Einstellungen › Problem melden › **Fehlerberichte senden**.
- **Feedback.** Ein Bericht, den Sie schreiben, geht an IndexOne mit den Bildern und technischen Details, die Sie angehängt lassen. IndexOne prüft danach, ob es Antworten gibt. Siehe [Hilfe erhalten](/docs/diagnostics/).

### Ihr Konto

- **Beim Anmelden** werden Ihre Anmeldedaten an IndexOne gesendet, oder die Anmeldung läuft über Apple, Google oder GitHub.
- **Persönlich** und Organisationen speichern ihre Inhalte auf IndexOne-Servern: Notizen, Transkripte und Aufnahmen. Dazu gehören auch Meetings, die auf Ihrem Mac transkribiert wurden. Eine verschlüsselte Kopie bleibt auf dem Mac, damit Sie sie offline öffnen können.
- **Ivy im Web** sendet Ihre Aufnahmen unverändert und Ihre Fragen an IndexOne-Server. Diese erstellen Transkript, Notiz und Antworten mit Hilfe externer KI-Anbieter.
- Solange Sie angemeldet sind, kontaktiert IndexOne regelmäßig seine Server, um zu synchronisieren, Ihren Plan zu prüfen und nach Antworten auf Ihre Meldungen zu suchen.

> [!IMPORTANT]
> Inhalte in **Persönlich** und in Organisationen sind nicht Ende-zu-Ende-verschlüsselt. IndexOne kann sie als Betreiber auf seinen Servern lesen. Sperren auf Ihrem Mac ändern daran nichts.

Die [Datenschutzerklärung](https://app.index-one.io/legal/en/privacy-policy.html) nennt die Anbieter, die Serverstandorte und wie lange Daten aufbewahrt werden.

### KI außerhalb dieses Mac

IndexOne entfernt zuerst E-Mail-Adressen, Telefonnummern, Kartennummern und Kontonummern aus dem Text. Bilder gehen unverändert hinaus. Namen bleiben stehen, sofern nicht die Namensmaskierung auf Ihrem Mac funktioniert. Siehe [Schwärzung und Cloud-Verarbeitung](/docs/redaction/).

| Was Sie einschalten | Was gesendet wird | Wohin |
| --- | --- | --- |
| Claude Code | Transkripte, Fragen und die Passagen, die Ivy findet | Anthropic |
| Codex | Derselbe Text | OpenAI |
| Lokaler KI-Server auf einem anderen Computer | Derselbe Text, nie Bilder | Die von Ihnen bestätigte Adresse |
| **Notizbilder an das KI-Modell senden** | Bis zu vier Notizbilder mit einer Frage oder bis zu 36 Standbilder einer Bildschirmaufnahme mit einem Meeting | Anthropic, über Claude Code |
| Bilder aus einem importierten Video | Standbilder dieses einen Videos; IndexOne fragt jedes Mal | Anthropic oder OpenAI |
| **Regeln, dann das Modell fragen** bei der automatischen Ablage | Ihre Anweisung, Titel, Ordnernamen, Monat und Art jedes Elements, bis zu drei Labels (Personen, Themen, Tags) und die erste Zeile einer Notiz ohne Titel | Die KI, die Sie nutzen |

Claude Code und Codex bleiben aus, bis Sie die Cloud-Verarbeitung erlauben. Um sie zu stoppen, wählen Sie unter **Cloud-Verarbeitung** in Einstellungen › Verarbeitung die Option **Ausschalten**. Ein lokaler KI-Server auf diesem Mac sendet nichts hinaus.

### Dienste und andere Apps

- **Verbundene Dienste** sind aus, bis Sie jedem zustimmen. Brave-Websuche, Jira, Slack und Notion erhalten eine Suchanfrage, aus der dieselben Angaben entfernt sind. Bei ClickUp liest IndexOne kürzlich aktualisierte Aufgaben und sendet keine Anfrage.
- **MCP-Server, die Sie hinzufügen,** erhalten Ivys Anfragen, nachdem Sie zugestimmt haben.
- **Meine Agenten** lässt KI-Apps auf diesem Mac Ihre Notizen lesen. Die Verbindung bleibt auf dem Mac, aber die App, die eine Notiz liest, kann sie an ihren eigenen Anbieter senden. Siehe [KI-Apps über MCP verbinden](/docs/mcp/).
- **Plugins und Ivy-Skills** aus dem Online-Katalog werden über Ihr Konto geladen.
- **Sprach-, Ivy- und Suchmodelle** kommen von Hugging Face, wenn Sie sie herunterladen.

## Prüfen, was an KI gesendet wurde

1. Wechseln Sie zu **Auf diesem Mac**.
2. Öffnen Sie Einstellungen › Modellaufrufe.
3. Wählen Sie die letzten 7, 30 oder 90 Tage.
4. Wählen Sie unter **Letzte Aufrufe** die Option **Details**, um Ziel, Modell, Zeit und die Zahl der entfernten Angaben zu sehen.

Die Liste hält Aufrufe fest, nicht den Text darin.
