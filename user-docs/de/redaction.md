---
title: Schwärzung und Cloud-Verarbeitung
description: Was IndexOne aus Text entfernt, bevor er an Claude Code, Codex oder einen KI-Server im Netzwerk geht, wie die Namensmaskierung funktioniert und wie Sie sehen, was gesendet wurde.
keywords: Schwärzung, Redaktion, Cloud-Verarbeitung, Einwilligung, Namensmaskierung, E-Mail-Adressen, Telefonnummern, Kartennummern, Claude Code, Codex, was den Mac verlässt, redaction
---

Bevor Text an eine Cloud-KI geht, entfernt IndexOne persönliche Angaben daraus und setzt sie danach in Ihren Notizen wieder ein. Nichts geht an Claude Code oder Codex, bevor Sie die Cloud-Verarbeitung einmal erlauben, und jeder Aufruf wird in Analytics aufgelistet.


Zu Cloud-Tarifen und Kontingenten siehe [Tarife und Abrechnung](/docs/plans-and-billing/). Standard-Cloud-Inhalte werden auf Servern gespeichert und verarbeitet, die für den Betreiber lesbar sind, nicht Ende-zu-Ende-verschlüsselt. Lokale Sperren auf dem Mac ändern diese Grenze nicht. Musterbasierte Maskierung ist keine vollständige Anonymisierung.

## Wann die Schwärzung greift

Die Schwärzung läuft auf diesem Mac, bevor Text gesendet wird an:

- **Claude Code**, über das Programm `claude` auf Ihrem Mac, das ihn an Anthropic sendet;
- **Codex**, über das Programm `codex` auf Ihrem Mac, das ihn an OpenAI sendet;
- einen **Local AI server** unter einer Adresse, die nicht auf diesem Mac liegt.

Sie umfasst Transkripte, Notizen, Ihre Fragen, das Glossar und den Kontext, der mitgesendet wird. Connector-Suchen (Websuche, Jira, Slack, Notion, ClickUp) senden nur Ihre Suchanfrage, auf dieselbe Weise geschwärzt.

**Ivy on this Mac** und ein Local AI server auf diesem Mac behalten alles hier, es muss also nichts entfernt werden. **Ivy on the web** funktioniert anders: Ihre Aufnahmen gehen an die Server von IndexOne, die Transkript und Notiz erstellen. Siehe [Was Ihren Mac verlässt](/docs/data-flow/).

## Was entfernt wird

IndexOne ersetzt Folgendes durch Platzhalter, bevor der Text hinausgeht:

- E-Mail-Adressen;
- Kartennummern und Bankkontonummern;
- Telefonnummern.

Kommt die Antwort oder Notiz zurück, setzt IndexOne die echten Werte wieder ein, sodass Ihre Notizen normal zu lesen sind.

Daten und Beträge bleiben erhalten, eine Notiz sagt also weiterhin, wann etwas fällig ist und was es kostet.

## Namensmaskierung

Standardmäßig werden Namen von Personen **nicht** entfernt. Mustererkennung findet Namen nicht zuverlässig. Ohne Namensmaskierung verlassen sie den Mac also mit dem Transkript.

Um auch Namen zu maskieren, öffnen Sie Settings › Privacy & Security und wählen **Turn on name masking (download model)**. IndexOne lädt einmalig ein kleines Modell herunter. Der Download sendet keinen Meeting-Inhalt. Das Modell läuft auf diesem Mac und ersetzt Namen von Personen, auf Polnisch und Englisch, bevor Text hinausgeht. Ist es bereit, zeigt die Seite **Name masking on**.

![Die Einstellungsseite Privacy & Security mit den Bereichen zu dem, was vor dem Verlassen des Textes entfernt wird, und zur Cloud-Verarbeitung](shot:settings-privacy "Was entfernt wird, bevor Text hinausgeht, Namensmaskierung und Cloud-Verarbeitung")

### Während einer Aufnahme

Das Modell zur Namensmaskierung kann nicht laufen, während Sie aufnehmen. Fragen Sie während einer Aufnahme eine Cloud-KI etwas, sendet IndexOne die Frage nicht und sagt das. Sie können nach der Aufnahme erneut fragen oder für diese eine Frage **Send without name masking** wählen. Ein solcher Aufruf wird in Analytics mit **Names not masked** markiert.

## Erlaubnis zur Cloud-Verarbeitung

Claude Code und Codex bleiben aus, bis Sie die Cloud-Verarbeitung einmal erlauben. Wählen Sie **Allow cloud processing** in Settings › Privacy & Security › Cloud processing oder in der Abfrage, die IndexOne beim ersten Mal zeigt, wenn eine Cloud-KI gebraucht wird. Die Seite zeigt danach **Cloud processing allowed**. Auch Fragen an Ivy on the web brauchen diese Erlaubnis.

Sie können Ivy on this Mac weiter ganz ohne Cloud nutzen.

### Cloud-Verarbeitung beenden

IndexOne 3.19 hat keinen Schalter, um die Erlaubnis zurückzunehmen. Um das Senden von Text an eine Cloud-KI zu beenden, wählen Sie für jeden Workspace, der Claude Code, Codex oder Ivy on the web nutzt, in Settings › AI Models › AI in this workspace **Ivy on this Mac**. Siehe [KI-Modelle](/docs/ai-models/).

Eine Anfrage, die bereits unterwegs ist, kann trotzdem noch abgeschlossen werden.

## Bilder in Notizen

IndexOne liest den Text in Bildern Ihrer Notizen auf diesem Mac. Dieser Text reist wie der übrige Text mit der Notiz und wird auf dieselbe Weise geschwärzt.

Die Bilder selbst bleiben auf diesem Mac, es sei denn, Sie schalten in Settings › Privacy & Security › Images in notes **Send note images to the AI model** ein. Es ist standardmäßig aus. Ist es an, gehen Bilder an Claude Code:

- in Ask bis zu vier Bilder aus den Notizen, zu denen Sie fragen, als kleinere Kopien ohne Metadaten;
- in Meeting-Notizen bis zu 36 Einzelbilder aus der Bildschirmaufnahme des Meetings.

Gesichter, Handschrift und alles andere, was auf einem Bild sichtbar ist, lassen sich nicht wie Text maskieren. Codex und Ivy on this Mac erhalten nur den Text, der auf diesem Mac erkannt wurde.

## Automatisches Ablegen

Wenn eine Cloud-KI eine Notiz für Sie ablegt, erhält sie Ihre Anweisung, den Titel des Elements, bis zu drei Labels, seinen Monat und seine Art sowie Ihre Ordnernamen. Sie erhält nie Transkripte, vollständige Notizen oder Audio.

## Sehen, was gesendet wurde

Analytics hat ein Feld **What leaves this Mac**. Für die letzten 7, 30 oder 90 Tage zeigt es:

- **Cloud calls** und **Tokens sent**;
- wie viele E-Mail-Adressen, Telefonnummern, Karten und Namen entfernt wurden;
- Tokens **By model** und **By day**;
- **Recent calls**, mit Ziel, Workspace, Modell, eventuell gesendeten Bildern und der Markierung **Names not masked**.

Das Feld erfasst Anzahlen, Größen und Ziele, nie den Text, der gesendet wurde. Siehe [Graph und Analytics](/docs/graph-and-analytics/).
