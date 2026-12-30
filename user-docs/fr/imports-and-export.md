---
title: Importation et export
description: Importez vos notes depuis Notion, Obsidian, Apple Notes ou Markdown, des enregistrements et transcriptions, et sauvegardez ou déplacez vos données.
keywords: importer, exporter, notion, obsidian, apple notes, markdown, transcription, vtt, srt, vidéo, enregistrement, sauvegarde, restaurer, archive pour le web, pdf
---

Vous pouvez importer des notes, des transcriptions et des enregistrements, enregistrer votre travail dans des fichiers et le déplacer entre votre Mac et votre compte.

## Importer les notes d’une autre app

Ces étapes concernent l’app Mac.

1. Ouvrez Réglages › Importer des données.
2. Sous **Source**, choisissez Notion, Obsidian, Apple Notes ou Fichiers Markdown.
3. Choisissez **Choisir et analyser**. IndexOne montre ce qui est nouveau et ce qui sera mis à jour.
4. Choisissez le dossier de destination.
5. Lancez l’importation. Si vous l’arrêtez en cours, les notes déjà importées restent.

![Les réglages d’importation avec le choix de la source et le bouton d’analyse](shot:settings-imports "Réglages › Importer des données")

À savoir sur chaque source :

- **Notion** : exportez d’abord tout l’espace de travail depuis Notion au format **Markdown & CSV**, avec des dossiers pour les sous-pages. Les bases de données sont ignorées.
- **Obsidian** : choisissez le dossier de votre coffre. IndexOne ne modifie pas ses fichiers.
- **Apple Notes** : macOS vous demande d’autoriser l’accès.
- **Fichiers Markdown** : chaque fichier `.md` du dossier et de ses sous-dossiers est lu, avec les images PNG et WebP liées.

Une importation est une copie ponctuelle. Les changements ultérieurs dans l’autre app ne sont pas repris. Un dossier verrouillé ne peut pas recevoir d’importation tant que vous ne l’avez pas déverrouillé.

## Importer une transcription ou un enregistrement

- **Transcription** : choisissez Créer › **Importer une transcription** et un fichier `.vtt`, `.srt`, `.docx` ou `.txt`. Vérifiez le titre, la date et les intervenants avant d’enregistrer.
- **Enregistrement** : choisissez Créer › **Charger un enregistrement** et un fichier MP4, MOV ou M4V, un à la fois. IndexOne en fait une réunion, et vous pouvez ajouter des captures tirées de la vidéo.

> [!IMPORTANT]
> Dans un compte, le son et la vidéo d’un enregistrement importé sont stockés sur les serveurs d’IndexOne. Vous confirmez d’abord que vous avez le droit d’utiliser cet enregistrement.

## Enregistrer une copie de votre travail

1. Sur votre Mac, ouvrez Réglages › Copies et export.
2. Choisissez un format : **Markdown + structure**, **Markdown seul** ou **Archive pour le web**.
3. Choisissez **Enregistrer une copie**.

La copie ne contient pas la corbeille, les tâches, les contenus d’autres personnes ni les dossiers protégés. Pour garder des copies que vous pourrez restaurer, consultez [Sauvegardes](/docs/backups/).

Pour en restaurer une, ouvrez Réglages › Importer des données et choisissez **Sauvegarde IndexOne** comme source.

## Exporter une réunion ou une note

Dans une réunion, choisissez ⋯ › **Exporter** puis ce qu’il faut enregistrer. Selon la réunion, vous pouvez choisir Markdown, PDF, son, ou vidéo avec son.

Pour une note de votre compte, ouvrez ⋯ › Plus › **Enregistrer le Markdown…**.

Les fichiers exportés sortent de la protection de l’app, y compris de tout verrou que vous avez posé.

## Déplacer du travail de votre Mac vers votre compte

1. Dans Réglages › Copies et export, choisissez **Archive pour le web** puis **Enregistrer une copie**.
2. Sélectionnez les dossiers et choisissez **Enregistrer le fichier…**.
3. Dans votre compte sur le web, ouvrez Réglages › Importer des données, choisissez **Archive from the Mac** comme source et sélectionnez le fichier.

L’archive contient les notes avec leur historique et les réunions avec leur transcription et leur note d’Ivy. Elle ne contient ni le son, ni les enregistrements d’écran, ni les tâches, ni les projets, ni la mémoire d’Ivy. Les dossiers verrouillés et les réunions sans transcription restent sur votre Mac.

## Déplacer du travail du web vers votre Mac

1. Sur le web, passez au lieu à copier et ouvrez Réglages › Copies et export. Sous **Export depuis le serveur**, choisissez **Prepare** puis **Télécharger**. Seuls les propriétaires et les administrateurs peuvent télécharger une organisation.
2. Sur votre Mac, ouvrez Réglages › Importer des données et choisissez **Archive du web** comme source.
3. Choisissez **Choisir et analyser** et sélectionnez un dossier.

Chaque espace devient un dossier. Les éléments déjà importés sont ignorés. Le son est repris si le web l’a encore.

## Pages associées

- [Stockage](/docs/storage/)
- [Ce qui quitte votre Mac](/docs/data-flow/)
