---
title: Le modèle de verrouillage
description: Comment IndexOne chiffre votre bibliothèque, comment un dossier verrouillé ajoute une seconde clé et ce qui reste masqué tant qu’il est verrouillé.
keywords: modèle de verrouillage, chiffrement, dossier verrouillé, protégé, trousseau, touch id, sqlcipher, aes-256-gcm, partage d’écran, masqué
---

Tout ce qui se trouve dans On this Mac est chiffré au repos. Un Workspace, un dossier, une note ou une réunion verrouillé ajoute une seconde couche avec sa propre clé, libérée uniquement par Touch ID ou par le mot de passe de votre Mac. Cette page explique les deux couches et ce qu’un élément verrouillé affiche encore.

![La barre latérale avec un Workspace verrouillé nommé Personal, qui n’affiche que son nom et un bouton Unlock](shot:spaces-locked "Un Workspace verrouillé affiche son nom et rien d’autre")

## Deux couches de chiffrement

**La bibliothèque.** IndexOne conserve votre bibliothèque dans une base de données chiffrée avec SQLCipher. Sa clé est stockée dans le trousseau de votre Mac et lue au démarrage d’IndexOne, sans demande de Touch ID.

**Les éléments verrouillés.** Quand vous protégez un Workspace, un dossier, une note ou une réunion, son contenu est chiffré une seconde fois avec AES-256-GCM, à l’aide d’une clé propre à ce dossier ou à cet élément. Cette clé est elle-même protégée par une clé du trousseau, libérée uniquement par Touch ID ou par le mot de passe de votre Mac. La façon de protéger et de déverrouiller des éléments est décrite dans [Verrouillage de l’application et Touch ID](/docs/app-lock/).

Chaque élément chiffré est lié au dossier et à la réunion auxquels il appartient : il ne peut donc pas être déplacé ailleurs pour y être lu.

## Ce qui est chiffré dans un élément verrouillé

- Les notes et leur texte.
- Les transcriptions et les chronologies des réunions.
- L’audio enregistré.
- La vidéo de l’écran, avec sa chronologie des titres de fenêtres, si vous avez enregistré votre écran.
- Les fichiers et les images joints aux notes.

Avant qu’IndexOne ne supprime la copie lisible, il déchiffre ce qu’il vient d’écrire et vérifie que cela correspond. Si le Mac plante pendant le verrouillage, votre contenu n’est pas perdu.

## Ce qu’un élément verrouillé affiche

- Un Workspace ou un dossier verrouillé affiche son nom dans la barre latérale et rien d’autre. L’ouvrir indique qu’il est verrouillé et propose **Unlock**.
- Une note ou une réunion verrouillée apparaît dans les listes comme **Protected** à la place de son titre, et un onglet ouvert masque aussi son titre.
- Les étiquettes des réunions d’un dossier verrouillé restent masquées jusqu’à son déverrouillage.
- La corbeille indique combien de ses éléments appartiennent à un dossier verrouillé, mais pas ce qu’ils sont.

## Ce qui reste masqué jusqu’au déverrouillage

Tant qu’un élément est verrouillé, son contenu est exclu :

- de la recherche et de Ask ;
- d’Ivy ;
- du graphe et des personnes et sujets qu’IndexOne repère ;
- des applications d’IA connectées via le serveur MCP local ;
- des sauvegardes. Les dossiers verrouillés sont toujours exclus d’une sauvegarde, même déverrouillés pour la session en cours.

IndexOne n’écrit pas de notes dans un dossier verrouillé. Un enregistrement dont le dossier est verrouillé attend que vous le déverrouilliez avant d’être traité.

## Le déverrouillage vaut pour la session

Le déverrouillage déchiffre l’élément pour cette session seulement. Il se verrouille de nouveau quand vous le verrouillez à la main, après le délai d’inactivité que vous avez choisi, quand l’application se verrouille, et quand vous fermez la fenêtre ou quittez IndexOne. Le verrouillage supprime les copies lisibles. Le contenu chiffré qui se trouve dessous n’est pas modifié.

Quand IndexOne détecte qu’un partage d’écran a commencé, il verrouille de nouveau tous les dossiers et éléments déverrouillés, afin qu’un écran partagé ne les montre pas.

## Si une clé est perdue

Si la clé d’un dossier verrouillé ne peut pas être lue, le dossier propose **Can't unlock? Reset this folder…**. La réinitialisation supprime définitivement les notes, transcriptions et enregistrements audio verrouillés du dossier, et IndexOne ne la fait que si la clé est réellement irrécupérable.

Quand vous passez à un nouveau Mac, la clé de la bibliothèque ne suit pas. Créez une sauvegarde avec **Restorable in IndexOne** activé dans Settings › Backups sur votre ancien Mac, puis restaurez-la depuis Settings › Imports sur le nouveau. Voir [Sauvegardes](/docs/backups/).

## Où s’applique le modèle de verrouillage

Les verrous et la protection s’appliquent à On this Mac. Les espaces Personal et d’organisation sont stockés dans votre compte IndexOne, et c’est là que l’on définit qui peut les ouvrir. Leur copie sur ce Mac est chiffrée. Voir [Ce qui quitte votre Mac](/docs/data-flow/).
