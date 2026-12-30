---
title: Connect AI apps with MCP
description: Let Claude, Codex or another AI app read your IndexOne meetings and notes, through a server on your Mac or a token for your cloud spaces.
keywords: mcp, my agents, local mcp server, remote mcp, claude desktop, claude code, codex, cursor, token, bearer, read scope, agent access
---

Claude, Codex, Cursor and other apps that support MCP can search and read your meetings and notes in IndexOne. They can't change anything. Use the local server for what is on your Mac, and a token for Personal and organizations in the cloud.

## Connect an app on your Mac

1. In the Mac app, open Settings › My agents.
2. Under **Local MCP server**, choose **Start**. A new installation has the server off.
3. Choose **Copy config**.
4. Paste it into the MCP configuration of your AI app and restart that app.

> [!WARNING]
> A connected app may send what it reads to its own AI provider. Connect only apps you trust with your meetings.

The copied config has your own key in place of `<your-token>`:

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

The key opens your meetings to any program on your Mac that has it, so keep it private. The server listens only on your Mac and can't be reached from the internet. It works while IndexOne is running.

If the card says another app is using the port, quit that app. IndexOne then connects by itself.

## Choose what the app can read

**Read scope** on the same card has two options:

- **On this Mac** limits apps to what you keep on this Mac.
- **Chosen places** gives each place its own switch.

On this Mac and Personal are on until you change them. Organizations are off until you turn them on, and an app reads one only when it asks for it by name.

Locked folders, notes and meetings stay hidden from apps until you unlock them. While IndexOne itself is locked, apps can't read anything. See [Lock the app and folders](/docs/app-lock/).

## Connect an app to your cloud places

This works without the Mac app. The server address is `https://api.index-one.io/mcp`.

1. In the [web app](https://app.index-one.io/), open Settings › My agents and choose **New token**.
2. Name it, choose which places it can read and when it expires, then choose **Create token**.
3. Copy the setup for **Claude Code**, **Codex** or **Cursor & others**. The token is shown only once.

For Claude Code, the command looks like this:

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

The app sees only the spaces you can open. **Change** edits the token's name and places, **Renew** replaces the token, and **Revoke** cuts off every app that uses it at once.

## Allow agents in an organization

Owners and admins decide whether tokens can read an organization. Open Settings › Organization agents and use **Turn on** or **Turn off** next to **Remote MCP**. **Recent reads** on the same page shows who read the organization through an agent, with which tool and when. This setting doesn't change the local server on anyone's Mac.

## Teach your agent about IndexOne

The [agent guide](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) and the [skill pack](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) describe the available tools, so your agent knows when to ask IndexOne.

To let Ivy read from other services instead, see [What Ivy can use and remember](/docs/ivy-tools/).
