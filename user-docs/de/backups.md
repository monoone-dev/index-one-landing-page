---
title: Backups und Health Check
description: Sichern Sie alles auf diesem Mac als reines Markdown, stellen Sie es auf diesem oder einem neuen Mac wieder her und prüfen Sie, ob IndexOne vollständig arbeitet.
keywords: Backup, Backups, Sicherung, wiederherstellen, Restorable in IndexOne, Markdown, Front Matter, index-one.backup, neuer Mac, Health Check, Berechtigungen, Modelle, verschlüsselte Datenbank
---

Settings › Backups bewahrt eine vollständige, lesbare Kopie Ihrer Daten als reine Markdown-Dateien auf. Settings › Health Check zeigt auf einen Blick, ob alles funktioniert, was IndexOne braucht.

## Alles sichern

Wählen Sie in Settings › Backups **Create backup** und bestimmen Sie einen Ordner. IndexOne legt darin einen Ordner `index-one.backup` an. Jedes Backup ist ein neuer Ordner mit Datum, frühere Backups werden also nie überschrieben.

Ein Backup enthält:

- **Meetings**: jede Meeting-Notiz mit dem vollständigen Transkript.
- **Notes**: Ihre Notizen und Dokumente in ihrer Ordnerstruktur.
- **Images**: jedes Bild, verlinkt von den Notizen, die es verwenden.

Alles wird als reine `.md`-Dateien geschrieben, mit dem YAML-Front-Matter der Notiz und `[[wikilinks]]` zwischen den Notizen. Sie können es also in jeder Markdown-App öffnen.

Der Papierkorb, Aufgaben und mit Ihnen geteilte Elemente sind nicht enthalten. Gesperrte Ordner bleiben immer außen vor, auch wenn Sie sie für die aktuelle Sitzung entsperrt haben.

IndexOne zeigt den Fortschritt an, solange es läuft. Danach nennt es die Zahl der Dateien und den Speicherort, mit **Show in Finder**. **Your backups** listet Ihre früheren Backups auf.

### Restorable in IndexOne

Lassen Sie **Restorable in IndexOne** eingeschaltet, damit sich das Backup wiederherstellen lässt. Es fügt eine Datei `index-one-backup.json` hinzu, die Ihre Spaces, Projekte, Ordner, Notizen und Meetings samt Transkripten festhält. Ohne sie enthält das Backup nur die `.md`-Dateien: in jeder App lesbar, aber beim Import kommen die Notizen ohne Ihre Workspace-Struktur und ohne Meetings zurück.

## Ein Backup wiederherstellen

Öffnen Sie Settings › Imports und wählen Sie **Restore an IndexOne backup**. Wählen Sie den Ordner `index-one.backup` (es wird das neueste Backup darin verwendet) oder einen einzelnen Ordner mit Datum darin. Sie sehen, was passieren wird, bevor etwas geschrieben wird.

- Ein Backup, das mit eingeschaltetem **Restorable in IndexOne** erstellt wurde, baut Ihre Spaces, Projekte, Ordner und Meetings genau so wieder auf, mit allen Transkripten an ihrem Platz. Ordner, die hier bereits mit demselben Namen existieren, werden weiterverwendet, es entstehen also keine Duplikate.
- Jedes andere Backup kommt in einem neuen Ordner **Restored from backup** zurück: Notizen landen in ihren Workspace-Ordnern, Meeting-Notizen und Transkripte in einem Ordner **Meetings**, und Bilder werden wieder zugeordnet. Nichts, was Sie bereits haben, wird überschrieben.

Weitere Importquellen finden Sie unter [Import und Export](/docs/imports-and-export/).

### Auf einen neuen Mac umziehen

Ihre Bibliothek ist mit einem Schlüssel verschlüsselt, der auf Ihrem Mac liegt. Für den Umzug auf einen neuen Mac erstellen Sie auf dem alten Mac ein Backup mit eingeschaltetem **Restorable in IndexOne**. Stellen Sie es dann auf dem neuen Mac über Settings › Imports wieder her. Behalten Sie die Bibliothek des alten Macs, bis Sie die des neuen geprüft haben.

Findet IndexOne eine verschlüsselte Bibliothek, deren Schlüssel es nicht lesen kann, erstellt es keinen neuen Schlüssel. So wird kein Meeting unlesbar. Stattdessen erklärt es diese Schritte.

## Health Check

Settings › Health Check läuft beim Öffnen und noch einmal, wenn Sie **Run again** wählen. Eine Zusammenfassung oben sagt, ob alles Wichtige verbunden ist, ob etwas Ihre Aufmerksamkeit braucht oder ob etwas Wichtiges nicht funktioniert. Die Prüfungen sind gruppiert in **Needs attention**, **Working** und **Optional**.

Geprüft werden:

- die verschlüsselte Datenbank und ihre Integrität
- die Schlüssel der Ivy-Engine
- der KI-Anbieter für Notizen
- die Verbindung für andere Apps (der [lokale MCP-Server](/docs/mcp/))
- Ihre Kontoanmeldung
- Zugriff auf das Mikrofon, die Bildschirm- und Systemaudioaufnahme und den Kalender
- das Spracherkennungsmodell, das Ivy-Modell auf dem Gerät, das Modell für die semantische Suche und das Modell zur Namensmaskierung

Installierte Plugins können eigene Prüfungen hinzufügen. Das Plugin Screen recording prüft seine Berechtigung.

Die meisten Zeilen bieten eine Lösung an. Bei einer fehlenden Berechtigung gibt es **Allow** oder **Open System Settings**. Bei einem fehlenden Modell oder einer fehlenden Einstellung öffnet eine Schaltfläche den passenden Bereich in den Einstellungen. Findet die Datenbankprüfung ein Problem, bittet sie Sie, zuerst ein Backup zu erstellen, bevor sich etwas ändert.
