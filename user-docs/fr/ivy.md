---
title: Découvrir Ivy
description: Ivy est l'assistant IA d'IndexOne. Interrogez-le sur vos réunions et notes, voyez les sources de chaque réponse et utilisez-le pendant un enregistrement.
keywords: ivy, ask ivy, assistant, questions, sources, historique des conversations, notes épinglées, portée, espaces, modèle, qwen, fenêtre de contexte, en direct, pendant les réunions, phrase d'éveil, suggestions proactives
---

Ivy est l'assistant IA d'IndexOne. Il rédige vos notes de réunion, répond aux questions sur tout ce que vous avez enregistré et écrit, et travaille dans l'éditeur de notes. Chaque réponse s'appuie sur vos propres réunions et notes, et montre d'où elle vient.

![Ask Ivy avec une réponse, ses Sources et l'historique des conversations à droite](shot:ask "Ask Ivy : la réponse, ses sources et vos conversations précédentes côte à côte")

## Quelle IA fait fonctionner Ivy

Chaque espace (On this Mac, Personal ou une organisation) a un réglage d'IA dans Settings › AI Models, utilisé pour les notes, Ask, la traduction et tout le reste de ce qu'Ivy fait à cet endroit :

- **Ivy on this Mac** : un modèle qui s'exécute sur votre Mac. Rien n'en sort. C'est le réglage par défaut.
- **Ivy on the web** : pour Personal et les organisations, Ivy s'exécute sur le serveur d'IndexOne.
- **Claude Code** ou **Codex** : votre propre outil d'IA dans le cloud. Le texte est masqué sur votre Mac avant de partir.
- **Local AI server** : un modèle que vous faites tourner vous-même, par exemple dans Ollama ou LM Studio.

Settings › AI Models indique exactement quel modèle rédige les notes et les réponses, par exemple « Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context » : le modèle, sa quantification et la quantité de texte qu'il peut lire d'un coup. Si Ivy on this Mac n'est pas encore téléchargé, ou si votre Mac n'a pas assez de mémoire pour lui, IndexOne le dit et propose un autre choix. Voir [Modèles d'IA](/docs/ai-models/) et [Serveur d'IA local](/docs/local-ai-server/).

## Ask Ivy

**Ask Ivy** dans la barre de gauche ouvre un chat en pleine page sur toute votre bibliothèque. Posez des questions sur les décisions, les responsables, les suites à donner ou tout autre sujet de vos réunions et notes.

- **C'est une IA qui répond.** La zone de saisie indique que les réponses viennent d'un système d'IA : vérifiez donc tout ce qui est important avec les sources.
- **Sources.** Sous chaque réponse, **Sources** liste les réunions et les notes utilisées, avec leurs dates. Cliquez sur l'une d'elles pour l'ouvrir.
- **Historique.** Vos conversations sont listées à côté du chat, de la plus récente à la plus ancienne, avec **New chat** et un champ de recherche. Faites glisser le bord de l'historique pour le redimensionner ; la largeur est mémorisée sur ce Mac.
- **Portée.** Utilisez **Sources** dans le champ de question (**Scope to a note or meeting…**) pour épingler une note ou une réunion : Ivy répond alors à partir de celle-ci seulement.
- **Espaces.** Quand vous pouvez ouvrir plusieurs espaces, choisissez **All workspaces** ou un seul espace. Quand Ivy lit du contenu de Personal ou d'une organisation, chaque réponse indique de quel espace il vient.

Ask ne lit que ce que vous pouvez ouvrir. Le contenu d'un dossier verrouillé reste hors des réponses tant que vous ne le déverrouillez pas.

### Quand une note épinglée est vide

Si toutes les notes que vous avez épinglées sont vides, Ivy cherche dans vos autres notes comme pour une question ordinaire, avec les mêmes dossiers verrouillés et le même choix de dossier. Si rien ne correspond, il indique que la note épinglée est vide. Si vous posez la question depuis une note partagée qui est vide ou qui n'est plus disponible pour vous, Ivy le dit au lieu de répondre à partir de vos propres notes.

### Interroger une seule réunion ou note

Une réunion a son propre bouton **Ask Ivy**. Il répond sur cette réunion et tout ce qui s'y rattache, avec les sources, et suggère des questions comme « What did we decide? » ou « Draft a follow-up message ». **Add to note** place une réponse directement dans la note de la réunion. Une note a **Ask about this note** de la même façon.

### Interroger dans une organisation

Dans Personal et les organisations, Ask cherche dans les espaces que vous pouvez ouvrir, et les conversations sont enregistrées pour que vous puissiez y revenir. Avec Ivy on the web, Ivy s'exécute dans le cloud et demande d'abord votre autorisation de traitement dans le cloud. Tant qu'IndexOne prépare encore une organisation sur ce Mac, Ask le dit et montre sa progression. Voir [Organisations](/docs/organizations/).

## Ivy pendant l'enregistrement

Ivy continue de travailler pendant un enregistrement :

- **Poser une question pendant la réunion.** Le bouton **Ask Ivy** de l'écran Record interroge sur la réunion jusqu'à présent et tout ce qui s'y rattache. Une réponse peut être ajoutée à votre note.
- **Deux à la fois.** Pour garder la transcription à jour, Ivy traite au plus deux demandes pendant un enregistrement. Si vous en posez une troisième, il vous demande de réessayer dans un instant.
- **Travail en pause.** Certains traitements sur l'appareil, comme le masquage des noms, se mettent en pause pendant l'enregistrement pour que la transcription reste rapide. Si une question à une IA dans le cloud en avait besoin, Ivy s'arrête avant d'envoyer quoi que ce soit et propose **Send without name masking** pour cette question seulement, ou **Ask after the recording**. Rien n'est envoyé sans masquage si vous ne le choisissez pas.

Settings › Ivy › Live during meetings propose deux autres options :

- **In-meeting voice assistant** : Ivy écoute votre phrase d'éveil et répond en direct à des questions fondées sur vos données, avec les sources. Il est désactivé par défaut et ne fonctionne qu'avec Ivy on this Mac ; rien ne quitte votre Mac.
- **Proactive Ivy hints** : pendant l'enregistrement, Ivy affiche une carte de rappel que vous pouvez fermer quand la conversation touche une réunion passée, un engagement en cours ou un fait connu. Elle s'exécute entièrement sur votre Mac et affiche au plus une carte toutes les deux minutes.

La transcription en direct signale aussi les questions possibles de l'autre côté, pour que vous puissiez y répondre avant que le moment passe.

## Ivy dans vos notes

Sélectionnez du texte dans une note, puis **Ask Ivy** (⌘J) propose dix-neuf actions, de Refine à Draft follow-up. Voir [Notes et éditeur](/docs/notes/#the-ivy-command-menu).

## En savoir plus sur Ivy

- [Ce qu'Ivy sait faire](/docs/ivy-tools/) : les outils de réunion, les connecteurs, la mémoire, les synthèses et l'audit du coffre.
- [Skills d'Ivy](/docs/ivy-skills/) : façonnez la manière dont Ivy rédige les notes et répond.
- [Receipts](/docs/receipts/) : comment les affirmations d'une note renvoient à l'enregistrement.
- [Masquage](/docs/redaction/) : ce qui est supprimé avant que le texte quitte votre Mac.
