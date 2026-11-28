---
title: Installation und Updates
description: Laden Sie das IndexOne-DMG herunter und prüfen Sie es, installieren Sie es, bleiben Sie per In-App-Update aktuell und ziehen Sie ohne Verluste auf einen neuen Mac um.
keywords: Installation, Download, DMG, SHA256, Prüfsumme, Update, Software-Update, Intel, Apple Silicon, neuer Mac, Umzug, wiederherstellen, Murmur
---

IndexOne wird als signiertes DMG geliefert und aktualisiert sich ab Version 3.8 selbst in der App. Diese Seite behandelt die erste Installation, Updates und den Umzug auf einen neuen Mac.

## Download

Laden Sie das neueste DMG und `SHA256SUMS.txt` von der [neuesten Version](https://github.com/monoone-dev/index-one-landing-page/releases/latest) herunter. Das DMG ist von Apple signiert und notarisiert.

IndexOne 3.31 läuft auf Macs mit Apple Silicon (M1 oder neuer) und macOS 13.4 oder neuer.

### Download prüfen

Legen Sie das DMG und `SHA256SUMS.txt` in denselben Ordner, öffnen Sie Terminal in diesem Ordner und führen Sie aus:

```
shasum -a 256 -c SHA256SUMS.txt
```

Die Zeile für das DMG muss auf `OK` enden. Ist das nicht der Fall, löschen Sie die Datei und laden Sie sie erneut herunter.

## Installation

1. Öffnen Sie das DMG. Es öffnet sich als Installationsfenster.
2. Ziehen Sie IndexOne auf Applications.
3. Öffnen Sie IndexOne aus Applications.

Der erste Start zeigt eine kurze Einrichtung. Sie wählen das Sprachmodell und die KI für On this Mac und können die Modelle von Ivy auf dem Gerät einschalten. [Ihre erste Aufnahme](/docs/first-recording/) führt Sie durch die Schritte.

## Updates

Ab 3.8 aktualisiert sich IndexOne in der App. Sie müssen nicht mehr jede Version von Hand herunterladen.

- **Settings › About › Software update** hat **Check for updates**. Gibt es eine neue Version, sagt es das, mit einem Link zu den Versionshinweisen.
- **Download** lädt das Update und prüft seine Signatur. Wenn „Signature verified. Ready to install.“ erscheint, wählen Sie **Install update**.
- Wenn das Update installiert ist, wählen Sie **Restart now** oder starten Sie später neu.

IndexOne sagt Ihnen auch, wenn ein Update empfohlen oder erforderlich ist.

Beenden Sie zuerst jede Aufnahme und Verarbeitung. IndexOne installiert und startet nicht neu, solange eine läuft.

IndexOne fragt außerdem einmal beim Start bei GitHub nach, ob es eine neuere Version gibt. Die Anfrage sendet keine Notizen, Meetings oder etwas, das Sie geschrieben haben, nennt aber die App und die Version, die Sie nutzen. Schalten Sie das mit **Check for updates on launch** in Settings › Privacy & Security aus. **Check for updates** in Settings › About funktioniert in beiden Fällen weiter.

> [!NOTE]
> Wenn Sie eine ältere Version als 3.8 nutzen, laden Sie das aktuelle DMG einmal von Hand herunter. Spätere Versionen kommen dann in der App.

### Intel-Macs

Ab 3.19 läuft IndexOne nur noch auf Apple Silicon (M1 oder neuer). Intel-Macs werden nicht mehr unterstützt. Version 3.18.0 war die letzte Version, die auf Intel-Macs lief. Das In-App-Update bietet neue Versionen nur auf einem unterstützten Mac an.

### Update von Murmur

Vor 3.0 hieß IndexOne Murmur. Wenn Sie noch Murmur.app haben, wird IndexOne daneben installiert und öffnet dieselbe Bibliothek: Notizen, Aufnahmen, Ordner, Einstellungen und Schlüssel im Schlüsselbund bleiben, wo sie sind. Die beiden Apps können nicht gleichzeitig laufen. Sobald IndexOne gestartet ist, können Sie Murmur.app löschen.

Eine ältere Bibliothek braucht möglicherweise außerdem eine einmalige **Ivy engine migration**. IndexOne zeigt dann einen Hinweis an, und die Migration finden Sie auch in Settings › About.

## Auf einen neuen Mac umziehen

Was mit umzieht, hängt davon ab, wo Ihre Arbeit liegt.

- **Personal und Organisationen** liegen in Ihrem IndexOne-Konto. Melden Sie sich auf dem neuen Mac an, dann öffnen sie sich dort, mit einer frischen Kopie auf diesem Mac.
- **On this Mac** liegt nur auf Ihrem bisherigen Mac. Ziehen Sie mit einem wiederherstellbaren Backup um.

So ziehen Sie On this Mac um:

1. Öffnen Sie auf Ihrem bisherigen Mac Settings › Backups und erstellen Sie ein Backup mit eingeschaltetem **Restorable in IndexOne**.
2. Kopieren Sie den Ordner `index-one.backup` auf den neuen Mac.
3. Öffnen Sie auf dem neuen Mac Settings › Imports › IndexOne backup und wählen Sie diesen Ordner. Ein wiederherstellbares Backup baut Ihre Spaces, Projekte, Ordner, Notizen und Meetings so auf, wie sie waren.
4. Behalten Sie die Bibliothek Ihres bisherigen Macs, bis Sie geprüft haben, dass alles angekommen ist.

> [!WARNING]
> Ein Backup lässt gesperrte Ordner, den Papierkorb, Aufgaben und mit Ihnen geteilte Elemente aus. Entfernen Sie die Sperre eines Ordners vor dem Backup, wenn er mit umziehen soll. Siehe [Backups](/docs/backups/).

Findet IndexOne eine verschlüsselte Bibliothek, deren Schlüssel es nicht lesen kann, was meist nach dem Kopieren einer Bibliothek auf einen neuen Mac passiert, weigert es sich, einen neuen Schlüssel zu erstellen. So wird kein Meeting unlesbar. Stellen Sie stattdessen wie oben aus einem Backup wieder her.
