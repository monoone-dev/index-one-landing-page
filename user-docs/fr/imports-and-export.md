---
title: Imports et export
description: Importez des notes depuis Notion, Obsidian, Apple Notes ou Markdown, importez des transcriptions, passez par IndexOne sur le web et exportez en PDF.
keywords: import, transcription, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, sauvegarde, restauration, indexone sur le web, indexone.tar, export, pdf, migrer
---

Settings › Imports permet d’importer des notes depuis d’autres applications et de déplacer des dossiers entre votre Mac et IndexOne sur le web. Une réunion peut aussi sortir de l’application en Markdown ou en PDF.

![Settings › Imports avec la section IndexOne on the web et la section Import from another app, Notion sélectionné](shot:settings-imports "Settings › Imports")

## Importer depuis une autre application

Tout import depuis une autre application se fait sur votre Mac. Rien n’est envoyé en ligne. Choisissez une source à gauche :

| Source | Que faire |
| --- | --- |
| Notion | Dans Notion, utilisez Settings › Workspace › General › Export all workspace content, au format **Markdown & CSV**, avec **Create folders for subpages** activé. Choisissez ensuite **Choose export .zip…** pour l’archive que Notion vous envoie par e-mail, ou **Choose unpacked folder…**. |
| Obsidian | Choisissez le dossier du coffre. Les `[[wikilinks]]` et le front matter sont déjà au format utilisé par IndexOne : rien n’est réécrit. Les réglages `.obsidian` et `.trash` sont ignorés. |
| Apple Notes | Choisissez **Read my Notes**. Notes n’a pas d’export : IndexOne interroge donc directement l’application, et macOS demande votre autorisation la première fois. |
| Markdown files | Choisissez n’importe quel dossier de fichiers `.md`. Chaque fichier `.md` qu’il contient, sous-dossiers compris, devient une note. Les images PNG et WebP auxquelles les notes renvoient sont importées aussi. |
| Meeting transcript | Voir ci-dessous. |
| IndexOne backup | Restaure une sauvegarde faite dans Settings › Backups. Voir ci-dessous. |

### Vérifier avant d’importer

Chaque import est planifié avant que quoi que ce soit ne soit écrit. **What this will do** indique combien de nouvelles notes seront créées, combien sont **already here — will update**, et les pièces jointes qui seront importées. Choisissez où placer les notes sous **Import into**, et activez **Mirror the source tree** pour conserver l’imbrication des dossiers d’origine. Choisissez ensuite **Import** (pour une sauvegarde, **Restore**).

Relancer un import ne crée aucun doublon : les notes déjà importées sont mises à jour. Si vous interrompez un import, ce qui a déjà été importé est conservé, et le relancer reprend le reste. IndexOne n’écrit pas dans un dossier verrouillé ; déverrouillez-le d’abord.

Les notes importées sont des notes ordinaires : rangées dans un dossier, consultables par la recherche, liables, et lisibles par Ivy.

### Importer une transcription de réunion

Si vous avez une transcription mais pas d’enregistrement, IndexOne peut en faire une réunion. Il lit les transcriptions exportées depuis Teams, Zoom ou Google Meet, les fichiers de sous-titres (`.vtt` ou `.srt`) et le texte brut.

1. Dans Settings › Imports, choisissez l’import de transcription et sélectionnez le fichier.
2. Saisissez la date de la réunion. Si elle manque, IndexOne affiche une erreur sous le champ.
3. Choisissez un dossier, ou laissez la réunion sans classement.

IndexOne ouvre la nouvelle réunion avec ses horodatages et ses intervenants, puis rédige la note.

### Restaurer une sauvegarde IndexOne

Choisissez le dossier `index-one.backup` (la sauvegarde la plus récente qu’il contient est utilisée) ou l’un de ses dossiers datés.

- Une sauvegarde faite avec **Restorable in IndexOne** activé reconstruit vos espaces, projets, dossiers, notes et réunions exactement comme ils étaient. Les dossiers qui existent déjà avec le même nom sont réutilisés : rien n’est dupliqué.
- Toute autre sauvegarde remet les notes dans un nouveau dossier **Restored from backup**, avec les notes de réunion et les transcriptions dans un dossier **Meetings** et les images rattachées de nouveau : rien de ce que vous avez déjà n’est écrasé.

C’est aussi ainsi que vous déplacez On this Mac vers un nouveau Mac ; voir [Installation et mises à jour](/docs/install-and-updates/#moving-to-a-new-mac) et [Sauvegardes](/docs/backups/).

## IndexOne sur le web

La section **IndexOne on the web** déplace des dossiers entre votre Mac et app.index-one.io.

### Copier vers IndexOne sur le web

1. Choisissez **Export for the web…** et sélectionnez les dossiers à copier.
2. Choisissez **Save file…**. IndexOne les enregistre dans un seul fichier `.indexone.tar`. Tout reste aussi sur votre Mac.
3. Sur app.index-one.io, ouvrez Settings › Imports, choisissez **Import from IndexOne desktop** et sélectionnez le fichier.

Le fichier contient vos notes, avec leur historique, et vos réunions avec leur transcription et leur note d’IA. Les enregistrements audio et d’écran restent sur votre Mac, et les tâches, les projets et la mémoire d’Ivy ne sont pas inclus.

### Importer depuis IndexOne sur le web

1. Téléchargez un export depuis app.index-one.io.
2. Dans Settings › Imports, choisissez **Choose file…** sous **Import from IndexOne on the web** et ouvrez-le.
3. IndexOne vérifie tout le fichier et montre ce que contient chaque espace et la part que vous avez déjà. Pour chaque espace, choisissez un nouveau dossier ou un dossier existant.
4. Chaque espace devient un dossier sur votre Mac. Les éléments déjà importés sont ignorés.

L’import apporte les notes, les réunions avec leur transcription et leur note d’IA, et les documents téléversés. L’audio est repris quand le web l’a encore. IndexOne refuse un fichier endommagé ou modifié avant d’écrire quoi que ce soit, et un dossier verrouillé ne peut pas recevoir d’import.

## Exporter une réunion ou vos notes

Une réunion peut sortir d’IndexOne toute seule. Dans le menu **More** de la réunion :

- **Copy Markdown** copie la note dans le presse-papiers.
- **Save Markdown…** l’enregistre en fichier `.md`.
- **Save as PDF** l’enregistre en PDF.

Pour exporter toutes vos notes d’un coup, faites une sauvegarde : elle écrit les notes, les notes de réunion et les transcriptions en fichiers `.md` simples dans un dossier de votre choix. Voir [Sauvegardes](/docs/backups/).
