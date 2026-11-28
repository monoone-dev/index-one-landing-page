---
title: Was Ivy kann
description: Die Meeting-Werkzeuge, das Ivy-Menü, worauf Ask zugreifen kann, die optionalen Connectors sowie Wissen, Gedächtnis, geplante Briefs und das Vault-Audit von Ivy.
keywords: Ivy, Meeting-Aktionen, More-Menü, neu zusammenfassen, Ivy-Menü, Connectors, Websuche, Jira, Slack, Notion, ClickUp, Kalender, Gedächtnis, Fakten, geplante Briefs, Vault-Audit, Wissensquellen
---

Ivy arbeitet an mehreren Stellen: an einem Meeting, im Notiz-Editor, in Ask und auf seiner eigenen Seite Ivy. Diese Seite listet auf, was es an jeder Stelle kann, worauf es zugreifen kann und wofür zuerst Ihre Einwilligung nötig ist. Für die Grundlagen beginnen Sie mit [Lernen Sie Ivy kennen](/docs/ivy/).

## An einem Meeting

Das Menü **More** eines Meetings enthält die Meeting-Werkzeuge von Ivy und die Aktionen des Meetings:

- **Action items**, **Smart reminders** und **Live context**: Bereiche, die sich neben der Notiz öffnen.
- **Re-summarize**: die Notiz aus dem Transkript noch einmal schreiben.
- **Choose note template**: die Standardvorlage, eine eingebaute Struktur oder eine Ihrer eigenen Vorlagen aus Settings › Notes.
- **Convert to note**: das Meeting in eine verknüpfte eigenständige Notiz umwandeln.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** und **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (bei einer Bildschirmaufnahme) und **Export master (mic)…** / **Export master (system)…** (wenn hochwertige Master aufbewahrt werden).

