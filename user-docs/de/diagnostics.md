---
title: Entwicklermodus und Diagnose
description: Schalten Sie den Entwicklermodus ein, um das App-Protokoll von IndexOne zu lesen und zu filtern, und speichern Sie ein Diagnosepaket, wenn Sie ein Problem untersuchen möchten.
keywords: Entwicklermodus, Protokolle, App-Protokoll, Diagnosepaket, Debug, Absturz, Fehlersuche, Aufbewahrung, vorherige Sitzung, im Finder zeigen, developer mode, logs
---

Der Entwicklermodus ist standardmäßig aus. Schalten Sie ihn ein, wenn etwas schiefgelaufen ist und Sie sehen möchten, was die App tatsächlich getan hat. Er ändert nichts daran, wie IndexOne aufnimmt, transkribiert oder Notizen schreibt.

## Entwicklermodus einschalten

Schalten Sie in Settings › Developer **Developer mode** ein. In der Seitenleiste erscheint eine Gruppe **Developer mode** mit dem App-Protokoll. Alternativ wählen Sie in der Zeile **Logs** derselben Seite **Open logs**.

## Das App-Protokoll

Das Protokoll ist eine lesbare Liste dessen, was IndexOne während des Betriebs getan hat: Phasen, Zahlen und Fehler. Es enthält IDs und Phasennamen, nie den Text Ihrer Notizen, den Text von Transkripten, Titel oder Schlüssel.

- Wechseln Sie zwischen der Sitzung **Current** und der Sitzung **Previous**. IndexOne behält das Protokoll der vorherigen Sitzung, damit sich ein Absturz nach dem Neustart nachlesen lässt, einschließlich der letzten Worte eines abgestürzten Durchlaufs.
- Filtern Sie nach Stufe (**All**, **Errors**, **Warnings**, **Info**, **Debug**) oder nach Nachrichtentext.
- Klicken Sie auf eine Zeile, um den ganzen Eintrag zu sehen, mit Zeit, Stufe, Ziel, Nachricht und Rohtext, sowie **Copy entry**.
- Nutzen Sie **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** oder **Clear**.

## Wie lange das Protokoll aufbewahrt wird

Das Protokoll liegt nur auf diesem Mac. Die Protokollansicht zeigt die letzten 24 Stunden. Ältere Einträge bleiben nur in der Protokolldatei. Die Datei selbst verwirft Einträge, die älter als sieben Tage sind, und wird nie größer als 16 MB, je nachdem, welche Grenze zuerst erreicht wird. Eine lange oder gesprächige Sitzung kann also die Festplatte nicht füllen.

## Das Diagnosepaket

**Save diagnostics bundle** auf der Protokollseite schreibt eine Textdatei neben die Protokolle. **Reveal in Finder** öffnet diesen Ordner. Sie enthält:

- die App-Version, das Betriebssystem und die Chip-Architektur
- die Protokolleinstellungen
- die Dateinamen der Sprachmodelle auf dem Datenträger
- die Protokolleinträge der aktuellen und der vorherigen Sitzung

Es liest nur Protokolle und Modelldateinamen, nie Ihre Notizen, Aufnahmen oder Transkripte. Es kann trotzdem Dateipfade von Ihrem Mac enthalten, und diese können Ihren macOS-Benutzernamen enthalten.

> [!WARNING]
> Hängen Sie das Diagnosepaket nicht an ein öffentliches Issue oder eine öffentliche Diskussion an. Beschreiben Sie dort das Problem oder nutzen Sie [Send feedback](/docs/feedback/). Braucht das Team das Paket, fragt es privat danach.

Die Datei bleibt auf Ihrem Mac. Sie verlässt ihn nur, wenn Sie sie senden.
