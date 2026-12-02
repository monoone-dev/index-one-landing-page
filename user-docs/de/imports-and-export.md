---
title: Import und Export
description: Notizen aus Notion, Obsidian, Apple Notes oder Markdown holen, Transkripte und Videos importieren, Ordner ins Web bringen, Markdown oder PDF exportieren.
keywords: import, transkript, video, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, backup, wiederherstellen, indexone im web, indexone.tar, export, pdf, umziehen
---

Settings › Imports übernimmt Notizen aus anderen Apps und tauscht Ordner zwischen Ihrem Mac und IndexOne im Web aus. Ein Meeting kann die App außerdem als Markdown oder PDF verlassen.

![Settings › Imports mit dem Abschnitt IndexOne on the web und dem Abschnitt Import from another app, Notion ausgewählt](shot:settings-imports "Settings › Imports")

## Aus einer anderen App importieren

Jeder Import aus einer anderen App läuft auf Ihrem Mac. Es wird nichts hochgeladen. Wählen Sie links eine Quelle:

| Quelle | Was zu tun ist |
| --- | --- |
| Notion | Nutzen Sie in Notion Settings › Workspace › General › Export all workspace content, Format **Markdown & CSV**, mit eingeschaltetem **Create folders for subpages**. Wählen Sie dann **Choose export .zip…** für das Archiv, das Notion Ihnen per E-Mail schickt, oder **Choose unpacked folder…**. |
| Obsidian | Wählen Sie den Vault-Ordner. `[[wikilinks]]` und Front Matter sind bereits das Format, das IndexOne verwendet, daher wird nichts umgeschrieben. Die `.obsidian`-Einstellungen und `.trash` werden übersprungen. |
| Apple Notes | Wählen Sie **Read my Notes**. Notes hat keinen Export, daher fragt IndexOne die App direkt ab. macOS bittet beim ersten Mal um Ihre Erlaubnis. |
| Markdown files | Wählen Sie einen beliebigen Ordner mit `.md`-Dateien. Jede `.md`-Datei darin, auch in Unterordnern, wird zu einer Notiz. PNG- und WebP-Bilder, auf die die Notizen verweisen, werden mitgenommen. |
| Meeting transcript | Siehe unten. |
| IndexOne backup | Stellt ein Backup wieder her, das in Settings › Backups erstellt wurde. Siehe unten. |

### Vor dem Import prüfen

Jeder Import wird geplant, bevor etwas geschrieben wird. **What this will do** zeigt, wie viele neue Notizen angelegt werden, wie viele **already here — will update** sind und welche Anhänge mitkommen. Unter **Import into** wählen Sie, wohin die Notizen kommen, und mit **Mirror the source tree** behalten Sie die ursprüngliche Ordnerstruktur bei. Wählen Sie dann **Import** (bei einem Backup **Restore**).

Ein erneuter Import erzeugt keine Duplikate: Bereits importierte Notizen werden aktualisiert. Wenn Sie einen Import abbrechen, bleibt das bisher Importierte erhalten, und ein erneuter Lauf holt den Rest nach. IndexOne schreibt nicht in einen gesperrten Ordner. Entsperren Sie ihn zuerst.

Importierte Notizen sind ganz normale Notizen: in einem Ordner abgelegt, durchsuchbar, verlinkbar und Teil dessen, was Ivy lesen kann.

### Ein Meeting-Transkript importieren

Wenn Sie ein Transkript, aber keine Aufnahme haben, kann IndexOne daraus ein Meeting machen. Es liest Transkripte, die aus Teams, Zoom oder Google Meet exportiert wurden, Untertiteldateien (`.vtt` oder `.srt`) und reinen Text.

1. Wählen Sie in Settings › Imports den Transkript-Import und die Datei.
2. Geben Sie das Datum des Meetings ein. Fehlt es, zeigt IndexOne unter dem Feld einen Fehler.
3. Wählen Sie einen Ordner, oder lassen Sie das Meeting unsortiert.

IndexOne öffnet das neue Meeting mit Zeitstempeln und Sprechern und schreibt dann die Notiz.

### Ein IndexOne-Backup wiederherstellen

Wählen Sie den Ordner `index-one.backup` (das neueste Backup darin wird verwendet) oder einen datierten Ordner darin.

