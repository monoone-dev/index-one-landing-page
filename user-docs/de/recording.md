---
title: Ein Meeting aufnehmen
description: Aufnahme am Mac oder im Web starten, steuern und beenden, Ton und Speicherort wählen, später verarbeiten und abgebrochene wiederherstellen.
keywords: aufnahme, meeting aufnehmen, mikrofon, systemaudio, live-untertitel, aufnahmeleiste, später verarbeiten, warteschlange, wiederherstellen, sprecher, zeitlimit, recording
---

Nehmen Sie einen Call oder ein Gespräch im Raum auf, und IndexOne macht daraus ein Transkript und eine Notiz. Diese Seite behandelt den Start, was Sie während des Meetings tun können und was danach passiert.

## Eine Aufnahme starten

1. Wählen Sie **Meeting aufnehmen** in der Seitenleiste.
2. Prüfen Sie die Zeile unter dem Titel. Sie zeigt das Mikrofon, ob andere Teilnehmende aufgenommen werden und wo das Meeting gespeichert wird. Wählen Sie sie, um etwas davon zu ändern.
3. Sagen Sie allen, dass Sie aufnehmen. Kreuzen Sie dann **Die Teilnehmenden wissen von der Aufnahme und wer Zugriff erhält.** an.
4. Wählen Sie **Aufnahme starten**.

Auf diesem Bildschirm kreuzen Sie das Feld bei jeder Aufnahme an. Die schwebende Leiste, die Menüleiste und `⌘R` auf anderen Seiten starten ohne dieses Feld. Informieren Sie die Personen also, bevor Sie sie nutzen. Bei der ersten Aufnahme bittet IndexOne Sie außerdem zu bestätigen, dass Sie die Personen informieren.

![Der Aufnahmebildschirm mit dem Bestätigungsfeld, der Schaltfläche zum Starten und dem Abschnitt für weitere Optionen](shot:record-setup "Prüfen Sie Ton und Speicherort, bevor Sie starten")

## Diese Aufnahme einrichten

Wählen Sie **Mehr** auf dem Aufnahmebildschirm, um Folgendes zu ändern:

- **Ton:** das Mikrofon und für die anderen Teilnehmenden **Systemaudio** oder **Aus**.
- **Speichern:** der Ort und der Ordner. Wählen Sie **Ändern**, um einen anderen zu wählen.
- **Verarbeitung:** wer die Notiz schreibt. Die Wahl gehört zu dem Ort, an dem Sie speichern. Siehe [Ihre KI wählen](/docs/ai-models/).
- **Name des Meetings:** optional.
- **Ivy-Notizen:** die Sprache der Notiz. Siehe [Sprachen](/docs/languages/).

Um auch das Bild aufzunehmen, fügen Sie das Plugin [Bildschirmaufnahme](/docs/screen-recording/) hinzu.

### Die anderen Teilnehmenden aufnehmen

IndexOne nimmt Ihr Mikrofon als **Ich** auf und den Ton Ihres Mac als **Andere**. Für Letzteres braucht es in macOS die Berechtigung **Bildschirm- & Systemaudioaufnahme**. Fehlt sie, wählen Sie auf dem Aufnahmebildschirm **Zugriff in macOS erlauben**.

Tragen Sie Kopfhörer. Ohne sie nimmt Ihr Mikrofon auch die anderen Stimmen auf.

## Während des Meetings

Eine rote Leiste oben zeigt die Zeit, **Mikrofon** zum Stummschalten Ihres Mikrofons und **Beenden**. Sie bleibt, wenn Sie andere Seiten öffnen. **Zurück zur Aufnahme** bringt Sie zurück.

Auf der Aufnahmeseite können Sie:

- in **Meine Notizen** schreiben,
- mit **Lesezeichen hinzufügen** die aktuelle Zeit in Ihre Notizen setzen,
- mit **Ivy fragen** nach dem bisherigen Verlauf des Meetings fragen,
- **Live-Untertitel** lesen. Den vollständigen Text sehen Sie über **⋯** › **Alle Untertitel zeigen**.

![Die Aufnahmeseite mit der roten Aufnahmeleiste oben, Live-Untertiteln und einem Feld für eigene Notizen](shot:record-ivy "Während der Aufnahme Notizen schreiben und Ivy fragen")

