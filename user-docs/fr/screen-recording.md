---
title: Le plugin Screen recording
description: Enregistrez votre écran avec une réunion, choisissez un écran, une fenêtre ou une app, relisez-le avec la transcription et ajoutez des images à la note.
keywords: enregistrement d'écran, screen recording, plugin, voix et écran, sélecteur de source, masquer indexone, onglet recording, lecteur, enregistrer la vidéo, écrans dans les notes d'ia, images, résolution, fréquence d'images, macos 14
---

Le plugin gratuit Screen recording enregistre votre écran en même temps que votre voix. La vidéo se lit en synchronisation avec la transcription, et quelques images clés peuvent être ajoutées à la note. Tant que vous n'avez pas installé le plugin, les commandes d'enregistrement d'écran sont masquées. L'enregistrement de l'écran sur un Mac est gratuit ; sauvegarder des enregistrements d'écran dans le cloud nécessite Personal ou Team.

## L'installer

1. Connectez-vous à votre compte IndexOne. Les plugins demandent un compte ; une fois installés, ils continuent de fonctionner quand votre Mac est hors ligne.
2. Ouvrez **Plugins** dans la barre de gauche et choisissez **Screen recording**.
3. Choisissez **Install** et indiquez où il doit fonctionner : On this Mac, Personal ou une organisation. Le plugin ne fonctionne que dans les espaces où vous l'installez, et chaque espace a ses propres réglages. Seuls les administrateurs d'une organisation peuvent l'installer pour elle.

Voir [Plugins](/docs/plugins/) pour le fonctionnement général des plugins.

> [!NOTE]
> Enregistrer votre écran sur le Mac demande macOS 14 ou plus récent. Sur macOS 13, l'option affiche « Voice + screen needs macOS 14 or later. » La première fois, macOS vous demande d'autoriser IndexOne sous Screen & System Audio Recording ; le sélecteur de source a un bouton qui ouvre le bon endroit dans System Settings.

## Voix seule ou voix + écran

Sur l'écran Record et dans la barre d'enregistrement, choisissez ce qu'il faut enregistrer :

- **Voice** : votre microphone et l'audio du système, comme d'habitude.
- **Voice + screen** : la même chose, plus l'écran.

Le choix par défaut pour les nouveaux enregistrements se règle dans les réglages du plugin.

## Choisir une source

Avec Voice + screen, un sélecteur de source s'ouvre. Ses onglets listent vos écrans (**Entire screen**), des fenêtres seules (**Window**) de tous les bureaux, et des apps (**App**), avec des vignettes en direct et un champ de recherche. Il mémorise la dernière source utilisée.

Une fenêtre réduite, masquée ou placée sur un autre bureau est signalée comme telle. Si macOS ne peut pas la capturer, IndexOne enregistre votre voix seule et vous le dit.

Pendant l'enregistrement, vous pouvez :

- **Hide screen** : arrêter un moment d'enregistrer l'image. Votre voix continue d'être enregistrée.
- **Change source** : passer à un autre écran, une autre fenêtre ou une autre app. Votre voix continue d'être enregistrée sans coupure.

### Masquer IndexOne dans les enregistrements

Quand vous enregistrez un écran entier, **Hide IndexOne from recordings** (dans l'onglet Entire screen du sélecteur et dans les réglages du plugin) décide si la fenêtre principale d'IndexOne apparaît dans la vidéo. Ce réglage est activé par défaut. Désactivez-le si vous voulez enregistrer IndexOne lui-même. La barre d'enregistrement et les autres surcouches d'IndexOne ne sont jamais enregistrées. Le réglage prend effet immédiatement, y compris pendant un enregistrement.

## La relire

Une réunion avec un enregistrement d'écran a un onglet **Recording**. Le lecteur joue la vidéo de l'écran en synchronisation avec l'audio, et la chronologie a une piste **Screen** : cliquez dessus pour aller à un moment précis. Les parties hachurées de la piste montrent où l'écran était masqué et où seule votre voix a été enregistrée.

Vous pouvez ancrer le lecteur, le réduire en mini-lecteur, l'afficher en image dans l'image ou en plein écran, ou le fermer.

Pour garder une copie, choisissez **Save video…** dans le menu More de la réunion. Il enregistre la vidéo de l'écran avec l'audio de la réunion.

## Les écrans dans vos notes

Quand une réunion a un enregistrement d'écran, IndexOne choisit les moments où l'écran comptait et ajoute à la note quelques images tirées de ces moments.

L'interrupteur est **Screens in AI notes**, dans les réglages du plugin, sous **All your devices**. Il est activé par défaut et enregistré dans votre compte.

> [!NOTE]
> Sur votre Mac, le texte de chaque image est lu et utilisé comme texte. Les images elles-mêmes ne vont à l'IA que si vous choisissez **Allow sending images**, et seul Claude Code les reçoit, jusqu'à 36 images par note de réunion. Codex et Ivy on this Mac reçoivent le texte reconnu. Les visages, l'écriture manuscrite et tout ce qui est visible dans une image ne peuvent pas être masqués comme du texte. Chaque envoi est listé sous What leaves this Mac dans Analytics. Voir [Masquage](/docs/redaction/).

## Réglages

Ouvrez Settings et choisissez **Screen recording** sous Plugins. Les réglages **This Mac** restent sur cet appareil :

| Réglage | Options |
| --- | --- |
| Default mode | Voice ou Voice + screen |
| Quality | 1080p ou 720p, chacun avec sa taille par heure |
| Frame rate | 15 fps ou 30 fps, chacun avec sa taille par heure |
| Hide IndexOne from recordings | Activé ou désactivé |

La page indique aussi environ combien d'heures d'écran tiennent dans votre espace libre, et si macOS autorise IndexOne à enregistrer votre écran.

## Stockage et dossiers verrouillés

Les vidéos d'écran restent sur votre Mac, comme l'audio. Dans un dossier verrouillé, elles sont chiffrées avec la chronologie des titres de fenêtres.

La vidéo d'écran compte dans la limite de stockage de Settings › Storage. Quand IndexOne y libère de l'espace, il supprime d'abord la vidéo d'écran des enregistrements les plus anciens, puis leur audio. Les notes et les transcriptions sont conservées, et la réunion indique que la vidéo a été supprimée pour économiser de l'espace. Voir [Stockage](/docs/storage/).
