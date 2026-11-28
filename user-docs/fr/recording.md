---
title: Enregistrement et transcription
description: Comment IndexOne enregistre votre micro et, avec la capture du son système activée et l’autorisation macOS accordée, l’autre côté d’un appel, transcrit avec Whisper sur votre Mac en mode local ou sur les serveurs d’IndexOne en mode serveur, et récupère un enregistrement en échec.
keywords: enregistrement, transcription, whisper, sous-titres en direct, audio système, microphone, me others, process later, récupérer un enregistrement, régénérer la note, limite de quatre heures, écho, haut-parleurs
---

IndexOne enregistre votre micro et, avec la capture du son système activée et l’autorisation macOS accordée, l’autre côté de l’appel, réunit les deux dans une seule transcription, puis demande à Ivy de rédiger la note. En mode local, IndexOne transcrit l’enregistrement sur votre Mac avec Whisper. En mode de traitement sur serveur (Ivy on the web), la transcription est produite sur les serveurs d’IndexOne. Cette page décrit ce qui se passe pendant l’enregistrement, les réglages qui l’influencent et ce qu’il faut faire quand un enregistrement ne devient pas une note.

![Un enregistrement en cours avec Ivy qui répond à une question à côté de la transcription en direct](shot:record-ivy "Enregistrement avec la transcription en direct à droite et Ask Ivy ouvert au-dessus de la note")

## Deux flux, une seule transcription

IndexOne enregistre deux sources séparément :

- **Me** : votre micro. Choisissez lequel dans Settings › Audio & Capture › Microphone. « System default » suit l’entrée de macOS ; un appareil choisi revient à l’appareil par défaut s’il est débranché.
- **Others** : le son de l’appel sur votre Mac, venant de Zoom, Meet, Teams ou de toute autre application. Activez-le ou désactivez-le avec **Capture system audio** dans Settings › Audio & Capture. La première fois, macOS vous demande d’autoriser IndexOne sous Screen & System Audio Recording.

Chaque flux est transcrit séparément, puis les deux sont fusionnés dans l’ordre du temps en une seule transcription Me / Others.

> [!TIP]
> Portez un casque quand vous capturez l’audio système. Avec des haut-parleurs, la voix des autres participants arrive aussi dans votre micro. Si vous enregistrez quand même avec des haut-parleurs, **Remove speaker echo from recordings** dans Settings › Audio & Capture retire leurs voix de la piste de votre micro après chaque enregistrement, sur votre Mac.

## Démarrer et arrêter

Lancez un enregistrement depuis l’écran Record, la barre d’enregistrement flottante ou l’icône IndexOne dans la barre des menus. La barre peut être détachée de la fenêtre principale, pour rester au-dessus de votre appel.

Avant de commencer, la ligne **Saves to** de l’écran Record indique où va l’enregistrement (On this Mac, Personal ou un espace d’une organisation), un badge indiquant où la transcription et la note sont produites, et la durée d’enregistrement possible. La première fois que vous enregistrez, IndexOne vous rappelle de prévenir tous les participants que la réunion est enregistrée. Voir [Organisations](/docs/organizations/) pour enregistrer dans un espace.

Quand vous arrêtez, vous choisissez :

- **Stop and create the note now** : IndexOne termine la transcription et Ivy rédige la note.
- **Process later** : l’enregistrement attend sur ce Mac dans la file de traitement (Browse › Processing queue). Utilisez **Process now** pour un enregistrement ou **Process all** pour tout traiter. Rien n’est écrit ni envoyé tant que vous ne l’avez pas traité.

Vous pouvez continuer à travailler pendant la transcription d’un long enregistrement.

> [!NOTE]
> Dans l’espace « Sur ce Mac » (On this Mac), un enregistrement est limité à 4 heures. Un enregistrement traité sur les serveurs d’IndexOne s’arrête au bout de 2 heures, et un enregistrement destiné à une organisation, au bout de 2 heures par défaut. IndexOne vous prévient quelques minutes avant la limite, puis arrête l’enregistrement et rédige la note. Quand vous enregistrez dans votre compte, le temps restant peut aussi être limité par votre stockage.

### Démarrage mains libres

Avec **Voice trigger** activé (Settings › Audio & Capture), dites « start recording » et IndexOne démarre. Il écoute avec votre modèle Whisper quand il est inactif, sur votre Mac.

## La transcription

En mode local, IndexOne transcrit l’enregistrement sur votre Mac avec Whisper. En mode de traitement sur serveur (Ivy on the web), la transcription est produite sur les serveurs d’IndexOne. Pour la transcription sur votre Mac, dans Settings › Transcription :

