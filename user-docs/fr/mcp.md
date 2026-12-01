---
title: Le serveur MCP local et les applis d’IA
description: Laissez Claude et d’autres applis d’IA lire vos réunions IndexOne : un serveur MCP en lecture seule sur votre Mac, et un distant pour les espaces cloud.
keywords: mcp, serveur local, mcp distant, jeton mcp, claude desktop, claude code, applications d’ia, config, bearer token, lecture seule, espaces de travail, organisations, guide de l’agent, pack de compétences, vault skills
---

IndexOne peut lancer sur votre Mac un petit serveur qui permet à des applications d’IA comme Claude Desktop et Claude Code de lire vos réunions et vos notes. Il utilise MCP, le Model Context Protocol. Le serveur est en lecture seule, n’écoute que sur ce Mac et reste désactivé tant que vous ne l’activez pas.

## Ce qu’est le serveur

- **Local uniquement.** Il écoute sur `127.0.0.1:8765`. Rien n’y est accessible depuis internet, et les requêtes adressées à un autre nom d’hôte sont refusées.
- **Lecture seule.** Une application d’IA peut chercher et lire vos réunions, jamais les écrire ni les modifier.
- **Protégé par une clé.** Chaque requête doit présenter la clé privée de votre configuration.
- **L’application que vous connectez décide de la suite.** Le serveur ne répond que sur ce Mac, mais une application d’IA qui lit vos réunions peut envoyer ce qu’elle lit à son propre modèle dans le cloud. Ne connectez que des applications auxquelles vous confiez ce contenu.
- **Respecte les verrous.** Les réunions d’un dossier verrouillé restent masquées aux applications d’IA, sauf si vous avez déverrouillé ce dossier dans IndexOne, et les copies de Personal et de vos organisations ne sont pas lisibles tant qu’IndexOne lui-même est verrouillé. Voir [Le modèle de verrouillage](/docs/lock-model/).

Les applications d’IA peuvent chercher dans les réunions, les transcriptions, les notes et les documents importés, par mots ou par sens ; lire la note, la transcription et les sujets d’une réunion ; lister les engagements en cours ; produire une synthèse de tout ce qui concerne une personne ou un projet ; et parcourir vos espaces de travail, dossiers de notes, projets et tâches d’organisation.

## L’activer

1. Ouvrez Settings › Connectors et repérez **Local server for Claude**.
2. Activez **Turn on the local server**. Claude Desktop et Claude Code ne peuvent se connecter que lorsque cette option est activée.
3. Sous **Config**, choisissez **Copy config**.
4. Ajoutez-la à votre configuration de Claude, puis redémarrez Claude.

La configuration copiée ressemble à ceci, avec votre propre clé à la place de l’exemple :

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
> La configuration contient une clé privée de votre serveur local. Quiconque la possède peut lire vos réunions : gardez-la pour vous et ne la collez jamais dans un ticket ni dans une conversation.

Si la carte indique qu’une autre application utilise le port, quittez cette application ; IndexOne se connecte tout seul, sans redémarrage.

## Choisir les espaces que les applis d’IA peuvent lire

Sous **Workspaces Claude can read**, chaque espace de travail a son propre interrupteur : On this Mac (notes et réunions stockées sur ce Mac), Personal et chacune de vos organisations.

- On this Mac et Personal sont activés tant que vous ne les désactivez pas.
- **Les organisations sont désactivées** tant que vous ne les activez pas.
- Une application d’IA ne lit une organisation que si elle la nomme dans sa requête.

Si une application d’IA utilisait une organisation avant la [3.17](/changelog/#v3.17.0), activez de nouveau cette organisation.

## Les programmes qu’IndexOne lance

Avant qu’IndexOne ne lance un programme en votre nom, par exemple un nouveau chemin vers Claude Code défini dans Settings › Connectors, il vous demande de confirmer dans une boîte de dialogue qui nomme le programme. Si vous refusez, rien ne s’exécute.

## MCP distant pour vos espaces cloud

Les espaces Personal et d’organisation vivent sur IndexOne sur le web, et ils ont leur propre serveur MCP en lecture seule à l’adresse `https://api.index-one.io/mcp`. Il fonctionne sans l’application Mac.

1. Dans IndexOne sur le web, ouvrez Settings › Connectors et créez un jeton MCP personnel. Choisissez les organisations qu’il peut lire et sa date d’expiration.
2. Copiez le jeton. Il ne s’affiche qu’une seule fois.
3. Ajoutez le serveur à votre application d’IA avec le jeton. Dans Claude Code, par exemple :

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- Il lit les réunions, transcriptions, notes, documents, personnes et engagements que vous pouvez lire dans ces espaces, et n’écrit jamais rien.
- Le contenu que vous ne pouvez pas ouvrir, et les espaces où le traitement par IA est désactivé, lui restent invisibles.
- Une organisation n’est lisible que tant que ses propriétaires et administrateurs autorisent l’accès MCP. Pour une nouvelle organisation, il est désactivé.
- Supprimez ou régénérez un jeton dans Settings › Connectors pour couper immédiatement l’accès d’une application.

> [!WARNING]
> Toute personne qui possède le jeton peut lire le contenu qu’il autorise. Gardez-le pour vous et ne le collez jamais dans une issue ou un chat.

## Apprendre IndexOne à votre agent

Si vous utilisez Claude Code ou un autre agent sur vos notes, donnez-lui les deux guides publics du dépôt IndexOne. Ils décrivent les conventions de notes d’IndexOne et chaque outil MCP, de sorte que l’agent interroge le serveur au lieu de fouiller les fichiers :

- Le guide de l’agent : [use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- Le pack de compétences : [vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
