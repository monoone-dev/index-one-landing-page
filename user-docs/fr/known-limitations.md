---
title: Limites connues
description: Vérifiez ce qu’il faut à IndexOne et où il s’arrête, de la version de macOS à la durée d’enregistrement, aux verrous et au travail hors ligne.
keywords: limites connues, configuration requise, apple silicon, macos, durée d’enregistrement, longueur vidéo, mémoire, hors ligne, masquage des noms, sauvegardes
---

Consultez cette page avant de compter sur IndexOne pour quelque chose d’important, ou quand une fonction manque sur votre Mac.

## Mac et macOS

- IndexOne nécessite un Mac avec Apple Silicon (M1 ou plus récent) et macOS 13.4 ou ultérieur. Il ne fonctionne pas sur les Mac Intel.
- L’[enregistrement de l’écran](/docs/screen-recording/) nécessite macOS 14 ou ultérieur.
- Ivy sur ce Mac demande assez de mémoire. Si la vôtre est insuffisante, Réglages › Traitement › Plus indique **Ce Mac n’a pas assez de mémoire pour Ivy.** Vous pouvez y choisir une autre IA. Voir [Choisir votre IA](/docs/ai-models/).

## Durée d’enregistrement

| Ce que vous enregistrez ou importez | Durée maximale |
| --- | --- |
| Un enregistrement dans « Sur ce Mac », ou dans Personnel quand votre Mac fait la transcription | 4 heures |
| Un enregistrement traité sur les serveurs d’IndexOne | 2 heures |
| Un enregistrement destiné à une organisation | 2 heures |
| Une vidéo importée | 2 heures |

IndexOne vous prévient 10 minutes avant qu’un enregistrement n’atteigne sa limite. Pour une réunion plus longue, terminez l’enregistrement et lancez-en un autre. Un manque d’espace dans le compte peut réduire encore cette durée.

## Confidentialité

- **Les noms sont envoyés à une IA externe.** Dans la version 3.42, le modèle de masquage des noms ne peut pas être téléchargé : le masquage ne fonctionne donc que sur les Mac qui l’ont déjà. Même là, des noms peuvent échapper. Voir [Masquage et traitement cloud](/docs/redaction/).
- **Les images ne peuvent pas être masquées.** Si vous autorisez l’envoi d’images, les visages, l’écriture manuscrite et le texte qu’elles contiennent partent tels quels.
- **Le contenu du compte n’est pas chiffré de bout en bout.** Voir [Ce qui quitte votre Mac](/docs/data-flow/).

## Verrous

- Les dossiers protégés ne fonctionnent que dans « Sur ce Mac ».
- Verrouiller l’app n’arrête pas un enregistrement en cours.
- Le partage d’écran est détecté à partir des fenêtres d’apps connues : un partage peut donc échapper à la détection.
- Un dossier protégé ne s’ouvre qu’avec la clé du Trousseau de ce Mac. Si la clé est perdue, le contenu est irrécupérable. Voir [Verrouiller l’app et les dossiers](/docs/app-lock/).

## Sauvegardes

- Les sauvegardes excluent l’audio, les enregistrements d’écran, les tâches, la corbeille et les dossiers protégés.
- Les fichiers de sauvegarde ne sont pas chiffrés.
- Il n’y a pas de sauvegardes programmées. Voir [Sauvegardes](/docs/backups/).

## Travailler hors ligne

- « Sur ce Mac » fonctionne hors ligne une fois les modèles téléchargés, tant que vous utilisez Ivy sur ce Mac.
- Personnel et les organisations demandent une connexion la première fois. Ensuite, vous pouvez ouvrir la copie de votre Mac hors ligne, et vos modifications partent quand vous êtes de nouveau en ligne.
- Claude Code, Codex, Ivy sur le web et les services connectés demandent une connexion.

## Lieux liés à un compte

- Quand le stockage du compte est plein, les nouveaux enregistrements et les envois vers le compte sont suspendus. Voir [Stockage](/docs/storage/).
- Les sources des réponses d’Ivy n’indiquent l’heure dans l’enregistrement que dans Personnel et les organisations. Dans « Sur ce Mac », une source ouvre l’enregistrement sans heure.