Die Schaltfläche **Ask Ivy** neben dem Menü More fragt zu diesem Meeting. Siehe [Lernen Sie Ivy kennen](/docs/ivy/#asking-about-one-meeting-or-note).

## Im Notiz-Editor

Markieren Sie Text und wählen Sie **Ask Ivy** (oder drücken Sie ⌘J) für neunzehn Aktionen:

| Gruppe | Aktion | Was sie tut |
| --- | --- | --- |
| Edit | Refine | Klarheit, Grammatik und Fluss, gleiche Bedeutung |
| | Fix grammar | Nur Rechtschreibung und Grammatik |
| | Shorten | Etwa halbe Länge, jede Tatsache bleibt |
| | Expand | Knappe Notizen zu ausformulierten Sätzen |
| | Simplify | Einfache Sprache ohne Fachjargon |
| | Change tone | Professional, Casual, Confident, Friendly oder Direct |
| | Translate | In eine andere Sprache |
| Structure | Bullet points | Fließtext in eine saubere Liste |
| | Table | Zeilen in eine Markdown-Tabelle |
| | Key points | Eine kurze Zusammenfassung |
| From your Ivy | Enhance context | Fügt eine fundierte Passage aus Ihren Meetings und Notizen hinzu |
| | Find related | Passende Notizen, Meetings und Personen |
| | Link entities | Macht bekannte Namen zu `[[wikilinks]]` |
| | Fact-check | Markiert Aussagen, die Ihren Notizen widersprechen |
| | Ask about this | Fragt Ivy zur Markierung |
| Extract | Action items | Zieht To-dos in eine Checkliste |
| | Decisions | Zieht die getroffenen Entscheidungen heraus |
| Create | Draft follow-up | Eine versandfertige E-Mail oder Nachricht |
| | Spin-off note | Eine neue verknüpfte Notiz aus der Markierung |

Sie können auch eine eigene Anweisung eintippen. Aktionen schalten Sie in Settings › Ivy › Note assistant ein oder aus. Siehe [Notizen und der Editor](/docs/notes/#the-ivy-command-menu).

## Worauf Ask zugreifen kann

Wenn Ivy eine Frage beantwortet, entscheidet es, welche seiner Werkzeuge es nutzt, und stützt die Antwort auf das, was sie liefern. Seine Werkzeuge gibt es auf drei Stufen. Welche Stufen eine Frage nutzen darf, erzwingt die App und überlässt es nicht dem Urteil des Modells:

| Stufe | Was Ivy lesen kann |
| --- | --- |
| Current meeting | Nur das Meeting, das gerade aufgenommen wird |
| Your library | Ihre Meetings, Notizen, Dokumente, Projekte, offenen Zusagen und die Personen und Projekte in Ihrem Graph |
| Connectors | Die Connectors, die Sie eingeschaltet haben, siehe unten |

Die Seite Ask kann alle drei nutzen. Während einer Aufnahme beginnt Ivy mit dem aktuellen Meeting und greift nur dann auf Ihre Bibliothek und die Connectors zu, wenn die Frage es braucht.

Ivy kann auch eine Notiz für Sie vorbereiten. Ein Entwurf ist nur ein Vorschlag: Er erscheint als Entwurf mit **Add to note** und **Dismiss**, und nichts wird geschrieben, bis Sie zustimmen. Ivy schreibt nur dort von selbst eine Notiz oder legt eine Erinnerung an, wo die jeweilige Oberfläche es ausdrücklich erlaubt.

## Connectors

Mit Connectors kann Ivy über Ihre Notizen hinausschauen. Richten Sie sie in Settings › Connectors ein. Sie sind **standardmäßig aus**, und jeder, der Ihren Mac verlässt, fragt zuerst nach einer ausdrücklichen, einmaligen Einwilligung.

| Connector | Was Ivy durchsuchen kann | Was er braucht |
| --- | --- | --- |
| Web search | Das Web, über Brave Search | Ihren eigenen Brave-Search-API-Schlüssel |
| Jira | Ihre Jira-Issues | Site, E-Mail-Adresse und API-Token |
| Slack | Ihre Slack-Nachrichten | Ein Benutzer-Token |
| Notion | Ihre Notion-Seiten und -Datenbanken | Ein Integrations-Token |
| ClickUp | Ihre zuletzt aktualisierten ClickUp-Aufgaben | Workspace-ID und API-Token |

- Antworten stützen sich zuerst auf Ihre Notizen. Ergebnisse von Connectors werden als zusätzliche Quellen hinzugefügt, gekennzeichnet zum Beispiel mit „via web“ oder „via Jira“.
- Nur die Suchanfrage verlässt Ihren Mac, nie Ihre Notizen oder Ihr Transkript, und sie wird vorher geschwärzt.
- Schlüssel und Tokens liegen in Ihrem macOS-Schlüsselbund.
- Notion und ClickUp sind schreibgeschützt: IndexOne erstellt oder ändert dort nie etwas.

Ihr macOS-Kalender funktioniert anders. Wenn Sie den Kalenderzugriff erlauben, kann Ivy Ihren Kalender auf Ihrem Mac prüfen, und Meetings erhalten daraus ihre Titel und Teilnehmer. Nichts davon verlässt Ihren Mac.

Settings › Connectors verbindet außerdem Claude Code und Codex und schaltet den lokalen Server ein, über den andere KI-Apps Ihre Meetings lesen können. Siehe [KI-Modelle](/docs/ai-models/) und [MCP](/docs/mcp/).

## Die Seite Ivy

Browse › Ivy zeigt alles, worüber Ivy nachdenken kann, und die Arbeit, die es für Sie erledigt.

![Die Seite Ivy mit Knowledge sources und den Bereichen für Connections, Graph, Memory, Briefs und Vault-Audit](shot:ivy "Browse › Ivy")

### Wissensquellen

Oben auf der Seite stehen die Zahlen der Meetings, Dokumente und Notizen, die Ivy lesen kann, und ein Link zu Ask. Wählen Sie einen Ordner und nutzen Sie dann **Add document** (Markdown- oder Textdateien) oder **Add note**, um Ivy mehr Material zu geben. **Connections** zeigt, wie Personen und Projekte in Ihrer Bibliothek zusammenhängen, und **Full Ivy graph** zeichnet alles als eine Karte. Siehe [Graph, Personen und Analytics](/docs/graph-and-analytics/).

### Was Ivy über Sie weiß

Ist **Cross-meeting memory** eingeschaltet (Settings › Ivy), behält Ivy kurze Fakten über Sie, die es über Meetings hinweg lernt, etwa wie Sie gern arbeiten und wofür Sie zuständig sind. So kommen seine Antworten mit Kontext. Jeder Fakt steht mit der Stelle, an der Ivy ihn gelernt hat, und **Forget** in der Liste. **Forget all** löscht alles. Die Fakten liegen auf Ihrem Mac und achten gesperrte Ordner. Sie können auch Erinnerungen importieren, die Sie aus einem anderen Assistenten exportiert haben. Schalten Sie das Gedächtnis aus, wird nichts Neues behalten.

Das Gedächtnis behält außerdem nützliche **Beobachtungen**, etwa Entscheidungen und Zusagen, neben Zitaten aus den Meetings, aus denen sie stammen. Prüfen Sie sie und korrigieren oder schließen Sie eine, wenn sich etwas ändert. Geben Sie Personen **Aliasse** und Beziehungen, damit Ivy weiß, dass zwei Namen eine Person sind. Briefs lassen sich aktualisieren, wenn sich ihre Quellen ändern, und Ihre eigenen Notizen bleiben getrennt vom Text, den Ivy erzeugt. Was Sie sehen, wird immer gegen die aktuelle Quelle und Ihre Datenschutzeinstellungen geprüft. Im Web hat ein Space dasselbe persönliche Gedächtnis mit seinen Quellenbelegen.

### Geplante Briefs

Ein Brief ist eine wiederkehrende Zusammenfassung Ihrer jüngsten Meetings, offenen Action items und dessen, was IndexOne weiß, die Ihnen zur Prüfung vorgeschlagen wird. Geben Sie ihm einen **Name**, einen **Day** (Daily oder einen Wochentag), eine **Time**, wie weit er zurückschauen soll (**Look back**, 1 bis 90 Tage) und optional einen **Focus**. Wählen Sie dann **Schedule brief**. Jeder Zeitplan lässt sich pausieren, fortsetzen oder löschen.

Ein fertiger Brief wartet, bis Sie ihn mit **Save as note** speichern oder mit **Dismiss** verwerfen. Briefs lesen nur Inhalte, die nicht gesperrt sind.

### Vault-Audit

**Audit now** prüft Ihre Notizen auf fünf Arten von Problemen: Widersprüche, veraltete Notizen, defekte Links, nicht verlinkte Erwähnungen und verwaiste Notizen. Jeder Fund wartet auf Ihre Prüfung:

- **Explain (AI)** fragt die KI des Workspaces, warum es wichtig ist. Cloud-KIs sehen nur geschwärzten Text.
- **Accept** wendet die vorgeschlagene Korrektur an. **Dismiss** blendet den Fund aus.

Nichts ändert sich, bevor Sie zustimmen. Damit das Audit jede Woche auf Ihrem Mac läuft, schalten Sie **Weekly vault audit** in Settings › Ivy ein.
