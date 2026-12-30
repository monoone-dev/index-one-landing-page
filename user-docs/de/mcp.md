---
title: KI-Apps über MCP verbinden
description: Claude, Codex oder andere KI-Apps Meetings und Notizen lesen lassen, über einen Server auf dem Mac oder ein Token für Cloud-Spaces.
keywords: mcp, meine agenten, lokaler mcp-server, remote-mcp, claude desktop, claude code, codex, cursor, token, bearer, lesebereich, agentenzugriff
---

Claude, Codex, Cursor und andere Apps mit MCP-Unterstützung können Ihre Meetings und Notizen in IndexOne durchsuchen und lesen. Ändern können sie nichts. Nutzen Sie den lokalen Server für das, was auf Ihrem Mac liegt, und ein Token für **Persönlich** und Organisationen in der Cloud.

## Eine App auf dem Mac verbinden

1. Öffnen Sie in der Mac-App Einstellungen › Meine Agenten.
2. Wählen Sie unter **Lokaler MCP-Server** die Option **Starten**. Bei einer neuen Installation ist der Server aus.
3. Wählen Sie **Konfiguration kopieren**.
4. Fügen Sie sie in die MCP-Konfiguration Ihrer KI-App ein und starten Sie diese App neu.

> [!WARNING]
> Eine verbundene App kann an ihren eigenen KI-Anbieter senden, was sie liest. Verbinden Sie nur Apps, denen Sie Ihre Meetings anvertrauen.

Die kopierte Konfiguration enthält Ihren eigenen Schlüssel anstelle von `<your-token>`:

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

Der Schlüssel öffnet Ihre Meetings für jedes Programm auf Ihrem Mac, das ihn hat. Halten Sie ihn also geheim. Der Server lauscht nur auf Ihrem Mac und ist aus dem Internet nicht erreichbar. Er funktioniert, solange IndexOne läuft.

Meldet die Karte, dass eine andere App den Port belegt, beenden Sie diese App. IndexOne verbindet sich dann von selbst.

## Wählen, was die App lesen darf

**Lesebereich** auf derselben Karte hat zwei Optionen:

- **Auf diesem Mac** beschränkt Apps auf das, was Sie auf diesem Mac aufbewahren.
- **Ausgewählte Orte** gibt jedem Ort einen eigenen Schalter.

**Auf diesem Mac** und **Persönlich** sind an, bis Sie sie ändern. Organisationen sind aus, bis Sie sie einschalten, und eine App liest eine nur, wenn sie sie namentlich anfragt.

Gesperrte Ordner, Notizen und Meetings bleiben für Apps verborgen, bis Sie sie entsperren. Solange IndexOne selbst gesperrt ist, können Apps nichts lesen. Siehe [App und Ordner sperren](/docs/app-lock/).

## Eine App mit Ihren Cloud-Orten verbinden

Das funktioniert ohne die Mac-App. Die Serveradresse lautet `https://api.index-one.io/mcp`.

1. Öffnen Sie in der [Web-App](https://app.index-one.io/) Einstellungen › Meine Agenten und wählen Sie **Neues Token**.
2. Benennen Sie es, wählen Sie, welche Orte es lesen kann und wann es abläuft, und wählen Sie dann **Token erstellen**.
3. Kopieren Sie die Einrichtung für **Claude Code**, **Codex** oder **Cursor und andere**. Das Token wird nur einmal angezeigt.

Für Claude Code sieht der Befehl so aus:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

Die App sieht nur die Spaces, die Sie öffnen können. **Ändern** bearbeitet Namen und Orte des Tokens, **Erneuern** ersetzt das Token, und **Widerrufen** trennt sofort jede App, die es nutzt.

## Agenten in einer Organisation erlauben

Inhaber und Admins entscheiden, ob Tokens eine Organisation lesen können. Öffnen Sie Einstellungen › Agenten der Organisation und nutzen Sie neben **Remote-MCP** **Einschalten** oder **Ausschalten**. **Letzte Lesezugriffe** auf derselben Seite zeigt, wer die Organisation über einen Agenten gelesen hat, mit welchem Werkzeug und wann. Diese Einstellung ändert nicht den lokalen Server auf irgendeinem Mac.

## Ihrem Agenten IndexOne beibringen

Der [Agenten-Leitfaden](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) und das [Skill-Paket](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) beschreiben die verfügbaren Werkzeuge, damit Ihr Agent weiß, wann er IndexOne fragen soll.

Damit Ivy stattdessen aus anderen Diensten liest, siehe [Was Ivy nutzen und sich merken kann](/docs/ivy-tools/).
