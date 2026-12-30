---
title: Import und Export
description: Notizen aus Notion, Obsidian, Apple Notes oder Markdown holen, Aufnahmen und Transkripte importieren und Kopien sichern oder verschieben.
keywords: import, export, notion, obsidian, apple notes, markdown, transkript, vtt, srt, video, aufnahme, backup, wiederherstellen, kopie speichern, archiv fürs web, pdf
---

Sie können Notizen, Transkripte und Aufnahmen hereinholen, Ihre Arbeit als Dateien sichern und zwischen Mac und Konto verschieben.

## Notizen aus einer anderen App importieren

Diese Schritte gelten für die Mac-App.

1. Öffnen Sie Einstellungen › Daten importieren.
2. Wählen Sie unter **Quelle** Notion, Obsidian, Apple Notes oder Markdown-Dateien.
3. Wählen Sie **Auswählen und scannen**. IndexOne zeigt, was neu ist und was es aktualisieren wird.
4. Wählen Sie den Ordner, in den importiert werden soll.
5. Starten Sie den Import. Brechen Sie auf halbem Weg ab, bleiben die bereits importierten Notizen erhalten.

![Importeinstellungen mit Quellenauswahl und Schaltfläche zum Scannen](shot:settings-imports "Einstellungen › Daten importieren")

Was Sie zu den Quellen wissen sollten:

- **Notion**: Exportieren Sie zuerst den ganzen Workspace aus Notion als **Markdown & CSV**, mit Ordnern für Unterseiten. Datenbanken werden übersprungen.
- **Obsidian**: Wählen Sie Ihren Vault-Ordner. IndexOne ändert dessen Dateien nicht.
- **Apple Notes**: macOS bittet Sie, den Zugriff zu erlauben.
- **Markdown-Dateien**: Jede `.md`-Datei im Ordner und in den Unterordnern wird gelesen, mit verknüpften PNG- und WebP-Bildern.

Ein Import ist eine einmalige Kopie. Spätere Änderungen in der anderen App folgen nicht. Ein gesperrter Ordner kann erst einen Import aufnehmen, wenn Sie ihn entsperren.

## Ein Transkript oder eine Aufnahme importieren

- **Transkript**: Wählen Sie **Erstellen** › **Transkript importieren** und eine `.vtt`-, `.srt`-, `.docx`- oder `.txt`-Datei. Prüfen Sie Titel, Datum und Sprecher, bevor Sie speichern.
- **Aufnahme**: Wählen Sie **Erstellen** › **Aufnahme laden** und eine MP4-, MOV- oder M4V-Datei, jeweils eine. IndexOne macht daraus ein Meeting, und Sie können Screenshots aus dem Video hinzufügen.

> [!IMPORTANT]
> In einem Konto werden Ton und Video einer importierten Aufnahme auf den Servern von IndexOne gespeichert. Vorher bestätigen Sie, dass Sie die Aufnahme verwenden dürfen.

## Eine Kopie Ihrer Arbeit sichern

1. Öffnen Sie auf dem Mac Einstellungen › Kopien und Export.
2. Wählen Sie ein Format: **Markdown + Struktur**, **Nur Markdown** oder **Archiv fürs Web**.
3. Wählen Sie **Kopie speichern**.

Die Kopie enthält nicht den Papierkorb, Aufgaben, Materialien anderer Personen und geschützte Ordner. Wie Sie Kopien anlegen, die sich wiederherstellen lassen, steht unter [Backups](/docs/backups/).

Zum Wiederherstellen öffnen Sie Einstellungen › Daten importieren und wählen als Quelle **IndexOne-Backup**.

## Ein Meeting oder eine Notiz exportieren

Wählen Sie in einem Meeting ⋯ › **Exportieren** und was gespeichert werden soll. Je nach Meeting stehen Markdown, PDF, Ton oder Video mit Ton zur Wahl.

Bei einer Notiz in Ihrem Konto öffnen Sie ⋯ › Mehr › **Markdown sichern …**.

Exportierte Dateien liegen außerhalb des Schutzes der App, auch außerhalb jeder Sperre, die Sie gesetzt haben.

## Arbeit vom Mac in Ihr Konto verschieben

1. Wählen Sie in Einstellungen › Kopien und Export **Archiv fürs Web** und dann **Kopie speichern**.
2. Wählen Sie die Ordner und dann **Datei speichern…**.
3. Öffnen Sie in Ihrem Konto im Web Einstellungen › Daten importieren, wählen Sie als Quelle **Archiv vom Mac** und die Datei.

Das Archiv enthält Notizen mit ihrem Verlauf und Meetings mit Transkript und Ivy-Notiz. Es enthält keinen Ton, keine Bildschirmaufnahmen, keine Aufgaben, keine Projekte und kein Ivy-Gedächtnis. Gesperrte Ordner und Meetings ohne Transkript bleiben auf Ihrem Mac.

## Arbeit aus dem Web auf den Mac holen

1. Wechseln Sie im Web zu dem Ort, den Sie kopieren wollen, und öffnen Sie Einstellungen › Kopien und Export. Wählen Sie unter **Export vom Server** zuerst **Vorbereiten** und dann **Herunterladen**. Eine Organisation können nur Inhaber und Admins herunterladen.
2. Öffnen Sie auf dem Mac Einstellungen › Daten importieren und wählen Sie als Quelle **Archiv aus dem Web**.
3. Wählen Sie **Auswählen und scannen** und dann einen Ordner.

Aus jedem Space wird ein Ordner. Bereits importierte Elemente werden übersprungen. Ton kommt mit, wenn das Web ihn noch hat.

## Verwandte Seiten

- [Speicher](/docs/storage/)
- [Was Ihren Mac verlässt](/docs/data-flow/)
