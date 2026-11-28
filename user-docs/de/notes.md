---
title: Notizen und der Editor
description: Schreiben Sie eigenständige Notizen und Meeting-Notizen im Markdown-Editor von IndexOne, fügen Sie Dateien hinzu, nutzen Sie Formatierungsleiste und Tags und bearbeiten Sie jede Markierung mit Ivy.
keywords: Notizen, Editor, Markdown, eigenständige Notiz, Meeting-Notiz, Dateien, Anhänge, Formatierungsleiste, Symbolleiste, Dock, Ivy-Menü, Ask Ivy, Tags, Links, Sperre, Vorschau, Wikilinks
---

Jedes Meeting bekommt eine Notiz, und Sie können auch eigene Notizen schreiben. Beide nutzen denselben Markdown-Editor, liegen in denselben Ordnern und werden von Ivy auf dieselbe Weise gelesen. Diese Seite behandelt das Schreiben und Bearbeiten. Wie Ivy die Meeting-Notiz schreibt, steht unter [Aufnahme und Transkription](/docs/recording/).

![Der Notiz-Editor mit geöffnetem Ivy-Befehlsmenü über einer markierten Passage](shot:notes-editor-ivy-menu "Markieren Sie Text, und Ask Ivy bietet seine Aktionen an")

## Meeting-Notizen

Wird eine Aufnahme verarbeitet, schreibt Ivy aus dem Transkript eine strukturierte Notiz: eine Zusammenfassung, Entscheidungen, Action items und bemerkenswerte Zitate. Die Notiz eines Meetings liegt neben seinem Transkript und, falls vorhanden, seiner Aufnahme.

- **Tippen während des Meetings.** Alles, was Sie während der Aufnahme in die Notiz tippen, prägt die Zusammenfassung. In Settings › Notes › Your typed notes nutzt **Enhance** (empfohlen) Ihre Notizen als Gliederung und füllt sie aus dem Transkript auf. **Append** behält sie wortwörtlich am Ende.
- **Vorlagen.** Settings › Notes legt die Standardstruktur fest, und Sie können eigene Vorlagen hinzufügen. Für ein einzelnes Meeting wählen Sie im Menü More **Choose note template**.
- **Neu schreiben.** **Re-summarize** im Menü More schreibt die Notiz aus dem Transkript noch einmal. Auf dem Mac zeigt der Notizbereich den Fortschritt an und hält die aktuelle Notiz lesbar. Schlägt es fehl, sehen Sie den Grund und können es erneut versuchen.
- **Nicht belegte Aussagen.** Ist in Settings › Notes **Flag potentially unsupported claims** eingeschaltet, gleicht IndexOne die Notiz nach dem Schreiben mit dem Transkript ab und markiert Zeilen, die einen zweiten Blick brauchen könnten. Das läuft auf Ihrem Mac. Eine Markierung ist ein Hinweis zum Prüfen, kein Beweis in die eine oder andere Richtung.
- **Convert to note.** **Convert to note** im Menü More wandelt ein Meeting in eine verknüpfte eigenständige Notiz um.

## Eigenständige Notizen

Erstellen Sie eine Notiz mit **New note** (⌘T), **Quick note** in der Seitenleiste oder aus einem Ordner. Browse › Notes listet sie auf, wobei **All notes** alles zeigt, was Sie am aktuellen Ort öffnen können. Eine Notiz, die Sie schreiben, wird Teil dessen, was Ivy lesen kann, direkt neben Ihren Aufnahmen.

### Dateien in Notizen

Eine Notiz kann jede Datei enthalten: Bilder, PDFs, Aufnahmen, Dokumente. Nutzen Sie **Add file**, fügen Sie mit ⌘V ein oder ziehen Sie eine Datei auf die Notiz. Bilder und Dateilinks stehen im Text, mit Vorschauen für Bilder, PDFs, Audio, Video und Text. Eine Notiz kann bis zu 100 Dateien mit je bis zu 2 GB enthalten.

## Schreiben

Der Editor schreibt Markdown und zeigt es beim Tippen formatiert an.

