---
title: Graph, Personen und Analytics
description: Die Personen und Projekte, die IndexOne in Meetings findet, der vollständige Ivy-Graph und Analytics samt Protokoll von allem, was Ihren Mac verlassen hat.
keywords: graph, wissensgraph, personen, projekte, entitäten, dossier, zusagen, fakten, entscheidungsprotokoll, vollständiger ivy-graph, analytics, statistik, themenstränge, wochenübersicht, was diesen mac verlässt, cloud-aufrufe, tokens
---

Während Sie aufnehmen und schreiben, erkennt IndexOne die Personen und Projekte, über die Sie sprechen, und verbindet sie auf Ihrem Mac zu einem Graphen. Mit Browse › Graph und Browse › People erkunden Sie ihn, die Ivy-Seite zeichnet alles als eine Karte, und Browse › Analytics zeigt, wie viel Sie meeten und was genau Ihren Mac verlassen hat.

## Der Graph baut sich selbst auf

Jede Meeting-Notiz nennt die Personen und Projekte, die darin vorkommen. IndexOne verknüpft sie automatisch über Meetings hinweg, ohne Einrichtung: Öffnen Sie eine Person oder ein Projekt, und Sie sehen jedes Meeting, in dem sie oder es vorkam. **Link people & projects** im More-Menü eines Meetings verknüpft die Personen und Projekte in dessen Notiz.

Der Graph zeigt nur, was Sie öffnen können. Inhalte in einem gesperrten Ordner bleiben verborgen, bis Sie ihn entsperren, und die Seite weist darauf hin, wenn etwas verborgen ist. On this Mac zeigt nur Meetings, die nicht in einer Organisation liegen.

## Graph

Browse › **Graph** listet die Personen und Projekte aus Ihren Meetings auf, jeweils mit der Zahl der Erwähnungen.

![Die Graph-Seite mit People und Projects, jeweils mit ihrer Zahl an Erwähnungen](shot:graph "Browse › Graph")

- **Search people and projects…** schränkt die Liste ein.
- **All**, **People** und **Projects** filtern nach Art.
- **Sort** nach **Most mentioned** oder **Name**.

Öffnen Sie einen Eintrag, um die Details zu sehen: die Meetings, in denen er **Mentioned in** ist, die Einträge, mit denen er zusammen vorkommt, und ein Entscheidungsprotokoll mit **Changes** der letzten 90 Tage oder aus der gesamten Zeit. Jeder Eintrag verweist auf sein Quell-Meeting. Siehe [Belege](/docs/receipts/).

## People

Browse › **People** listet alle Personen aus Ihren Meetings auf: wie kürzlich Sie gesprochen haben, wie viele offene Zusagen und bekannte Fakten es gibt. Öffnen Sie eine Person für ihr Dossier:

- **Timeline**: die Meetings, in denen sie erwähnt wird.
- **Who owes what**: offene Zusagen mit Fälligkeitsdaten.
- **Facts**: was IndexOne derzeit über sie weiß, und **What changed** im Lauf der Zeit.
- **Also appears with**: die Personen und Projekte, mit denen sie am häufigsten vorkommt.

## Der vollständige Ivy-Graph

Auf der Ivy-Seite (Browse › Ivy) zeichnet **Full Ivy graph** alles, Meetings, Notizen, Dokumente, Personen und Projekte, als eine Karte.

![Der vollständige Ivy-Graph mit Gruppen aus Meetings, Notizen, Dokumenten und Personen](shot:ivy-graph "Der vollständige Ivy-Graph im Layout Clusters")

- **Layers** oder **Clusters** ordnet die Karte an.
- **Nodes** blendet People & projects, Meetings, Notes und Documents ein oder aus.
- **Links** blendet jede Art von Verbindung ein oder aus: Co-occurrence, Mentions, Wikilinks, Companion, Manual und Semantic, dazu **Suggested**-Verknüpfungen.
- Die Größe zeigt, wie stark ein Eintrag vernetzt ist, die Linienstärke, wie stark eine Verbindung ist. Ziehen verschiebt die Karte, Scrollen zoomt, ein Klick fokussiert und ein Doppelklick öffnet. **List** zeigt dieselben Einträge als Liste, und **Fit** passt die Karte an das Fenster an.

Der Graph lässt sich auch mit der Tastatur bedienen: Die Pfeiltasten springen zum nächstgelegenen Eintrag, Bild auf und Bild ab gehen durch alle, die Eingabetaste öffnet den ausgewählten, und Esc hebt die Auswahl auf.

## Analytics

Browse › **Analytics** fasst Ihre Meetings zusammen:

- **Total meetings**, **Total time**, **This week** und **Avg length**.
- **Activity**: Meetings pro Tag in den letzten 30 Tagen.
- **By status**, **Longest session**, **Notes created** und **Recording since**.
- **Topic threads**: Themen, die in mehreren Meetings wiederkehren.

### Wochenübersicht

Wählen Sie 7 oder 30 Tage und dann **Generate digest** für eine schriftliche Zusammenfassung dieses Zeitraums. Sie wird von der KI erstellt, die für den Workspace gewählt ist, mit der üblichen Schwärzung.

### Was diesen Mac verlässt

Das ist das Protokoll hinter der Schwärzung: jeder Aufruf, den IndexOne an eine Cloud-KI gerichtet hat, über 7, 30 oder 90 Tage.

- **Cloud calls** und **Tokens sent** (ein Token entspricht etwa ¾ eines Wortes).
- **Emails, phones and cards removed** vor dem Senden und in Ihren Notizen wiederhergestellt, dazu die Zahl der maskierten Namen, wenn die Namensmaskierung aktiv ist.
- Aufschlüsselungen **By model** und **By day** sowie die **Recent calls**, einschließlich gesendeter Bilder.
- Ein Aufruf ohne Namensmaskierung ist mit **Names not masked** markiert. Bei einem Aufruf während einer Aufnahme steht, dass nur die Musterschwärzung angewendet wurde, weil das Namensmodell auf dem Gerät pausiert war.

Wurde nichts gesendet, steht dort, dass alles auf diesem Mac geblieben ist. Siehe [Schwärzung](/docs/redaction/) und [Datenfluss](/docs/data-flow/).
