---
title: Connecter des apps d’IA avec MCP
description: Laissez Claude, Codex ou une autre app d’IA lire vos réunions et notes IndexOne, via un serveur sur votre Mac ou un jeton pour vos espaces cloud.
keywords: mcp, mes agents, serveur mcp local, mcp distant, claude desktop, claude code, codex, cursor, jeton, bearer, portée de lecture, accès des agents
---

Claude, Codex, Cursor et d’autres apps compatibles MCP peuvent chercher et lire vos réunions et vos notes dans IndexOne. Elles ne peuvent rien modifier. Utilisez le serveur local pour ce qui est sur votre Mac, et un jeton pour Personnel et les organisations dans le cloud.

## Connecter une app sur votre Mac

1. Dans l’app Mac, ouvrez Réglages › Mes agents.
2. Sous **Serveur MCP local**, choisissez **Démarrer**. Sur une nouvelle installation, le serveur est arrêté.
3. Choisissez **Copier la configuration**.
4. Collez-la dans la configuration MCP de votre app d’IA et redémarrez cette app.

> [!WARNING]
> Une app connectée peut envoyer ce qu’elle lit à son propre fournisseur d’IA. Ne connectez que des apps auxquelles vous confiez vos réunions.

La configuration copiée contient votre propre clé à la place de `<your-token>` :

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

La clé ouvre vos réunions à tout programme de votre Mac qui la détient : gardez-la secrète. Le serveur n’écoute que sur votre Mac et n’est pas accessible depuis internet. Il fonctionne tant qu’IndexOne est ouvert.

Si la carte indique qu’une autre app utilise le port, quittez cette app. IndexOne se connecte alors de lui-même.

## Choisir ce que l’app peut lire

**Portée de lecture**, sur la même carte, propose deux options :

- **Sur ce Mac** limite les apps à ce que vous gardez sur ce Mac.
- **Lieux choisis** donne à chaque lieu son propre interrupteur.

« Sur ce Mac » et Personnel sont activés tant que vous ne les modifiez pas. Les organisations sont désactivées tant que vous ne les activez pas, et une app n’en lit une que lorsqu’elle la demande par son nom.

Les dossiers, notes et réunions verrouillés restent cachés aux apps tant que vous ne les déverrouillez pas. Quand IndexOne lui-même est verrouillé, les apps ne peuvent rien lire. Consultez [Verrouiller l’app et les dossiers](/docs/app-lock/).

## Connecter une app à vos lieux cloud

Cela fonctionne sans l’app Mac. L’adresse du serveur est `https://api.index-one.io/mcp`.

1. Dans l’[app web](https://app.index-one.io/), ouvrez Réglages › Mes agents et choisissez **New token**.
2. Nommez-le, choisissez les lieux qu’il peut lire et sa date d’expiration, puis choisissez **Create token**.
3. Copiez la configuration pour **Claude Code**, **Codex** ou **Cursor & others**. Le jeton n’est affiché qu’une fois.

Pour Claude Code, la commande se présente ainsi :

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

L’app ne voit que les espaces que vous pouvez ouvrir. **Modifier** change le nom et les lieux du jeton, **Renew** remplace le jeton et **Révoquer** coupe d’un coup toutes les apps qui l’utilisent.

## Autoriser les agents dans une organisation

Les propriétaires et les administrateurs décident si des jetons peuvent lire une organisation. Ouvrez Réglages › Agents de l’organisation et utilisez **Activer** ou **Désactiver** à côté de **MCP distant**. **Lectures récentes**, sur la même page, montre qui a lu l’organisation via un agent, avec quel outil et quand. Ce réglage ne modifie pas le serveur local sur le Mac de qui que ce soit.

## Faire connaître IndexOne à votre agent

Le [guide de l’agent](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md) et le [pack de compétences](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills) décrivent les outils disponibles, pour que votre agent sache quand interroger IndexOne.

Pour qu’Ivy lise au contraire d’autres services, consultez [Ce qu’Ivy peut utiliser et retenir](/docs/ivy-tools/).
