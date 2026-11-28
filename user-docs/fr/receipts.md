---
title: Receipts
description: Les receipts relient les affirmations d'une note de réunion à leur source probable dans la transcription, avec l'heure et, si possible, l'interlocuteur.
keywords: receipts, citations, sources, affirmations, audio, interlocuteur, horodatage, confiance, fondé sur les sources, affirmations non étayées
---

Une note n'est utile que si vous pouvez lui faire confiance. Les receipts vous permettent de vérifier : les affirmations d'une note de réunion que l'on peut rattacher à une partie précise de la transcription reçoivent un receipt. Sur Mac, quand l'enregistrement est disponible, sélectionnez une entrée dans la carte **Receipts** sous la note. IndexOne ouvre l'onglet **Audio** et surligne le passage probable dans la transcription. Une étiquette d'interlocuteur apparaît quand elle est disponible.

![Une note de réunion avec une liste Receipts d'affirmations, avec les heures de l'enregistrement et les étiquettes d'interlocuteur visibles](shot:detail-receipts "Receipts avec les heures de l'enregistrement et les étiquettes d'interlocuteur visibles")

## Où apparaissent les receipts

Sous la note d'une réunion, la carte **Receipts** liste chaque affirmation qu'IndexOne a pu associer à l'audio, avec un compteur. Chaque ligne montre :

- l'affirmation, raccourcie sur une ligne,
- une étiquette d'interlocuteur, comme **Me** ou **Others**, quand elle est disponible,
- l'heure dans l'enregistrement.

Sur Mac, quand l'enregistrement est disponible, sélectionnez une entrée dans la carte **Receipts** sous la note. IndexOne ouvre l'onglet **Audio** et surligne le passage probable dans la transcription. Une étiquette d'interlocuteur apparaît quand elle est disponible. Pour une réunion avec un enregistrement d'écran, cet onglet s'appelle **Recording**.

## Lire un receipt

Survolez un receipt pour voir ses détails, par exemple « Likely source · 3:34 · Others ». Quand IndexOne sait dans quelle mesure la parole y a été bien reconnue, il ajoute **audio: clear** ou **audio: unclear**. Une source peu claire mérite une écoute avant que vous vous fiiez à l'affirmation.

Un receipt pointe vers la source *probable* : la partie de la transcription qui correspond le mieux à l'affirmation. Une ligne de la note sans receipt n'a pas été associée à un moment précis, par exemple parce qu'elle résume plusieurs parties de la réunion. C'est un signal pour la vérifier, pas la preuve qu'elle est fausse.

## Les receipts ailleurs

- **Personnes et projets.** Les détails d'une personne ou d'un projet dans le graphe incluent un historique des modifications. Chaque entrée renvoie à sa réunion d'origine. Voir [Graphe, personnes et analytics](/docs/graph-and-analytics/).
- **Ask Ivy.** Les réponses listent leurs **Sources**, c'est-à-dire les réunions et les notes dont elles viennent. Voir [Découvrir Ivy](/docs/ivy/).

## Signaler les affirmations non étayées

Pour une seconde vérification, activez **Flag potentially unsupported claims** dans Settings › Notes. Après avoir rédigé une note, IndexOne la compare à la transcription de la réunion et marque les lignes qui peuvent demander une relecture. La vérification s'exécute sur votre Mac et n'ajoute aucune requête vers le cloud. Ses seuils sont prudents et pas encore calibrés : un marqueur n'est donc pas la preuve qu'une affirmation est vraie ou fausse.

## Receipts et dossiers verrouillés

Les receipts suivent la réunion à laquelle ils appartiennent. Quand une réunion est dans un dossier verrouillé, sa note, sa transcription et son audio, et donc ses receipts, restent masqués tant que vous ne déverrouillez pas le dossier. Voir [Le modèle de verrouillage](/docs/lock-model/).
