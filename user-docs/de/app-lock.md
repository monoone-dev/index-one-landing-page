---
title: App und Ordner sperren
description: IndexOne mit Touch ID oder Mac-Passwort sperren, den Zeitpunkt wählen und Ordner, Notizen oder Meetings verschlüsseln, bis Sie entsperren.
keywords: app-sperre, touch id, mac-passwort, schutz, ordner schützen, gesperrter space, bildschirmfreigabe, inaktivität, alle sperren, schlüssel verloren, verschlüsselung, app lock
---

Sperren Sie die ganze App, wenn Sie weggehen, oder schützen Sie einen einzelnen Ordner, damit sein Inhalt verschlüsselt bleibt, bis Sie ihn öffnen. Beides nutzt Touch ID oder Ihr Mac-Passwort.

![Die Seite für den Schutz mit App-Sperre, Inaktivitätszeit und einer Liste von Ordnern](shot:settings-privacy "Einstellungen › Sperre und Schutz")

## Die App sperren

1. Öffnen Sie Einstellungen › Sperre und Schutz.
2. Wählen Sie unter **Nach Inaktivität** 1 Minute, 5 Minuten, 15 Minuten oder 1 Stunde. Mit **Nie** bleibt die Sperre aus.
3. Bestätigen Sie mit Touch ID oder Ihrem Mac-Passwort.
4. Kreuzen Sie **Beim Wechsel zu einer anderen App** an, um zu sperren, sobald Sie IndexOne verlassen.
5. Kreuzen Sie **Während der Bildschirmfreigabe** an, um zu sperren, wenn in einem Call die Freigabe Ihres Bildschirms beginnt.

**Jetzt sperren** sperrt die App sofort. Ist die Sperre an, startet IndexOne auch gesperrt. Mit **Entsperren** kommen Sie wieder hinein.

Die Bildschirmfreigabe wird an den Fenstern von Apps wie Zoom, Teams, Meet, Webex und Slack erkannt. Eine Freigabe kann unbemerkt bleiben. Sperren Sie die App also selbst, bevor Sie etwas Vertrauliches zeigen.

### Während die App gesperrt ist

- Eine laufende Aufnahme geht weiter.
- Aufnahmen, die auf den Versand in Ihr Konto warten, werden gesendet, nachdem Sie entsperrt haben.
- Über **Meine Agenten** verbundene Apps können Ihre Notizen nicht lesen.
- Erinnerungsbenachrichtigungen verbergen ihren Inhalt.
- Geschützte Ordner, die Sie geöffnet hatten, werden wieder gesperrt.

## Einen Ordner, eine Notiz oder ein Meeting schützen

Der Schutz funktioniert unter **Auf diesem Mac**. In **Persönlich** und in Organisationen entscheiden [Zugriffsregeln](/docs/organizations/), wer was sieht.

1. Öffnen Sie das Menü eines Ordners oder Space in der Seitenleiste oder das Menü einer Notiz oder eines Meetings.
2. Wählen Sie **Schützen…**.
3. Schalten Sie **Touch ID oder Mac-Passwort verlangen** ein.
4. Legen Sie unter **Nach Inaktivität wieder sperren** fest, wie lange er offen bleiben darf.

Sie können auch in Einstellungen › Sperre und Schutz neben einem Ordner **Schutz aktivieren** wählen. Der Schutz eines Ordners umfasst seine Unterordner. Um die Notiz eines Meetings zu schützen, schützen Sie das Meeting.

Ein geschütztes Element wird mit einem eigenen Schlüssel verschlüsselt. Seine Vorschauen, Zitate und Suchergebnisse sind verborgen, solange es gesperrt ist.

![Ein geschützter Space in der Seitenleiste und sein gesperrter Bildschirm mit einer Schaltfläche zum Entsperren](shot:spaces-locked "Ein gesperrter Space zeigt keinen Inhalt, bis Sie ihn entsperren")

## Öffnen und wieder sperren

Öffnen Sie das Element und wählen Sie **Auf diesem Mac entsperren**. Es wird wieder gesperrt nach der gewählten Zeit, wenn Sie das Fenster schließen oder die App beenden, wenn die App sperrt oder wenn eine Bildschirmfreigabe erkannt wird.

Um alles selbst zu sperren, wählen Sie **Alle sperren** in der Seitenleiste. Die Schaltfläche erscheint, solange etwas offen ist.

Um den Schutz eines Elements aufzuheben, öffnen Sie in seinem Menü **Schutz…** und wählen **Schutz entfernen**. Das müssen Sie tun, bevor Sie ein geschütztes Element verschieben oder löschen.

## Was die Sperre nicht abdeckt

- Dateien, die Sie vor dem Sperren des Ordners exportiert oder geteilt haben. Beenden Sie Freigaben separat.
- Backups: Geschützte Ordner werden immer ausgelassen, auch wenn sie offen sind. Siehe [Backups](/docs/backups/).
- In Ihrem Konto gespeicherte Inhalte. Siehe [Was Ihren Mac verlässt](/docs/data-flow/).

## Wenn sich ein Ordner nicht öffnet

Der Schlüssel liegt im Schlüsselbund des Mac, auf dem Sie den Ordner geschützt haben. Versuchen Sie zuerst, ihn unter Einstellungen › Aufnahmeschutz zu entsperren. Klappt das nicht, wählen Sie **Ich habe den Schlüssel nicht** und dann **Schlüssel verloren? Diesen Ordner zurücksetzen…**.

> [!WARNING]
> **Inhalt löschen und zurücksetzen** löscht die Notizen, Transkripte, Aufnahmen und Bilder in diesem Ordner endgültig. Diese Option gibt es nur, wenn der Schlüssel nicht gefunden werden kann.
