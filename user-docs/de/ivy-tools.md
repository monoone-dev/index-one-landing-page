---
title: Was Ivy nutzen und sich merken kann
description: Websuche, Jira, Slack, Notion oder ClickUp mit Ivy verbinden, ihr Gedächtnis verwalten sowie Briefs und eine Notizprüfung einrichten.
keywords: ivy-gedächtnis, verbundene dienste, websuche, brave, jira, slack, notion, clickup, über mich, erkenntnisse, quellen, briefs, wissensprüfung, widersprüche, vergessen
---

Ivy antwortet aus Ihren Meetings, Notizen und Dokumenten. Sie können außerdem andere Dienste verbinden, steuern, was sie sich merkt, und sie Briefs erstellen und Ihre Notizen prüfen lassen.

## Einen Dienst verbinden

Verbundene Dienste funktionieren in der Mac-App und sind aus, bis Sie sie einrichten.

1. Öffnen Sie Einstellungen › Verbundene Dienste.
2. Wählen Sie neben einem Dienst **Verbinden**.
3. Lesen Sie, was Ihren Mac verlässt, und speichern Sie dann Ihren eigenen Schlüssel oder Token. Er wird im macOS-Schlüsselbund aufbewahrt.
4. Geben Sie die einmalige Zustimmung, zum Beispiel **Websuche erlauben**.

| Dienst | Was Ivy lesen kann | Was Sie brauchen |
| --- | --- | --- |
| Brave | Ergebnisse der Websuche | API-Schlüssel für Brave Search |
| Jira | Vorgänge | Adresse der Website, E-Mail des Kontos, API-Token |
| Slack | Nachrichten, die Sie öffnen können | User-Token mit Suchzugriff |
| Notion | Seiten und Datenbanken, die mit der Integration geteilt sind | Integrationstoken |
| ClickUp | Kürzlich aktualisierte Aufgaben | Workspace-ID, API-Token |

Bei Brave, Jira, Slack und Notion geht Ihre geschwärzte Suchanfrage an den Dienst. Bei ClickUp liest IndexOne Ihre letzten Aufgaben. Ihre Notizen und Transkripte werden an keinen dieser Dienste gesendet. Was Ivy in Jira und Slack findet, durchläuft außerdem die KI, die Sie unter Einstellungen › Verarbeitung gewählt haben.

**Ausschalten** verhindert, dass Ivy einen Dienst liest. Ihr Schlüssel bleibt im Schlüsselbund, bis Sie **Schlüssel entfernen** wählen.

Um ein anderes Werkzeug zu verbinden, nutzen Sie **MCP-Server** auf derselben Seite. Wie KI-Apps Ihre Meetings lesen können, steht unter [KI-Apps über MCP verbinden](/docs/mcp/).

## Verwalten, was Ivy sich merkt

Öffnen Sie **Ivy fragen** und wählen Sie **Gedächtnis**. Es hat drei Tabs:

- **Erkenntnisse**: Entscheidungen und andere Aussagen aus Ihren Materialien, jeweils mit Quelle. Auf diesem Mac können Sie einen Vorschlag **Akzeptieren**, **Bearbeiten** oder **Ablehnen**.
- **Über mich**: Fakten über Sie, etwa wie Sie gern arbeiten.
- **Quellen**: die Meetings, Notizen und Dokumente, die Ivy lesen kann. **Material hinzufügen** ergänzt ein Dokument.

![Ivys Gedächtnis mit den Tabs für Erkenntnisse, Angaben zu Ihnen und Quellen](shot:ivy "Ivys Gedächtnis auf diesem Mac")

Auf diesem Mac nimmt **Importieren** unter **Über mich** aus ChatGPT oder Claude eingefügten Text entgegen und zieht Fakten daraus. Damit Ivy nichts mehr über Sie lernt, schalten Sie **Fakten über dich merken** unter Einstellungen › Ivys Gedächtnis und Index bei **Mehr** aus.

In einem Konto fügt **Eintrag hinzufügen** selbst einen Fakt hinzu, höchstens 100. Nur Sie sehen dieses Gedächtnis. Erkenntnisse gehören zu einem Space, und Ihre Rolle dort entscheidet, ob Sie sie ändern oder eine Änderung vorschlagen.

> [!WARNING]
> Vergessen Sie auf diesem Mac einen Fakt oder löschen Sie alle, wird auch Ihr Verlauf von **Ivy fragen** auf diesem Mac gelöscht, einschließlich nicht zusammenhängender Unterhaltungen. Meetings, Transkripte und Notizen bleiben.

## Einen regelmäßigen Brief erhalten

Briefs fassen Ihr neues Material nach Zeitplan zusammen. Sie funktionieren unter **Auf diesem Mac**.

1. Öffnen Sie **Mehr** › **Briefs** und wählen Sie **Zeitplan hinzufügen**.
2. Geben Sie einen Namen ein, einen Wochentag oder täglich, eine Uhrzeit und den Zeitraum von 1 bis 90 Tagen. Ein Thema ist optional.
3. Wählen Sie **Speichern**.

Wartet ein Brief auf die Prüfung, wählen Sie **In Notizen sichern** oder **Verwerfen**. Sie können einen Zeitplan pausieren oder **Jetzt aktualisieren** wählen. Ein Brief wird nicht angezeigt, solange eine seiner Quellen gesperrt ist.

## Ihre Notizen auf Probleme prüfen

**Mehr** › **Wissensprüfung** sucht nach Widersprüchen, veralteten Verweisen, älteren Notizen, nicht verlinkten Erwähnungen und Notizen, auf die nichts verweist. Sie funktioniert unter **Auf diesem Mac**.

1. Wählen Sie **Jetzt prüfen** oder kreuzen Sie **Jede Woche prüfen** an.
2. Wählen Sie neben einem Fund **Prüfen**. **Erklären** fragt die gewählte KI, warum er wichtig ist.
3. Wenden Sie die vorgeschlagene Korrektur an, falls es eine gibt, oder wählen Sie **Verwerfen**.

Nichts ändert sich, bevor Sie es bestätigen. Ordner mit Sperre bleiben außen vor.

## Verwandte Seiten

- [Ivy fragen](/docs/ivy/)
- [Wissenskarte, Personen und Statistiken](/docs/graph-and-analytics/)
- [Was Ihren Mac verlässt](/docs/data-flow/)
