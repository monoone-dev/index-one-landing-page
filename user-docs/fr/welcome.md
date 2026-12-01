---
title: Bienvenue dans IndexOne
description: Ce qu’est IndexOne, où vivent vos notes (On this Mac, Personal, organisations), ce qui reste en local et le Mac nécessaire pour l’utiliser.
keywords: bienvenue, présentation, premiers pas, local d’abord, on this mac, personal, organisations, configuration requise, apple silicon
---

IndexOne enregistre vos réunions, les transcrit et rédige une note claire pour chacune. Dès l’installation, tout cela se passe sur votre Mac, et vos notes peuvent quitter l’application en Markdown simple quand vous le voulez.


Pour les forfaits et les quotas cloud, voir [Forfaits et facturation](/docs/plans-and-billing/). Le contenu cloud standard est stocké et traité sur des serveurs lisibles par l’opérateur, sans chiffrement de bout en bout. Les verrous locaux du Mac ne changent pas cette limite. Le masquage par motifs n’est pas une anonymisation complète.

## Trois endroits où vit votre travail

Le sélecteur d’espaces, en haut de la barre latérale, choisit l’endroit où vous travaillez. Il existe trois types d’endroits, et chacun indique en une courte ligne où se trouvent ses notes.

| Endroit | Qui le voit | Où il est stocké |
| --- | --- | --- |
| **On this Mac** | Vous seul | Dans une bibliothèque chiffrée sur ce Mac. Aucun compte nécessaire. |
| **Personal** | Vous seul | Dans votre compte IndexOne, avec une copie chiffrée sur ce Mac. |
| Une **organisation** | Les membres de chaque espace | Dans l’organisation de votre compte IndexOne, avec une copie chiffrée sur ce Mac. |

On this Mac est votre point de départ. Il fonctionne sans compte et sans connexion au réseau. Personal et les organisations apparaissent une fois que vous êtes connecté à un compte IndexOne. Leur contenu est stocké dans le compte : les autres membres d’une organisation, et IndexOne sur le web, voient donc les mêmes espaces que vous. La copie sur votre Mac leur permet aussi de s’ouvrir hors ligne. Voir [Organisations et Personal](/docs/organizations/).

## Le local d’abord

- **On this Mac reste sur ce Mac.** L’enregistrement et la transcription se font sur votre Mac. Par défaut, Ivy, l’assistant d’IA, rédige aussi les notes et les réponses avec un modèle sur votre Mac (Ivy on this Mac).
- **L’IA dans le cloud est un choix.** Chaque endroit a un réglage d’IA dans Settings › AI Models. Claude Code, Codex et, pour Personal et les organisations, Ivy on the web sont facultatifs. Avant que du texte n’aille vers Claude Code ou Codex, IndexOne retire les e-mails, les numéros de téléphone et les numéros de carte, et peut masquer les noms. Voir [Modèles d’IA](/docs/ai-models/).
- **Un seul stockage.** Dans On this Mac, une base de données chiffrée contient votre bibliothèque. L’application et le serveur MCP local lisent le même stockage : il n’y a donc jamais de seconde copie qui diverge.
- **À vous, pour toujours.** Une réunion peut être copiée ou enregistrée en Markdown ou en PDF, et une sauvegarde écrit vos notes et vos transcriptions en fichiers `.md` simples.

> [!NOTE]
> Certaines choses utilisent bien le réseau. IndexOne cherche une nouvelle version sur GitHub au lancement et envoie un petit message d’usage par jour (sans notes, enregistrements ni noms ; anonyme seulement tant que vous êtes déconnecté), et les deux peuvent être désactivés dans Settings › Privacy & Security. Le contenu de Personal et des organisations vit dans votre compte IndexOne. Les plugins et les compétences Ivy exigent que vous soyez connecté, et un signalement que vous envoyez va à l’équipe IndexOne. [Circulation des données](/docs/data-flow/) liste tout ce qui quitte votre Mac.

## Configuration requise

- Un Mac Apple Silicon (M1 ou ultérieur). Les Mac Intel ne sont pas pris en charge à partir de la 3.19.
- macOS 13.4 ou plus récent.
- De l’espace disque pour le modèle de parole que vous choisissez et pour vos enregistrements.

## Où aller ensuite

- [Votre premier enregistrement](/docs/first-recording/) : du lancement à une note terminée.
- [Espaces de travail et dossiers](/docs/workspaces/) : comment On this Mac est organisé.
- [Organisations et Personal](/docs/organizations/) : se connecter, partager le travail avec une équipe.
- [Ivy](/docs/ivy/) : posez des questions sur vos réunions et vos notes.
- [Modèles d’IA](/docs/ai-models/) : choisissez qui rédige vos transcriptions, vos notes et vos réponses.
- [Circulation des données](/docs/data-flow/) : ce qui reste sur votre Mac et ce qui en sort.
