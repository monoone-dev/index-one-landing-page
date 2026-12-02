---
title: Lokaler MCP-Server und KI-Apps
description: Lassen Sie Claude und andere KI-Apps Ihre IndexOne-Meetings lesen: über einen MCP-Server auf Ihrem Mac und einen für Cloud-Bereiche mit persönlichem Token.
keywords: mcp, lokaler server, remote mcp, mcp-token, claude desktop, claude code, ki-apps, konfiguration, bearer token, schreibgeschützt, workspaces, organisationen, agenten-leitfaden, skill-paket, vault skills
---

IndexOne kann auf Ihrem Mac einen kleinen Server betreiben, über den KI-Apps wie Claude Desktop und Claude Code Ihre Meetings und Notizen lesen können. Er nutzt MCP, das Model Context Protocol. Der Server ist schreibgeschützt, lauscht nur auf diesem Mac und ist aus, bis Sie ihn einschalten.

## Was der Server ist

- **Nur lokal.** Er lauscht auf `127.0.0.1:8765`. Nichts davon ist aus dem Internet erreichbar, und Anfragen an einen anderen Hostnamen werden abgewiesen.
- **Schreibgeschützt.** Eine KI-App kann Ihre Meetings durchsuchen und lesen, aber nie schreiben oder ändern.
- **Durch einen Schlüssel geschützt.** Jede Anfrage muss den privaten Schlüssel aus Ihrer Konfiguration enthalten.
- **Was danach passiert, entscheidet die verbundene App.** Der Server antwortet nur auf diesem Mac, aber eine KI-App, die Ihre Meetings liest, kann das Gelesene an ihr eigenes Cloud-Modell senden. Verbinden Sie nur Apps, denen Sie diese Inhalte anvertrauen.
- **Beachtet Sperren.** Meetings in einem gesperrten Ordner bleiben vor KI-Apps verborgen, sofern Sie den Ordner nicht in IndexOne entsperrt haben, und die Kopien von Personal und Ihren Organisationen sind nicht lesbar, solange IndexOne selbst gesperrt ist. Siehe [Das Sperrmodell](/docs/lock-model/).

KI-Apps können Meetings, Transkripte, Notizen und importierte Dokumente nach Wörtern oder nach Bedeutung durchsuchen, Notiz, Transkript und Themen eines Meetings lesen, offene Zusagen auflisten, eine Zusammenfassung von allem über eine Person oder ein Projekt erstellen und Ihre Workspaces, Notizordner, Projekte und Organisationsaufgaben durchsehen.

## Einschalten

1. Öffnen Sie Settings › Connectors und suchen Sie **Local server for Claude**.
2. Schalten Sie **Turn on the local server** ein. Claude Desktop und Claude Code können sich nur verbinden, solange er an ist.
3. Wählen Sie unter **Config** die Option **Copy config**.
4. Fügen Sie sie in Ihre Claude-Konfiguration ein und starten Sie Claude neu.

Die kopierte Konfiguration sieht so aus, mit Ihrem eigenen Schlüssel anstelle des Platzhalters:

```json
{
  "mcpServers": {
    "index-one": {
      "type": "http",
      "url": "http://127.0.0.1:8765",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

> [!WARNING]
> Die Konfiguration enthält einen privaten Schlüssel für Ihren lokalen Server. Wer ihn hat, kann Ihre Meetings lesen. Behalten Sie ihn daher für sich und fügen Sie ihn nie in ein Ticket oder einen Chat ein.

Steht auf der Karte, dass eine andere App den Port belegt, beenden Sie diese App. IndexOne verbindet sich dann von selbst, ein Neustart ist nicht nötig.

## Wählen, welche Workspaces KI-Apps lesen dürfen

Unter **Workspaces Claude can read** hat jeder Workspace einen eigenen Schalter: On this Mac (Notizen und Meetings, die auf diesem Mac gespeichert sind), Personal und jede Ihrer Organisationen.

- On this Mac und Personal sind an, sofern Sie sie nicht ausschalten.
- **Organisationen sind aus**, bis Sie sie einschalten.
- Eine KI-App liest eine Organisation nur, wenn sie diese Organisation in ihrer Anfrage nennt.

Wenn eine KI-App vor [3.17](/changelog/#v3.17.0) eine Organisation genutzt hat, schalten Sie diese Organisation erneut ein.

## Programme, die IndexOne startet

Bevor IndexOne in Ihrem Auftrag ein Programm startet, etwa einen neuen Pfad zu Claude Code, den Sie unter Settings › Connectors festlegen, bittet es Sie in einem Dialog, der das Programm nennt, um Bestätigung. Sagen Sie nein, läuft nichts.

## Remote-MCP für Ihre Cloud-Bereiche

Personal und Organisationsbereiche liegen bei IndexOne im Web und haben einen eigenen schreibgeschützten MCP-Server unter `https://api.index-one.io/mcp`. Er funktioniert ohne die Mac-App.

1. Öffnen Sie in IndexOne im Web Settings › Connectors und erstellen Sie ein persönliches MCP-Token. Wählen Sie, welche Organisationen es lesen darf und wann es abläuft.
2. Kopieren Sie das Token. Es wird nur einmal angezeigt.
3. Fügen Sie den Server mit dem Token zu Ihrer KI-App hinzu. In Claude Code zum Beispiel:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- Er liest die Meetings, Transkripte, Notizen, Dokumente, Personen und Zusagen, die Sie in diesen Bereichen lesen können, und schreibt nie.
- Inhalte, die Sie nicht öffnen können, und Bereiche mit ausgeschalteter KI-Verarbeitung bleiben für ihn unsichtbar.
- Eine Organisation ist nur lesbar, solange ihre Inhaber und Admins MCP-Zugriff erlauben. Bei einer neuen Organisation ist er aus.
- Löschen oder erneuern Sie ein Token unter Settings › Connectors, um eine App sofort abzuschneiden.

> [!WARNING]
> Wer das Token hat, kann die Inhalte lesen, die es erlaubt. Behalten Sie es für sich und fügen Sie es nie in ein Issue oder einen Chat ein.

## Bringen Sie Ihrem Agenten IndexOne bei

Wenn Sie Claude Code oder einen anderen Agenten über Ihre Notizen laufen lassen, geben Sie ihm die beiden öffentlichen Leitfäden aus dem IndexOne-Repository. Sie beschreiben die Notizkonventionen von IndexOne und jedes MCP-Werkzeug, damit der Agent den Server fragt, statt Dateien zu durchsuchen:

- Der Agenten-Leitfaden: [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- Das Skill-Paket: [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
