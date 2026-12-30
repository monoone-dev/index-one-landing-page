---
title: Ce qu’Ivy peut utiliser et retenir
description: Connectez la recherche web, Jira, Slack, Notion ou ClickUp à Ivy, gérez sa mémoire et programmez des briefs et une revue de vos notes.
keywords: mémoire d’ivy, services connectés, recherche web, brave, jira, slack, notion, clickup, à propos de moi, constats, briefs, revue des connaissances, oublier
---

Ivy répond à partir de vos réunions, notes et documents. Vous pouvez aussi connecter d’autres services, maîtriser ce qu’il retient et lui faire préparer des briefs et vérifier vos notes.

## Connecter un service

Les services connectés fonctionnent dans l’app Mac et restent désactivés tant que vous ne les configurez pas.

1. Ouvrez Réglages › Services connectés.
2. Choisissez **Connecter** à côté d’un service.
3. Lisez ce qui quitte votre Mac, puis enregistrez votre propre clé ou jeton. Il est conservé dans le Trousseau macOS.
4. Donnez votre accord une fois, par exemple avec **Autoriser la recherche web**.

| Service | Ce qu’Ivy peut lire | Ce qu’il vous faut |
| --- | --- | --- |
| Brave | Résultats de recherche web | Clé d’API Brave Search |
| Jira | Tickets | Adresse du site, e-mail du compte, jeton d’API |
| Slack | Messages que vous pouvez ouvrir | Jeton utilisateur avec accès à la recherche |
| Notion | Pages et bases de données partagées avec l’intégration | Jeton d’intégration |
| ClickUp | Tâches récemment mises à jour | ID de l’espace de travail, jeton d’API |

Pour Brave, Jira, Slack et Notion, votre requête de recherche est envoyée, après masquage, au service. Pour ClickUp, IndexOne lit vos tâches récentes. Vos notes et transcriptions ne sont envoyées à aucun d’eux. Ce qu’Ivy trouve dans Jira et Slack passe aussi par l’IA choisie dans Réglages › Traitement.

**Désactiver** empêche Ivy de lire un service. Votre clé reste dans le Trousseau tant que vous ne choisissez pas **Supprimer la clé**.

Pour connecter un autre outil, utilisez **Serveur MCP** sur la même page. Pour permettre à des apps d’IA de lire vos réunions, consultez [Connecter des apps d’IA avec MCP](/docs/mcp/).

## Gérer ce qu’Ivy retient

Ouvrez **Demander à Ivy** et choisissez **Mémoire**. Elle comporte trois onglets :

- **Constats** : décisions et autres affirmations tirées de vos documents, chacune avec sa source. « Sur ce Mac », vous pouvez **Accepter**, **Modifier** ou **Rejeter** une proposition.
- **À propos de moi** : des faits sur vous, comme votre façon de travailler.
- **Sources** : les réunions, notes et documents qu’Ivy peut lire. **Ajouter un document** en ajoute un.

![La mémoire d’Ivy avec les onglets Constats, À propos de moi et Sources](shot:ivy "La mémoire d’Ivy sur ce Mac")

« Sur ce Mac », **Importer**, dans **À propos de moi**, reçoit un texte collé depuis ChatGPT ou Claude et en extrait des faits. Pour qu’Ivy n’apprenne plus rien sur vous, désactivez **Retenir des faits sur vous** dans Réglages › Mémoire et index d’Ivy, sous **Plus**.

Dans un compte, **Ajouter un souvenir** permet d’ajouter vous-même un fait, jusqu’à 100. Vous seul voyez cette mémoire. Les constats appartiennent à un espace, et votre rôle y détermine si vous les modifiez ou proposez un changement.

> [!WARNING]
> « Sur ce Mac », oublier un fait ou tout effacer supprime aussi votre historique Demander à Ivy sur ce Mac, y compris des conversations sans rapport. Les réunions, transcriptions et notes restent.

## Recevoir un brief régulier

Les briefs résument selon un calendrier vos éléments récents. Ils fonctionnent dans « Sur ce Mac ».

1. Ouvrez Plus › **Briefs** et choisissez **Ajouter une programmation**.
2. Saisissez un nom, un jour ou « chaque jour », une heure et le nombre de jours à couvrir, de 1 à 90. Le sujet est facultatif.
3. Choisissez **Enregistrer**.

Quand un brief attend votre relecture, choisissez **Enregistrer dans Notes** ou **Ignorer**. Vous pouvez suspendre une programmation ou choisir **Actualiser maintenant**. Un brief n’est pas affiché tant qu’une de ses sources est verrouillée.

## Repérer les problèmes dans vos notes

Plus › **Revue des connaissances** recherche les contradictions, les références obsolètes, les anciennes notes, les mentions non liées et les notes vers lesquelles rien ne renvoie. Elle fonctionne dans « Sur ce Mac ».

1. Choisissez **Vérifier maintenant**, ou cochez **Vérifier chaque semaine**.
2. Choisissez **Examiner** à côté d’un constat. **Expliquer** demande à l’IA choisie pourquoi il compte.
3. Appliquez la correction suggérée s’il y en a une, ou choisissez **Ignorer**.

Rien ne change sans votre confirmation. Les dossiers verrouillés sont exclus.

## Pages associées

- [Demander à Ivy](/docs/ivy/)
- [Carte des connaissances, personnes et statistiques](/docs/graph-and-analytics/)
- [Ce qui quitte votre Mac](/docs/data-flow/)
