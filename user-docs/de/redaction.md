---
title: Schwärzung und Cloud-Verarbeitung
description: Cloud-Verarbeitung erlauben oder stoppen, sehen, was IndexOne vor einer externen KI aus Text entfernt, und was Schwärzung nicht verbirgt.
keywords: schwärzung, redaction, cloud-verarbeitung, namensmaskierung, e-mail-adressen, telefonnummern, kartennummern, iban, claude code, codex, bilder, modellaufrufe
---

Wenn Sie eine KI außerhalb Ihres Mac nutzen, entfernt IndexOne zuerst bestimmte personenbezogene Angaben aus dem Text. Diese Seite zeigt, wie Sie diesen Datenverkehr erlauben oder stoppen und was die Schwärzung übersieht.

![Die Seite zur Verarbeitung mit der aktuellen KI, den Einstellungen zur Cloud-Verarbeitung und zu Bildern](shot:settings-ai "Einstellungen › Verarbeitung")

## Cloud-Verarbeitung erlauben oder stoppen

Claude Code und Codex laufen erst, wenn Sie die Cloud-Verarbeitung erlauben.

1. Öffnen Sie Einstellungen › Verarbeitung.
2. Wählen Sie neben **Wer den Text schreibt** die Option **Ändern** und wählen Sie eine KI.
3. Lesen Sie, wo Ihre Notizen liegen, was die KI erhält und was entfernt wird.
4. Wählen Sie **Erlauben und verwenden**.

Die Erlaubnis gilt für Claude Code und Codex an jedem Ort, der sie nutzt. Um sie zu widerrufen, wählen Sie unter **Cloud-Verarbeitung** die Option **Ausschalten**. Neue Notizen und Antworten können damit nicht erstellt werden, bis Sie es wieder erlauben. Sie können stattdessen zu **Ivy auf diesem Mac** wechseln.

**Ansehen** neben **Beispielanfrage** zeigt jederzeit den aktuellen Weg.

## Was immer entfernt wird

IndexOne sucht nach diesen Mustern und ersetzt sie vor dem Senden:

- E-Mail-Adressen
- Telefonnummern
- Kartennummern
- Kontonummern

Die echten Werte werden auf Ihrem Mac wieder in die Notiz oder Antwort eingesetzt. Datumsangaben und Beträge werden gesendet, weil eine Zusammenfassung sie braucht.

Das gilt für Claude Code, Codex, einen [eigenen KI-Server](/docs/local-ai-server/) auf einem anderen Computer und für Suchen in verbundenen Diensten. Mit Ivy auf diesem Mac wird nichts gesendet, also auch nichts entfernt.

Ivy im Web funktioniert anders: Ihre Aufnahmen gehen unverändert an IndexOne-Server. Siehe [Was Ihren Mac verlässt](/docs/data-flow/).

## Namen

> [!WARNING]
> In Version 3.42 lässt sich das Modell zur Namensmaskierung nicht herunterladen. Sie können die Namensmaskierung daher nicht zum ersten Mal einschalten. Rechnen Sie damit, dass Namen an eine externe KI gesendet werden. Darf ein Name Ihren Mac nicht verlassen, nutzen Sie Ivy auf diesem Mac.

Auf Macs, die das Modell schon haben, funktioniert die Namensmaskierung weiterhin. Sie findet Namen in polnischem und englischem Text und kann einige übersehen. Der Schalter ist **E-Mails und Namen vor dem Senden ausblenden** unter Einstellungen › Verarbeitung. E-Mail-Adressen werden entfernt, ob er an oder aus ist.

Auf diesen Macs pausiert die Maskierung während einer Aufnahme. Eine Frage, die Sie dann stellen, wird zurückgehalten. Wählen Sie **Ohne Namensmaskierung senden**, um sie trotzdem zu senden, oder behalten Sie sie bis zum Ende der Aufnahme.

## Bilder

Text in Bildern wird auf Ihrem Mac gelesen und mit dem Text der Notiz gesendet, nachdem dieselben Muster entfernt wurden.

Die Bilder selbst bleiben auf Ihrem Mac, es sei denn, Sie schalten **Notizbilder an das KI-Modell senden** ein, was mit Claude Code funktioniert, oder erlauben Bilder bei einem importierten Video. Nichts innerhalb eines Bildes kann maskiert werden, auch keine Gesichter, Handschrift oder Namen auf einer Folie.

## Prüfen, was entfernt wurde

Wechseln Sie zu **Auf diesem Mac** und öffnen Sie Einstellungen › Modellaufrufe. **Entfernte Muster** zeigt die Summe. **Details** neben einem Aufruf listet auf, wie viele E-Mail-Adressen, Telefonnummern, Karten und Namen entfernt wurden, und sagt, wenn Namen nicht maskiert wurden.

## Was die Schwärzung nicht kann

Schwärzung verbirgt Muster. Sie macht einen Text nicht anonym: Berufsbezeichnungen, Firmennamen, Projekte und die Geschichte selbst können jemanden weiterhin erkennbar machen. Auch eine ungewöhnliche Schreibweise einer Nummer kann durchrutschen. Halten Sie bei vertraulichen Meetings die Arbeit unter **Auf diesem Mac** mit Ivy auf diesem Mac.
