---
title: Sprachen und Übersetzung
description: Wählen Sie die Sprache Ihrer Notizen, übersetzen Sie Notiz, Transkript und Live-Untertitel eines Meetings und nutzen Sie das Languages-Plugin samt Glossar.
keywords: sprachen, übersetzung, übersetzen, notizsprache, zweite sprache, mit original vergleichen, live-übersetzung, transkriptübersetzung, glossar, languages-plugin, mehrsprachig
---

IndexOne kann Ihre Notizen in der Sprache schreiben, die Sie wählen, egal in welcher Sprache das Meeting war, und Notiz und Transkript eines Meetings nachträglich übersetzen. Das Original wird nie verändert. Live-Untertitel lassen sich während der Aufnahme übersetzen. Das Languages-Plugin fügt jeder Notiz eine zweite Kopie, jedem Meeting eine Sprachschaltfläche und ein Glossar hinzu.

## Die Sprache Ihrer Notizen

Settings › Notes › **Notes language** legt fest, in welcher Sprache Ivy Notizen schreibt:

- **Auto — match the meeting**: Die gesamte Notiz, auch die Überschriften, wird in der Sprache geschrieben, die im Meeting gesprochen wurde.
- Eine Sprache: Jede Notiz wird in dieser Sprache geschrieben, egal was gesprochen wurde.

Diese Einstellung gibt es auch ohne das Plugin. Die Transkription behält die Sprache, die sie erkannt hat, oder die, die Sie unter Settings › Transcription festgelegt haben.

Settings › Notes hat außerdem ein **Workspace glossary**: eine Schreibweise pro Zeile, optional mit Aliasen nach einem Gleichheitszeichen, damit Namen in jeder Notiz gleich ausfallen.

## Ein Meeting übersetzen

Jedes Meeting mit einer Notiz oder einem Transkript lässt sich ins Englische, Polnische, Deutsche, Spanische, Französische, Italienische, Portugiesische, Ukrainische, Niederländische, Chinesische oder Japanische übersetzen.

1. Öffnen Sie die Notiz oder das Transkript des Meetings.
2. Wählen Sie in der Übersetzungsleiste eine Sprache und dann **Translate**.
3. Wenn die Übersetzung fertig ist, wechselt ein Schalter zwischen **Original** und jeder Übersetzung.

- Übersetzungen sind schreibgeschützt. Wechseln Sie zu Original, um die Notiz zu bearbeiten.
- In einem übersetzten Transkript legt **Show original** unter jede übersetzte Zeile die Originalzeile.
- Ändert sich das Original, wird seine Übersetzung mit **Outdated** markiert. **Re-translate** bringt sie auf den neuesten Stand.
- Jede Sprache lässt sich einzeln mit der Papierkorb-Schaltfläche löschen.
- Übersetzungen werden beim Meeting gespeichert und mit seinem Ordner gesperrt und entsperrt.

Die Übersetzung nutzt die KI, die für den Workspace unter Settings › AI Models gewählt ist, mit denselben Datenschutzeinstellungen und derselben Schwärzung wie bei Notizen.

## Live-Übersetzung

Öffnen Sie während einer Aufnahme das Menü **Translate** oben im Panel Live transcript und wählen Sie eine Sprache. Jede Untertitelzeile erhält darunter ihre Übersetzung. Wählen Sie **Translate: Off**, um aufzuhören.

Mit einer KI auf dem Gerät kann die Live-Übersetzung nicht parallel zu den Live-Untertiteln laufen. IndexOne sagt das dann, und stattdessen wird das endgültige Transkript übersetzt, nachdem Sie die Aufnahme beendet haben.

## Das Languages-Plugin

Das kostenlose Languages-Plugin funktioniert auf dem Mac und im Web, für Sie selbst oder für eine ganze Organisation. Installieren Sie es über **Plugins** in der linken Leiste. Sie müssen angemeldet sein. Siehe [Plugins](/docs/plugins/).

Seine Einstellungen finden Sie in Settings unter Plugins › Languages:

| Einstellung | Was sie bewirkt |
| --- | --- |
| Notes language | Dieselbe Einstellung wie unter Settings › Notes. |
| Also write every note in | Eine zweite Kopie jeder Notiz, die gleichzeitig in einer anderen Sprache geschrieben wird. Wählen Sie None, um sie auszuschalten. |
| Quick languages | Die Sprachen, die beim Übersetzen zuerst aufgelistet werden. |
| Translate the transcript too | Jede Transkriptzeile erhält ihre Übersetzung, mit dem Original daneben. |
| Glossary | Namen und Begriffe, die Ivy unverändert lässt oder so übersetzt, wie Sie es festlegen. |

### Pro Aufnahme

Der Aufnahme-Bildschirm erhält eine Zeile **Note language**. Sie legt die Sprache der Notiz für diese eine Aufnahme fest und zeigt, was Sie normalerweise verwenden.

### In einem Meeting

Das Plugin fügt der Notiz eine Sprachschaltfläche hinzu:

- **Read in** listet das Original und jede Sprache auf, die das Meeting hat, einschließlich Ihrer zweiten Kopie.
- **Translate to another language…** übersetzt das Meeting später. Die neue Sprache wird der Schaltfläche hinzugefügt, und Sie können auch das Transkript übersetzen.
- **Compare with original** zeigt eine Übersetzung und das Original nebeneinander.

Ein Banner über einer übersetzten Notiz nennt die Sprache, aus der übersetzt wurde. Eine Übersetzung folgt den Änderungen am Original und aktualisiert sich, wenn es sich ändert.

### Glossar

Mit **Add term** fügen Sie einen Namen oder Begriff hinzu. Für jeden legen Sie fest, ob er unverändert bleibt (**Never translate**) oder welches Wort in einer Sprache verwendet wird. Übersetzungen zeigen „glossary applied“, wenn der Eintrag verwendet wurde.

### In einer Organisation

Inhaber und Admins legen die Sprachen für die ganze Organisation in deren Einstellungen fest:

- **Notes language** ersetzt innerhalb der Organisation die eigene Einstellung der Mitglieder. Mitglieder sehen in ihren eigenen Einstellungen „Notes in (language) — set by (organization)“.
- **Also write every note in** fügt der ganzen Organisation eine zweite Kopie hinzu.
- **Members can translate for themselves** bestimmt, ob Mitglieder eigene Übersetzungen hinzufügen können.
- Die Organisation kann ein eigenes Glossar führen, das zusammen mit Ihrem verwendet wird.

## Verwandte Seiten

- [Aufnahme und Transkription](/docs/recording/)
- [KI-Modelle](/docs/ai-models/)
- [Schwärzung](/docs/redaction/)