- **Blöcke.** Tippen Sie `/` für Blöcke: Überschriften, Listen, Checklisten, Zitate, Codeblöcke, Tabellen, Trennlinien, Hinweisboxen, Bilder und **Link to note**.
- **Einfügen.** Formatierter Text, den Sie einfügen, einschließlich Tabellen und Bildern, wird in Markdown umgewandelt.
- **Tab** rückt Listeneinträge ein und springt zwischen Tabellenzellen.
- **Write / Preview.** Wechseln Sie zwischen Bearbeiten und einer schreibgeschützten Vorschau.
- **Links.** `[[wikilinks]]` verknüpfen Notizen, Meetings und Personen. Weblinks öffnen sich in Ihrem Browser. Das IndexOne-Fenster bleibt bei IndexOne.
- **Lock.** **Lock** im Menü More einer Notiz macht sie schreibgeschützt („Locked — read-only“), bis Sie es ausschalten. Das ist etwas anderes als das Sperren eines Ordners, siehe [App-Sperre](/docs/app-lock/).
- **Front Matter.** YAML-Front-Matter, das eine Notiz bereits hat, bleibt unverändert.

### Die Formatierungsleiste

Die Formatierungsleiste hat ein Menü **Headings** (Heading 1 bis Heading 6), Fett, Kursiv, Durchgestrichen, Inline-Code, Link und Wikilink, Aufzählungs-, nummerierte und Aufgabenlisten, Zitat, Codeblock, Einzug vergrößern und verkleinern sowie eine Vorlage für einen neuen Abschnitt. **Ask Ivy** steht ganz rechts.

Wo sie sitzt, legen Sie in Settings › Appearance › Formatting toolbar fest:

- **Top bar**: immer über der Notiz angeheftet.
- **Dock**: eine schwebende Leiste am unteren Fensterrand.

## Das Ivy-Befehlsmenü

Markieren Sie Text in einer beliebigen Notiz, und daneben erscheint eine Schaltfläche **Ask Ivy**. Klicken Sie darauf oder drücken Sie ⌘J. Das Menü hat neunzehn Aktionen in fünf Gruppen:

| Gruppe | Aktionen |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

Oder tippen Sie in **Ask Ivy to edit…** ein, was Sie möchten, und drücken Sie die Eingabetaste, um es als eigene Anweisung auszuführen. Ivy zeigt zuerst das Ergebnis. Wählen Sie **Accept**, **Insert** oder **Discard**. Die Aktionen unter „From your Ivy“ nutzen Ihre eigenen Meetings und Notizen, genau wie [Ask Ivy](/docs/ivy/).

Aktionen laufen mit der KI, die für den Workspace in Settings › AI Models gewählt ist. Liegt diese KI in der Cloud, werden sensible Angaben entfernt, bevor der Text Ihren Mac verlässt. Um Aktionen auszublenden, die Sie nicht nutzen, öffnen Sie Settings › Ivy › Note assistant und schalten einzelne Aktionen oder ganze Gruppen aus. Sie bleiben über das Befehlsfeld verfügbar. Mehr zu jeder Aktion unter [Was Ivy kann](/docs/ivy-tools/).

## Tags

Fügen Sie einem Meeting mit **+ Add tag** Tags hinzu. Die Meetings-Liste lässt sich nach Tag filtern, und die Notizliste zeigt eine Spalte Tags. Tags, die Sie hinzufügen, bleiben getrennt von den Tags, die IndexOne vorschlägt. Sie sind in Backups und im lokalen MCP-Server enthalten. Tags von Meetings in einem gesperrten Ordner bleiben verborgen, bis Sie ihn entsperren.

## Notizen in einer Organisation

In einem Organisationsbereich kommen Notizen aus Ihrem IndexOne-Konto und öffnen sich auf dieselbe Weise. Haben Sie nur Leserechte, sagt der Editor das. Hat jemand anderes eine Notiz geändert, während Sie sie bearbeitet haben, behält IndexOne Ihren Text und lässt Sie **Load the organization's version** oder **Keep my version** wählen. Eine offline geschriebene Notiz wird auf Ihrem Mac gespeichert und gesendet, sobald Sie wieder online sind. Siehe [Organisationen](/docs/organizations/).

## Notizen mitnehmen

Das Menü More eines Meetings hat **Copy Markdown**, **Save Markdown…** und **Save as PDF**. Siehe [Import und Export](/docs/imports-and-export/).