- **Language** : Auto-detect, ou une seule langue imposée. Imposer une langue aide quand vous parlez surtout une seule langue, car la détection automatique peut se tromper sur de courts extraits.
- **Model** : IndexOne recommande une taille adaptée à votre Mac et la télécharge une seule fois. **Show every size** liste les autres. Les modèles plus grands sont plus précis et plus lents.
- **Custom model file** : indiquez à IndexOne votre propre fichier de modèle Whisper à la place.

Options supplémentaires dans Settings › Audio & Capture :

- **Smart speech detection** ignore les silences pour des transcriptions plus propres et plus rapides. Recommandé.
- **Keep high-fidelity masters** conserve un fichier distinct en pleine qualité pour votre micro et pour l’audio système. Cela double à peu près l’espace disque utilisé par une réunion. Exportez-les depuis le menu More de la réunion avec **Export master (mic)…** et **Export master (system)…**.
- **Split "Others" into individual speakers** nomme les personnes de l’autre côté Speaker 1, 2, 3. C’est expérimental, cela exige l’audio système et télécharge environ 40 Mo de modèles la première fois.
- **Recognise speakers across meetings** reconnaît le même intervenant dans les réunions suivantes, sur votre Mac. C’est expérimental et facultatif, et cela conserve une empreinte vocale des participants à distance. **Forget** en supprime une, **Forget all** les supprime toutes.

## Sous-titres en direct

Pendant l’enregistrement, le panneau **Live transcript** affiche les sous-titres au fil de la parole. Ils viennent d’un petit modèle de sous-titrage sur l’appareil, qu’IndexOne télécharge en même temps que votre modèle de transcription ; IndexOne ne fait jamais tourner un gros modèle en direct, pour garder votre Mac au frais. L’état du panneau indique quelles voix il peut suivre, par exemple **Me + Others** ou **Me only**.

Les sous-titres ne sont qu’un aperçu. La transcription enregistrée est produite à partir de l’enregistrement complet après l’arrêt. Si les sous-titres s’arrêtent, se mettent en pause pour laisser refroidir votre Mac ou sont masqués parce qu’un dossier est verrouillé, l’enregistrement lui-même continue. **Restart captions** réessaie.

Le panneau peut aussi traduire les sous-titres à mesure qu’ils arrivent. Choisissez une langue dans le menu **Translate** en haut du panneau. Voir [Langues et traduction](/docs/languages/).

Ivy peut répondre aux questions pendant la réunion. Voir [Découvrir Ivy](/docs/ivy/#ivy-while-you-record).

## Quand la capture échoue

IndexOne vous le dit à l’écran au lieu de continuer en silence :

- Si l’audio système s’arrête de façon inattendue, IndexOne le signale et continue d’enregistrer votre micro, pour que vous sachiez que l’autre côté peut manquer.
- Si un problème d’appareil ou de stockage arrête l’audio, IndexOne conserve ce qui a été enregistré et rédige la note à partir de cela.
- Un enregistrement sans parole affiche « Nothing to send — no speech was recorded » et reste sur ce Mac.

### Un enregistrement qui n’est pas devenu une note

Votre audio n’est pas supprimé quand quelque chose échoue. Il n’est supprimé qu’une fois la note créée.

- **Transcribe again** : la transcription n’a pas abouti, mais l’enregistrement est toujours sur le disque. Relancez-la pour obtenir la transcription et la note.
- **Recover recording** : la réunion s’est terminée sur une erreur mais possède toujours son audio. IndexOne le transcrit et rédige la note. Si cela échoue de nouveau, il en affiche la raison, et **Copy error** la copie pour un signalement.
- **Generate note again** : la transcription est prête mais la note a échoué. Cela rédige la note à partir de la transcription enregistrée, sans retranscrire l’enregistrement.

**Settings › Storage › Recordings to recover** liste les enregistrements conservés qui n’ont pas de réunion. **Recover** en fait une réunion avec une transcription et une note. **Export as WAV** enregistre une copie dans votre dossier Téléchargements et ne modifie jamais l’original. La liste n’apparaît que s’il y a quelque chose à récupérer.

## Pages liées

- [Votre premier enregistrement](/docs/first-recording/)
- [Le plugin Screen recording](/docs/screen-recording/)
- [Stockage](/docs/storage/) : limites de l’espace utilisé par les enregistrements.
- [Raccourcis](/docs/shortcuts/)