Auf dem Mac gibt es keine Pause. Schalten Sie das Mikrofon stumm oder beenden Sie die Aufnahme. Stummschalten stoppt nicht den Ton der anderen Teilnehmenden.

Untertitel, Notizen und **Ivy fragen** auf dieser Seite sind nicht verfügbar, wenn die Aufnahme auf IndexOne-Servern verarbeitet wird. Das Transkript erhalten Sie nach dem Meeting.

## Die schwebende Leiste nutzen

Drücken Sie in jeder App `⌘⇧R`, um eine kleine Aufnahmeleiste ein- oder auszublenden, die über Ihrem Call bleibt. Sie enthält die Zeitanzeige, das Mikrofon und **Beenden**. Auch das IndexOne-Symbol in der Menüleiste kann eine Aufnahme starten und stoppen.

## Beenden

Wählen Sie **Beenden**. IndexOne sichert die Aufnahme, schreibt das Transkript und danach die Notiz. Wählen Sie **Gesichertes Meeting öffnen**, um dorthin zu gelangen. Sofern Sie keinen Ordner gewählt haben, liegt ein auf diesem Mac aufgenommenes Meeting unter Eingang › Meetings. Siehe [Meetings](/docs/meetings/).

### Später verarbeiten

Wenn Sie zu einer anderen Zeit verarbeiten wollen, wählen Sie statt **Beenden** die Option **⋯** › **Später verarbeiten**. In der schwebenden Leiste öffnen Sie den Pfeil neben **Beenden** und wählen **Beenden · später verarbeiten**.

Die Aufnahme wartet auf Ihrem Mac. Um sie zu verarbeiten, öffnen Sie **Aktivität** und dann **Verarbeitungswarteschlange öffnen**. Markieren Sie die Aufnahmen und wählen Sie **Starten**. **Aus Warteschlange entfernen** behält die Aufnahme unter **Meetings**.

Diese Option gibt es nicht für Aufnahmen, die auf IndexOne-Servern verarbeitet werden.

## Zeitlimits auf dem Mac

| Wo gespeichert oder verarbeitet | Längste Aufnahme |
| --- | --- |
| Auf diesem Mac | 4 Stunden |
| Auf IndexOne-Servern verarbeitet | 2 Stunden |
| Eine Organisation | 2 Stunden |

IndexOne warnt Sie 10 Minuten vor dem Limit. Dann stoppt es und erstellt die Notiz. Wenig freier Speicher in Ihrem Konto kann die Zeit verkürzen.

## Die Standardwerte ändern

Öffnen Sie Einstellungen › Ton und Sprecher.

- **Prüfen** testet Mikrofon und Systemaudio.
- **Gesprochene Sprache** und **Modell auf dem Mac** steuern das Transkript.
- **Stimmen in der Aufnahme unterscheiden** trennt die anderen Sprecher. Die Option ist standardmäßig an.
- **Stimmen über Meetings hinweg merken** ist experimentell und standardmäßig aus. Es speichert Stimmabdrücke anderer Personen auf Ihrem Mac. **Alle Stimmen vergessen** entfernt sie.
- **Bei erkannter Sprache starten** beginnt eine Aufnahme, wenn Sie „start recording“ sagen. Die Option ist standardmäßig aus und hört auf Ihrem Mac zu.
- **Kopie in hoher Qualität behalten** speichert besseren Ton und verdoppelt etwa die Größe der Audiodatei.

## Im Browser aufnehmen

IndexOne im Web kann ebenfalls aufnehmen, und dort können Sie pausieren und fortsetzen. Um den Ton Ihres Computers mit aufzunehmen, nutzen Sie Chrome oder Edge. Lange Aufnahmen werden alle 2 Stunden in Teile zerlegt.

## Wenn etwas schiefgeht

- **„Das Mikrofon ist blockiert“:** Wählen Sie **Zugriff in macOS erlauben**.
- **„Das Mikrofon ist nicht angeschlossen“:** Wählen Sie **Anderes wählen**.
- **Speicher ist voll:** Geben Sie Speicher frei oder speichern Sie diese Aufnahme auf Ihrem Mac.
- **Die App wurde während der Aufnahme geschlossen:** Öffnen Sie **Aktivität** und suchen Sie **Wiederherstellbare Aufnahmen**. Wählen Sie **Wiederherstellen…** oder **WAV sichern**, um nur den Ton zu behalten.
