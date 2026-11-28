---
title: Sauvegardes et Health Check
description: Sauvegardez tout ce qui est sur ce Mac en Markdown simple, restaurez-le dans IndexOne sur ce Mac ou sur un nouveau, et vérifiez que tout fonctionne.
keywords: sauvegarde, sauvegardes, restaurer, restorable in indexone, markdown, front matter, index-one.backup, nouveau mac, health check, autorisations, modèles, base de données chiffrée
---

Settings › Backups conserve une copie complète et lisible de vos données sous forme de fichiers Markdown simples. Settings › Health Check montre d'un coup d'œil si tout ce dont IndexOne a besoin fonctionne.

## Tout sauvegarder

Choisissez **Create backup** dans Settings › Backups et sélectionnez un dossier. IndexOne y enregistre un dossier `index-one.backup`. Chaque sauvegarde est un nouveau dossier daté : les sauvegardes précédentes ne sont donc jamais écrasées.

Une sauvegarde contient :

- **Meetings** : chaque note de réunion et sa transcription complète.
- **Notes** : vos notes et documents, avec leur arborescence de dossiers.
- **Images** : toutes les images, liées depuis les notes qui les utilisent.

Tout est écrit en fichiers `.md` simples, avec le YAML front matter de la note et des `[[wikilinks]]` entre les notes : vous pouvez donc l'ouvrir dans n'importe quelle app Markdown.

La corbeille, les tâches et les éléments partagés avec vous ne sont pas inclus. Les dossiers verrouillés sont toujours exclus, même si vous les avez déverrouillés pour cette session.

IndexOne affiche la progression pendant l'opération, puis le nombre de fichiers et leur emplacement, avec **Show in Finder**. **Your backups** liste vos sauvegardes précédentes.

### Restorable in IndexOne

Laissez **Restorable in IndexOne** activé pour que la sauvegarde puisse être restaurée. Cette option ajoute un fichier `index-one-backup.json` qui enregistre vos Spaces, projets, dossiers, notes et réunions avec leurs transcriptions. Sans lui, la sauvegarde ne contient que les fichiers `.md` : lisibles dans n'importe quelle app, mais leur importation restitue les notes sans la structure de vos workspaces ni vos réunions.

## Restaurer une sauvegarde

Ouvrez Settings › Imports et choisissez **Restore an IndexOne backup**. Sélectionnez le dossier `index-one.backup` (la sauvegarde la plus récente qu'il contient est utilisée) ou l'un de ses dossiers datés. Vous voyez ce qui va se passer avant que quoi que ce soit soit écrit.

- Une sauvegarde faite avec **Restorable in IndexOne** activé reconstruit exactement vos Spaces, projets, dossiers et réunions, chaque transcription étant à sa place. Les dossiers déjà présents ici avec le même nom sont réutilisés : rien n'est dupliqué.
- Toute autre sauvegarde revient dans un nouveau dossier **Restored from backup** : les notes vont dans leurs dossiers de workspace, les notes de réunion et les transcriptions dans un dossier **Meetings**, et les images sont rattachées de nouveau. Rien de ce que vous avez déjà n'est écrasé.

Voir [Imports et export](/docs/imports-and-export/) pour les autres sources d'importation.

### Passer à un nouveau Mac

Votre bibliothèque est chiffrée avec une clé conservée sur votre Mac. Pour passer à un nouveau Mac, créez une sauvegarde sur l'ancien avec **Restorable in IndexOne** activé, puis restaurez-la sur le nouveau depuis Settings › Imports. Gardez la bibliothèque de l'ancien Mac jusqu'à ce que vous ayez vérifié le nouveau.

Si IndexOne trouve une bibliothèque chiffrée dont il ne peut pas lire la clé, il ne crée pas de nouvelle clé : aucune réunion ne devient donc illisible, et il vous explique ces étapes.

## Health Check

Settings › Health Check s'exécute à son ouverture, puis chaque fois que vous choisissez **Run again**. Un résumé en haut indique si tout ce qui est important est connecté, si quelque chose demande votre attention, ou si un élément important ne fonctionne pas. Les vérifications sont regroupées en **Needs attention**, **Working** et **Optional**.

Il vérifie :

- la base de données chiffrée et son intégrité
- les clés du moteur d'Ivy
- le fournisseur d'IA pour les notes
- la connexion pour les autres apps (le [serveur MCP local](/docs/mcp/))
- la connexion à votre compte
- l'accès au microphone, l'enregistrement de l'écran et de l'audio système, et l'accès au calendrier
- le modèle de reconnaissance vocale, le modèle d'Ivy sur l'appareil, le modèle de recherche sémantique et le modèle de masquage des noms

Les plugins installés peuvent ajouter leurs propres vérifications ; le plugin Screen recording vérifie son autorisation.

La plupart des lignes proposent une solution. Une autorisation manquante offre **Allow** ou **Open System Settings**, et un modèle ou un réglage manquant a un bouton qui ouvre la bonne section de Settings. Si la vérification de la base de données détecte un problème, elle vous demande de faire une sauvegarde avant que quoi que ce soit d'autre change.