- Ein Backup, das mit eingeschaltetem **Restorable in IndexOne** erstellt wurde, baut Ihre Spaces, Projekte, Ordner, Notizen und Meetings genau so wieder auf, wie sie waren. Bereits vorhandene Ordner mit demselben Namen werden wiederverwendet, daher entstehen keine Duplikate.
- Jedes andere Backup bringt die Notizen in einen neuen Ordner **Restored from backup** zurück, mit Meeting-Notizen und Transkripten in einem Ordner **Meetings** und neu angehängten Bildern. So wird nichts überschrieben, was Sie bereits haben.

So ziehen Sie auch mit On this Mac auf einen neuen Mac um. Siehe [Installation und Updates](/docs/install-and-updates/#moving-to-a-new-mac) und [Backups](/docs/backups/).

## Ein Video importieren

Auf dem Mac und im Web wird ein MP4- oder MOV-Video zu einer Notiz mit Transkript, Zusammenfassung und Screenshots aus dem ganzen Video. Wählen Sie einen Screenshot, und der Player springt zu diesem Moment.

- **Auf dem Mac** ziehen Sie das Video auf die Liste der Meetings. In On this Mac verarbeitet IndexOne das Video auf Ihrem Mac. Für jedes Video legen Sie fest, ob Claude Code oder Codex seine Bilder ansehen darf. IndexOne liest die Einzelbilder in zwei Durchgängen, ignoriert ins Bild eingebrannte Untertitel und platziert bis zu 45 Screenshots in der Notiz.
- **Im Web** nutzen Sie die Import-Schaltfläche, ziehen die Datei hinein oder importieren sie in eine geöffnete Notiz. Das Video wird in Ihren Bereich hochgeladen und auf den Servern von IndexOne verarbeitet. Eine Verarbeitungsleiste zeigt den Import auf jedem Bildschirm, bis er fertig ist.

Mit eingeschaltetem Plugin [Study notes](/docs/plugins/) kann aus einem Video auch eine Lernnotiz mit Kapiteln, Wiederholungsfragen und Diagrammen werden.

## IndexOne im Web

Der Abschnitt **IndexOne on the web** verschiebt Ordner zwischen Ihrem Mac und app.index-one.io.

### Zu IndexOne im Web kopieren

1. Wählen Sie **Export for the web…** und die Ordner, die kopiert werden sollen.
2. Wählen Sie **Save file…**. IndexOne speichert sie als eine `.indexone.tar`-Datei. Alles bleibt auch auf Ihrem Mac.
3. Öffnen Sie auf app.index-one.io Settings › Imports, wählen Sie **Import from IndexOne desktop** und die Datei.

Die Datei enthält Ihre Notizen mit ihrem Verlauf und Ihre Meetings mit Transkript und KI-Notiz. Audio- und Bildschirmaufnahmen bleiben auf Ihrem Mac. Aufgaben, Projekte und Ivys Gedächtnis sind nicht enthalten.

### Aus IndexOne im Web importieren

1. Laden Sie einen Export von app.index-one.io herunter.
2. Wählen Sie in Settings › Imports unter **Import from IndexOne on the web** die Option **Choose file…** und öffnen Sie die Datei.
3. IndexOne prüft die gesamte Datei und zeigt, was jeder Space enthält und wie viel davon Sie schon haben. Wählen Sie für jeden Space einen neuen oder einen vorhandenen Ordner.
4. Jeder Space wird zu einem Ordner auf Ihrem Mac. Bereits importierte Einträge werden übersprungen.

Der Import bringt Notizen, Meetings mit Transkript und KI-Notiz sowie hochgeladene Dokumente. Audio kommt mit, wenn es im Web noch vorhanden ist. IndexOne lehnt eine beschädigte oder veränderte Datei ab, bevor es etwas schreibt, und ein gesperrter Ordner kann keinen Import aufnehmen.

## Ein Meeting oder Ihre Notizen exportieren

Ein Meeting kann IndexOne auch einzeln verlassen. Im **More**-Menü des Meetings:

- **Copy Markdown** kopiert die Notiz in die Zwischenablage.
- **Save Markdown…** speichert sie als `.md`-Datei.
- **Save as PDF** speichert sie als PDF.

Um alle Notizen auf einmal zu exportieren, erstellen Sie ein Backup: Es schreibt Notizen, Meeting-Notizen und Transkripte als einfache `.md`-Dateien in einen Ordner Ihrer Wahl. Siehe [Backups](/docs/backups/).
