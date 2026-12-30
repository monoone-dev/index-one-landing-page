---
title: IndexOne installieren und aktualisieren
description: IndexOne auf dem Mac installieren, den Download prüfen, die App aktuell halten und Notizen und Meetings vom alten auf einen neuen Mac übertragen.
keywords: installieren, download, dmg, prüfsumme, update, version prüfen, neustart, pflichtupdate, neuer mac, umzug, backup, wiederherstellen, apple silicon
---

Diese Seite zeigt, wie Sie IndexOne installieren, aktuell halten und Ihre Arbeit auf einen neuen Mac übertragen. Sie brauchen einen Mac mit Apple-Chip (M1 oder neuer) und macOS 13.4 oder neuer. Für Macs mit Intel-Prozessor gibt es keine Version.

## Installieren

1. Laden Sie die `.dmg`-Datei aus dem [neuesten Release](https://github.com/monoone-dev/index-one-landing-page/releases/latest) herunter.
2. Öffnen Sie die Datei und ziehen Sie IndexOne in Ihren Ordner **Programme**.
3. Öffnen Sie IndexOne aus dem Ordner **Programme**.
4. Folgen Sie der Einrichtung. Siehe [Ihre erste Aufnahme](/docs/first-recording/).

### Den Download prüfen

Dieser Schritt ist optional. Jedes Release enthält eine Datei namens `SHA256SUMS.txt`. Speichern Sie sie im selben Ordner wie die `.dmg`, öffnen Sie Terminal in diesem Ordner und führen Sie aus:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

Die Zeile für die `.dmg` sollte mit `OK` enden. Wenn nicht, löschen Sie die Datei und laden Sie sie erneut herunter.

## Aktualisieren

1. Öffnen Sie Einstellungen › Updates.
2. Wählen Sie **Version prüfen**.
3. Wenn es eine neuere Version gibt, wählen Sie **Herunterladen**. IndexOne prüft die Signatur der Datei.
4. Wählen Sie **Update installieren**.
5. Wählen Sie **Jetzt neu starten**, wenn Sie bereit sind.

Beenden Sie vorher jede Aufnahme und Verarbeitung. Solange eine läuft, installiert IndexOne nichts und startet nicht neu. Was sich geändert hat, lesen Sie über **Was ist neu?** auf derselben Seite.

### Beim Start prüfen

Öffnen Sie Einstellungen › Updates › **Mehr** und nutzen Sie **Beim Start nach Updates suchen**. Ist die Option an, fragt IndexOne bei jedem Start einmal bei GitHub nach, ob es eine neue Version gibt. Die Anfrage nennt die App und ihre Version. Sie enthält keine Ihrer Inhalte.

### Wenn IndexOne ein Update verlangt

Manchmal meldet ein Streifen am oberen Rand, dass eine neue Version verfügbar ist. Wählen Sie **Aktualisieren und neu starten**, um alles in einem Schritt zu erledigen.

Wenn Ihre Version nicht mehr mit IndexOne funktioniert, sehen Sie **IndexOne aktualisieren, um fortzufahren**. Wählen Sie auch dort **Aktualisieren und neu starten**. Ihre Notizen bleiben auf Ihrem Mac. Eine laufende Aufnahme wird nicht unterbrochen: Die Meldung wartet, bis Sie sie beenden.

Wenn das Update fehlschlägt, laden Sie die neueste Version herunter und installieren Sie sie über die alte.

## Auf einen neuen Mac umziehen

Arbeit in **Persönlich** und in Organisationen liegt in Ihrem Konto. Melden Sie sich auf dem neuen Mac an, um sie zu sehen. Für Arbeit unter **Auf diesem Mac** erstellen Sie eine Kopie und stellen sie wieder her.

Auf dem alten Mac:

1. Öffnen Sie Einstellungen › Kopien und Export.
2. Wählen Sie einen Ordner, den Sie auf den neuen Mac bringen können, zum Beispiel auf einer externen Festplatte.
3. Stellen Sie als Format **Markdown + Struktur** ein. Die anderen Formate können Ihre Ordner nicht wiederherstellen.
4. Wählen Sie **Kopie speichern**.

Auf dem neuen Mac:

1. Installieren Sie IndexOne und durchlaufen Sie die Einrichtung.
2. Öffnen Sie Einstellungen › Daten importieren und wählen Sie **IndexOne-Backup**.
3. Wählen Sie **Auswählen und scannen** und suchen Sie den Ordner mit der Kopie aus.
4. Prüfen Sie die Zusammenfassung und starten Sie dann die Wiederherstellung.

> [!WARNING]
> Die Kopie enthält keine Ton- und Bildschirmaufnahmen, keine Aufgaben, keinen Papierkorb und keine geschützten Ordner. Exportieren Sie vorher die Aufnahmen, die Sie behalten wollen, und entfernen Sie den Schutz von den Ordnern, die Sie mitnehmen möchten. Prüfen Sie den neuen Mac, bevor Sie den alten löschen.

Mehr über Kopien und Formate steht unter [Backups](/docs/backups/).

## Die Einrichtung erneut durchlaufen

Um die Einrichtung vom ersten Start noch einmal durchzugehen, öffnen Sie Einstellungen › Updates › **Mehr** und wählen Sie **Einrichtung erneut starten**.
