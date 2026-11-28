---
title: Das Sperrmodell
description: Wie IndexOne Ihre Bibliothek verschlüsselt, wie ein gesperrter Ordner einen zweiten Schlüssel ergänzt und was ein gesperrter Eintrag zeigt oder verbirgt.
keywords: sperrmodell, verschlüsselung, gesperrter ordner, geschützt, schlüsselbund, touch id, sqlcipher, aes-256-gcm, bildschirmfreigabe, verborgen
---

Alles in On this Mac ist im Ruhezustand verschlüsselt. Ein gesperrter Workspace, Ordner, eine gesperrte Notiz oder ein gesperrtes Meeting fügt eine zweite Ebene mit eigenem Schlüssel hinzu, den nur Touch ID oder Ihr Mac-Passwort freigibt. Diese Seite erklärt beide Ebenen und was ein gesperrter Eintrag noch zeigt.

![Die Seitenleiste mit einem gesperrten Workspace namens Personal, der nur seinen Namen und eine Schaltfläche Unlock zeigt](shot:spaces-locked "Ein gesperrter Workspace zeigt seinen Namen und sonst nichts")

## Zwei Ebenen der Verschlüsselung

**Die Bibliothek.** IndexOne speichert Ihre Bibliothek in einer Datenbank, die mit SQLCipher verschlüsselt ist. Ihr Schlüssel liegt im Schlüsselbund Ihres Macs und wird beim Start von IndexOne ohne Touch-ID-Abfrage gelesen.

**Gesperrte Einträge.** Wenn Sie einen Workspace, Ordner, eine Notiz oder ein Meeting schützen, wird dessen Inhalt mit AES-256-GCM erneut verschlüsselt, mit einem Schlüssel für diesen Ordner oder Eintrag. Dieser Schlüssel ist selbst durch einen Schlüssel in Ihrem Schlüsselbund geschützt, den nur Touch ID oder Ihr Mac-Passwort freigibt. Wie Sie Einträge schützen und entsperren, steht unter [App-Sperre und Touch ID](/docs/app-lock/).

Jedes verschlüsselte Teil ist an den Ordner und das Meeting gebunden, zu dem es gehört. Es lässt sich daher nicht an einen anderen Ort verschieben und dort lesen.

## Was in einem gesperrten Eintrag verschlüsselt ist

- Notizen und ihr Text.
- Meeting-Transkripte und Zeitleisten.
- Aufgenommenes Audio.
- Bildschirmvideo mit seiner Zeitleiste der Fenstertitel, falls Sie Ihren Bildschirm aufgenommen haben.
- Dateien und Bilder, die an Notizen angehängt sind.

Bevor IndexOne die lesbare Kopie entfernt, entschlüsselt es das gerade Geschriebene und prüft, ob es übereinstimmt. Stürzt der Mac beim Sperren ab, geht Ihr Inhalt nicht verloren.

## Was ein gesperrter Eintrag zeigt

- Ein gesperrter Workspace oder Ordner zeigt in der Seitenleiste seinen Namen und sonst nichts. Beim Öffnen steht, dass er gesperrt ist, mit der Option **Unlock**.
- Eine gesperrte Notiz oder ein gesperrtes Meeting erscheint als **Protected** statt mit dem Titel, und ein geöffneter Tab blendet seinen Titel ebenfalls aus.
- Tags von Meetings in einem gesperrten Ordner bleiben verborgen, bis Sie ihn entsperren.
- Der Papierkorb nennt, wie viele seiner Einträge zu einem gesperrten Ordner gehören, aber nicht, was sie sind.

## Was bis zum Entsperren verborgen bleibt

Solange ein Eintrag gesperrt ist, bleibt sein Inhalt außen vor bei:

- Suche und Ask;
- Ivy;
- dem Graphen sowie den Personen und Themen, die IndexOne findet;
- KI-Apps, die über den lokalen MCP-Server verbunden sind;
- Backups. Gesperrte Ordner fehlen immer in einem Backup, auch wenn sie für diese Sitzung entsperrt sind.

IndexOne schreibt keine Notizen in einen gesperrten Ordner. Eine Aufnahme, deren Ordner gesperrt ist, wartet mit der Verarbeitung, bis Sie ihn entsperren.

## Entsperren gilt für diese Sitzung

Das Entsperren entschlüsselt den Eintrag nur für diese Sitzung. Er wird wieder gesperrt, wenn Sie ihn von Hand sperren, nach der Inaktivitätszeit, die Sie gewählt haben, wenn die App sperrt und wenn Sie das Fenster schließen oder IndexOne beenden. Beim Sperren werden die lesbaren Kopien entfernt. Der verschlüsselte Inhalt darunter bleibt unverändert.

Erkennt IndexOne, dass eine Bildschirmfreigabe begonnen hat, sperrt es jeden entsperrten Ordner und Eintrag wieder, damit ein geteilter Bildschirm sie nicht zeigt.

## Wenn ein Schlüssel verloren geht

Lässt sich der Schlüssel eines gesperrten Ordners nicht lesen, bietet der Ordner **Can't unlock? Reset this folder…**. Das Zurücksetzen löscht die gesperrten Notizen, Transkripte und Audiodateien des Ordners dauerhaft, und IndexOne führt es nur aus, wenn der Schlüssel wirklich nicht wiederhergestellt werden kann.

Beim Umzug auf einen neuen Mac wandert der Schlüssel der Bibliothek nicht mit. Erstellen Sie auf Ihrem bisherigen Mac in Settings › Backups ein Backup mit eingeschaltetem **Restorable in IndexOne** und stellen Sie es auf dem neuen Mac unter Settings › Imports wieder her. Siehe [Backups](/docs/backups/).

## Wo das Sperrmodell gilt

Sperren und Schutz gelten für On this Mac. Personal und Organisations-Spaces werden in Ihrem IndexOne-Konto gespeichert, und dort wird festgelegt, wer sie öffnen kann. Ihre Kopie auf diesem Mac ist verschlüsselt. Siehe [Was Ihren Mac verlässt](/docs/data-flow/).
