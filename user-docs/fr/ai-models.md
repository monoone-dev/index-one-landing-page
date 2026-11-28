---
title: L’IA de chaque espace de travail
description: Choisissez une IA par espace dans Settings › AI Models : Ivy sur ce Mac, Ivy sur le web, Claude Code, Codex ou votre propre serveur d’IA local.
keywords: modèles d’ia, ia de cet espace, ivy sur ce mac, ivy sur le web, claude code, codex, serveur d’ia local, whisper, transcription, télécharger ivy, traitement ia organisation
---

Chaque espace de travail d’IndexOne a un réglage d’IA. Ce choix décide qui produit la transcription, la note et les réponses d’Ivy pour tout ce qui se trouve dans cet espace. Vous le définissez dans Settings › AI Models.

## Un choix par espace de travail

Settings › AI Models commence par **AI in this workspace**. Son sous-titre indique l’espace concerné, par exemple « Applies only to On this Mac ». Changez d’espace avec le sélecteur d’espaces pour régler les autres : On this Mac, Personal et chacune de vos organisations ont leur propre choix.

Le choix s’applique à la transcription, aux notes, à Ask Ivy, aux personnes et sujets, aux faits, à la traduction et à l’assistant en réunion.

![La page de réglages AI Models avec Ivy on this Mac sélectionné pour On this Mac, la ligne de téléchargement d’Ivy on this Mac et la section Local AI server repliée](shot:settings-models "Settings › AI Models pour On this Mac")

## Les choix et la destination de votre texte

Chaque choix porte un badge qui indique où le travail est effectué.

| Choix | Où il est proposé | Ce qui se passe |
| --- | --- | --- |
| Ivy on this Mac | Tous les espaces | Tout est fait sur ce Mac. Dans On this Mac, rien ne part vers une IA externe. Dans Personal ou une organisation, l’enregistrement, la transcription et la note sont ensuite enregistrés dans cet espace, sans IA externe. |
| Ivy on the web | Personal et organisations | Les enregistrements sont envoyés aux serveurs d’IndexOne, qui produisent la transcription, la note et les réponses. |
| Claude Code | Tous les espaces | Transcrit sur ce Mac. Les notes et les réponses sont confiées à Claude Code, après masquage des données sensibles. |
| Codex | Tous les espaces | Transcrit sur ce Mac. Les notes et les réponses sont confiées à Codex, après masquage des données sensibles. |
| Local AI server | Tous les espaces, une fois un serveur configuré | Transcrit sur ce Mac. Un modèle que vous faites tourner vous-même rédige les notes et les réponses. Voir [Serveur d’IA local](/docs/local-ai-server/). |

Ivy on this Mac est le choix par défaut. Dans Personal ou une organisation, un Mac qui n’a pas assez de mémoire pour Ivy démarre plutôt avec Ivy on the web.

Claude Code et Codex se configurent une seule fois dans Settings › Connectors, sous **AI connections**, puis vous pouvez les choisir dans n’importe quel espace. Un choix qui n’est pas encore prêt affiche **Needs setup**. Avant que la première requête ne quitte ce Mac, IndexOne vous demande une autorisation unique, et chaque requête est d’abord masquée ; voir [Masquage des données](/docs/redaction/) et [Ce qui quitte votre Mac](/docs/data-flow/).

- **Claude Code** utilise l’outil en ligne de commande Claude installé sur votre Mac. Vous pouvez indiquer à IndexOne un autre programme Claude dans Connectors ; IndexOne vous demande de confirmer avant d’utiliser un nouveau programme.
- **Codex** utilise l’outil en ligne de commande Codex installé sur votre Mac. Si sa carte indique qu’une configuration est nécessaire, exécutez `codex login` dans Terminal. Chaque requête est éphémère, et les outils de Codex, la lecture de l’espace de travail, la recherche web et les connecteurs sont désactivés.

> [!NOTE]
> Ollama, l’API Anthropic, la passerelle d’IA et la transcription Parakeet ont été supprimés en tant que fournisseurs séparés dans la [3.15](/changelog/#v3.15.0). Ollama et les serveurs similaires sont revenus avec la section Local AI server dans la [3.17.1](/changelog/#v3.17.1). Si un espace utilisait l’un des fournisseurs supprimés, il utilise désormais Ivy on this Mac, et IndexOne vous en informe une seule fois.

## Télécharger Ivy

Ivy on this Mac a besoin de son modèle sur votre Mac. Rien n’est inclus dans l’application. Sous les choix de l’espace, la ligne **Ivy on this Mac** indique son état :

- **Not downloaded**, avec la taille et un bouton **Download**.
- Une barre de progression pendant le téléchargement.
- **Ready**, avec la taille sur le disque, une fois le modèle en place.
- « This Mac doesn't have enough memory for Ivy. » sur un Mac qui ne peut pas le faire tourner.

Quand Ivy est prêt, la ligne indique aussi le modèle utilisé pour les notes et les réponses, avec sa quantification et sa fenêtre de contexte. Après le téléchargement, Ivy on this Mac fonctionne sans réseau.

## Transcription avec Whisper

Quand un espace produit ses transcriptions sur ce Mac (tous les choix sauf Ivy on the web), la parole est transcrite par Whisper, sur votre Mac. Choisissez la langue et le modèle de transcription dans Settings › Transcription. Le modèle est téléchargé une seule fois et réutilisé pour chaque enregistrement. Vous pouvez aussi indiquer à IndexOne votre propre fichier de modèle Whisper sous **Custom model file**.

Avec Ivy on the web, c’est le serveur d’IndexOne qui produit la transcription.

## Traitement par l’IA dans une organisation

Une organisation a un seul réglage **AI processing** pour tous ses espaces, y compris les nouveaux. Les propriétaires et les administrateurs le modifient dans Settings › Organization › General.

Quand une organisation désactive le traitement sur les serveurs d’IndexOne :

- Ivy on the web affiche « Turned off by your organization » et ne peut plus être choisi.
- Un espace qui utilisait Ivy on the web passe à Ivy on this Mac, et IndexOne vous en informe une seule fois.
- Un enregistrement placé dans un espace traité sur le serveur n’obtient ni transcription ni note tant qu’un propriétaire ou un administrateur ne réactive pas le traitement.

Voir [Organisations](/docs/organizations/) pour les autres réglages d’organisation.
