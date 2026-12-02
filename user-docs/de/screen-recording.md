---
title: Das Plugin Screen recording
description: Nehmen Sie Ihren Bildschirm zusammen mit einem Meeting auf, wählen Sie Bildschirm, Fenster oder App, spielen Sie ihn synchron zum Transkript ab und legen Sie Schlüsselbilder in die Notiz.
keywords: Bildschirmaufnahme, Plugin, Stimme und Bildschirm, Quellenauswahl, IndexOne ausblenden, Tab Recording, Player, Video speichern, Bildschirme in KI-Notizen, Einzelbilder, Auflösung, Bildrate, macOS 14, screen recording
---

Das kostenlose Plugin Screen recording nimmt Ihren Bildschirm zusammen mit Ihrer Stimme auf. Das Video wird synchron zum Transkript abgespielt, und einige Schlüsselbilder können in die Notiz kommen. Bis Sie das Plugin installieren, sind die Bedienelemente für die Bildschirmaufnahme ausgeblendet. Die Bildschirmaufnahme auf einem Mac ist kostenlos; zum Speichern von Bildschirmaufnahmen in der Cloud brauchen Sie Personal oder Team.

## Installieren

1. Melden Sie sich in Ihrem IndexOne-Konto an. Plugins brauchen ein Konto. Einmal installiert, arbeiten sie weiter, wenn Ihr Mac offline ist.
2. Öffnen Sie **Plugins** in der linken Leiste und wählen Sie **Screen recording**.
3. Wählen Sie **Install** und bestimmen Sie, wo es wirken soll: On this Mac, Personal oder eine Organisation. Das Plugin wirkt nur an den Orten, an denen Sie es installieren, und jeder Ort hat eigene Einstellungen. Nur die Admins einer Organisation können es für diese Organisation installieren.

Wie Plugins allgemein funktionieren, lesen Sie unter [Plugins](/docs/plugins/).

> [!NOTE]
> Die Bildschirmaufnahme auf dem Mac braucht macOS 14 oder neuer. Unter macOS 13 zeigt die Option „Voice + screen needs macOS 14 or later.“ Beim ersten Mal bittet macOS Sie, IndexOne unter Screen & System Audio Recording zu erlauben. Die Quellenauswahl hat eine Schaltfläche, die die richtige Stelle in den Systemeinstellungen öffnet.

## Nur Stimme oder Stimme + Bildschirm

Wählen Sie auf dem Bildschirm Record und in der Aufnahmeleiste, was aufgenommen wird:

- **Voice**: Ihr Mikrofon und das Systemaudio, wie gewohnt.
- **Voice + screen**: dasselbe, plus der Bildschirm.

Den Standard für neue Aufnahmen legen Sie in den Einstellungen des Plugins fest.

## Eine Quelle wählen

Bei Voice + screen öffnet sich eine Quellenauswahl. Ihre Tabs listen Ihre Bildschirme (**Entire screen**), einzelne Fenster (**Window**) von jedem Schreibtisch und Apps (**App**) auf, mit Live-Vorschaubildern und einem Suchfeld. Sie merkt sich die zuletzt genutzte Quelle.

Ein Fenster, das minimiert, verborgen oder auf einem anderen Schreibtisch ist, wird entsprechend gekennzeichnet. Kann macOS es nicht erfassen, nimmt IndexOne nur Ihre Stimme auf und sagt es Ihnen.

Während Sie aufnehmen, können Sie:

- **Hide screen**: das Bild eine Weile nicht aufnehmen. Ihre Stimme wird weiter aufgenommen.
- **Change source**: zu einem anderen Bildschirm, Fenster oder einer anderen App wechseln. Ihre Stimme wird ohne Unterbrechung weiter aufgenommen.

### IndexOne aus Aufnahmen ausblenden

Wenn Sie einen ganzen Bildschirm aufnehmen, bestimmt **Hide IndexOne from recordings** (im Tab Entire screen der Auswahl und in den Einstellungen des Plugins), ob das IndexOne-Hauptfenster im Video erscheint. Es ist standardmäßig an. Schalten Sie es aus, wenn Sie IndexOne selbst aufnehmen möchten. Die Aufnahmeleiste und andere Einblendungen von IndexOne werden nie aufgenommen. Der Schalter wirkt sofort, auch während einer Aufnahme.

## Abspielen

Ein Meeting mit Bildschirmaufnahme hat einen Tab **Recording**. Der Player spielt das Bildschirmvideo synchron zum Audio ab, und die Zeitleiste hat eine Spur **Screen**: Klicken Sie darauf, um zu einem Moment zu springen. Schraffierte Teile der Spur zeigen, wo der Bildschirm verborgen war und nur Ihre Stimme aufgenommen wurde.

Sie können den Player andocken, zu einem kleinen Mini-Player verkleinern, als Bild-im-Bild oder im Vollbild zeigen oder schließen.

Um eine Kopie zu behalten, wählen Sie im Menü More des Meetings **Save video…**. Es speichert das Bildschirmvideo zusammen mit dem Audio des Meetings.

## Bildschirme in Ihren Notizen

Hat ein Meeting eine Bildschirmaufnahme, wählt IndexOne die Momente aus, in denen der Bildschirm wichtig war, und fügt einige Einzelbilder daraus als Bilder in die Notiz ein.

Der Schalter heißt **Screens in AI notes** und liegt in den Einstellungen des Plugins unter **All your devices**. Er ist standardmäßig an und wird in Ihrem Konto gespeichert.

> [!NOTE]
> Auf Ihrem Mac wird der Text in jedem Einzelbild gelesen und als Text verwendet. Die Bilder selbst gehen nur dann an die KI, wenn Sie **Allow sending images** wählen, und nur Claude Code erhält sie, bis zu 36 Einzelbilder pro Meeting-Notiz. Codex und Ivy on this Mac erhalten den erkannten Text. Gesichter, Handschrift und alles andere, was auf einem Bild sichtbar ist, lassen sich nicht wie Text maskieren. Jedes Senden wird in Analytics unter What leaves this Mac aufgelistet. Siehe [Schwärzung](/docs/redaction/).

## Einstellungen

Öffnen Sie Settings und wählen Sie unter Plugins **Screen recording**. Die Einstellungen unter **This Mac** bleiben auf diesem Gerät:

| Einstellung | Optionen |
| --- | --- |
| Default mode | Voice oder Voice + screen |
| Quality | 1080p oder 720p, jeweils mit der Größe pro Stunde |
| Frame rate | 15 fps oder 30 fps, jeweils mit der Größe pro Stunde |
| Hide IndexOne from recordings | An oder aus |

Die Seite zeigt außerdem, wie viele Stunden Bildschirm ungefähr in Ihren freien Speicher passen und ob macOS IndexOne erlaubt, Ihren Bildschirm aufzunehmen.

## Speicher und gesperrte Ordner

Bildschirmvideos bleiben wie Audio auf Ihrem Mac. In einem gesperrten Ordner werden sie zusammen mit der Zeitleiste der Fenstertitel verschlüsselt.

Bildschirmvideo zählt zum Speicherlimit in Settings › Storage. Wenn IndexOne dort Platz freigibt, entfernt es zuerst das Bildschirmvideo der ältesten Aufnahmen und danach ihr Audio. Notizen und Transkripte bleiben erhalten, und das Meeting sagt, dass das Video zum Platzsparen entfernt wurde. Siehe [Speicher](/docs/storage/).
