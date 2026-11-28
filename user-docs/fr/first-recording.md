---
title: Votre premier enregistrement
description: Du premier lancement à une note de réunion terminée : configuration, écran Record, barre flottante, traitement différé et emplacement de la note.
keywords: premier enregistrement, démarrage rapide, prise en main, configuration, capture, enregistrer, saves to, barre flottante, process later, consentement, raccourci
---

Cette page vous mène du premier lancement à une note terminée. Cela prend quelques minutes, surtout pour le téléchargement unique du modèle de parole.

## Premier lancement

![La carte de bienvenue du premier lancement, avec le texte Welcome to IndexOne et un bouton Get started](shot:onboarding "La carte de bienvenue au premier lancement")

Le premier lancement ouvre une courte configuration. Choisissez **Get started**, puis :

1. **Choisissez votre modèle de transcription.** Whisper transforme la parole en texte sur votre Mac. Choisissez la langue de vos réunions (ou Auto-detect) et une qualité, puis **Download model**. Le téléchargement n’a lieu qu’une fois. Un petit modèle supplémentaire pour les sous-titres en direct est téléchargé en même temps.
2. **AI on this Mac.** Choisissez qui rédige vos notes et vos réponses dans On this Mac : **Ivy on this Mac** (tout est fait sur ce Mac, rien ne part vers une IA externe), **Claude Code** ou **Codex**. Avec Claude Code ou Codex, la transcription reste faite sur votre Mac, et le texte est masqué avant de partir. Vous pourrez le modifier plus tard dans Settings › AI Models.
3. **Enable Ivy.** Deux petits modèles facultatifs permettent à Ivy de retenir des faits à votre sujet et de chercher dans vos notes par le sens, le tout sur votre Mac. Vous pouvez passer cette étape et la faire plus tard depuis la page Ivy.
4. **You're all set.** La dernière carte liste les raccourcis ci-dessous. Choisissez **Start recording** pour aller à l’écran Record.

## Avant d’enregistrer

La première fois que vous lancez un enregistrement, IndexOne vous demande de prévenir les participants : toutes les personnes présentes à la réunion doivent savoir qu’elle est enregistrée. Prévenez-les à chaque enregistrement. IndexOne n’affiche ce rappel qu’une seule fois.

Pour capturer l’autre côté d’un appel Zoom, Meet ou Teams, IndexOne enregistre l’audio système de votre Mac. macOS demande l’autorisation Screen & System Audio Recording la première fois. Utilisez un casque, afin que la voix des autres participants ne revienne pas dans votre micro.

## L’écran Record

Ouvrez-le avec **Capture** en bas de la barre latérale, ou appuyez sur `⌘R` pour démarrer et arrêter l’enregistrement.

Au-dessus de **Start recording**, la ligne **Saves to** affiche trois informations sur une seule ligne :

- **L’endroit où l’enregistrement est sauvegardé.** On this Mac, Personal ou un espace d’une de vos organisations. Cliquez dessus pour choisir. Si vous êtes déconnecté, seul On this Mac est proposé. Voir [Organisations et Personal](/docs/organizations/).
- **Un badge de traitement.** Il indique qui produit la transcription et la note, par exemple **Ivy on this Mac** ou **Ivy on the web**. Survolez-le pour plus de détails.
- **Le temps restant.** Sur On this Mac, il indique quand l’enregistrement s’arrête de lui-même, par exemple « stops at 4:00:00 » : un enregistrement dure au maximum quatre heures. Un emplacement de votre compte affiche aussi l’espace de stockage libre.

Si une application de réunion est ouverte, l’écran Record peut proposer de lancer l’enregistrement pour vous.

![Un enregistrement en cours : l’éditeur de notes, le panneau de transcription en direct, les badges On this Mac et Ivy on this Mac, et Ask Ivy et Process later en bas](shot:hero-record "Enregistrement : vos notes à gauche, les sous-titres en direct à droite")

Pendant l’enregistrement, la barre du haut affiche la durée, l’endroit de sauvegarde, le badge de traitement et le temps restant. Écrivez vos propres notes dans l’éditeur ; Ivy s’en sert pour structurer le résumé. Les sous-titres en direct apparaissent dans le panneau de transcription, séparés en **Me** (votre micro) et **Others** (audio système). En bas, vous pouvez couper votre micro et poser une question à **Ask Ivy** sur la réunion en cours. Voir [Enregistrement](/docs/recording/) pour tout ce que contient cet écran.

## La barre flottante

Choisissez **Pop out**, ou appuyez sur `⌘⇧R` depuis n’importe quelle application, pour ouvrir la petite barre d’enregistrement flottante. Elle indique où l’enregistrement est sauvegardé, le badge de traitement et le temps restant, et propose les mêmes boutons d’arrêt que l’écran Record. IndexOne a aussi une icône dans la barre des menus.

## Arrêter : maintenant ou plus tard

Il y a deux façons d’arrêter :

- **Le bouton d’arrêt** crée la note tout de suite : la transcription est terminée et Ivy rédige une note structurée.
- **Process later** (un petit bouton-icône à côté des autres commandes ; sur la barre, **Later**) arrête l’enregistrement et le place dans la file d’attente sur ce Mac. Utilisez-le quand vous avez besoin de votre Mac pour autre chose.

Les enregistrements que vous traitez plus tard attendent dans Browse › **Processing queue**. **Process now** traite ceux que vous sélectionnez, **Process all** traite tout, et un enregistrement qui n’a pas pu être traité en indique la raison et propose **Retry** ou **Remove**.

> [!NOTE]
> Process later n’est pas proposé quand un enregistrement est traité sur le serveur d’IndexOne (Ivy on the web).

## Où apparaît la note

Quand vous arrêtez, IndexOne affiche **Recording complete** avec l’emplacement de la réunion. Un nouvel enregistrement dans On this Mac commence sans classement : il apparaît dans la barre latérale sous **Inbox › Meetings** et dans Browse › **Meetings**. Choisissez **Open saved meeting** pour la lire, ou **Move recording** pour la ranger dans un dossier. Un enregistrement sauvegardé dans Personal ou dans une organisation apparaît dans l’espace que vous avez choisi. Voir [Espaces de travail et dossiers](/docs/workspaces/).

Depuis la réunion, vous pouvez lire la note et la transcription, [interroger Ivy](/docs/ivy/) à son sujet, ou la copier et l’enregistrer en Markdown ou en PDF. Voir [Notes](/docs/notes/).

## Raccourcis

| Raccourci | Ce qu’il fait |
| --- | --- |
| `⌘R` | Démarrer ou arrêter l’enregistrement |
| `⌘⇧R` | Ouvrir la barre d’enregistrement flottante, depuis n’importe quelle application |

Plus de détails dans [Raccourcis clavier](/docs/shortcuts/).
