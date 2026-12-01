---
title: Limites connues
description: Ce qu’IndexOne ne fait pas ou exige pour fonctionner : Mac et macOS, durée d’enregistrement, mémoire, comptes et confidentialité.
keywords: limites connues, prérequis, apple silicon, intel, macos, limite d’enregistrement, mémoire, hors ligne, masquage des noms, limites
---

Cette page énonce simplement les limites d’IndexOne que vous pouvez rencontrer. Chacune est exacte pour l’application telle qu’elle est livrée.

## Mac et macOS

- IndexOne fonctionne sur les Mac Apple Silicon (M1 ou ultérieur) avec macOS 13.4 ou plus récent. Les Mac Intel ne sont plus pris en charge depuis la 3.19. Voir [Installation et mises à jour](/docs/install-and-updates/).
- L’enregistrement de l’écran nécessite macOS 14 ou plus récent et le plugin Screen recording. Sur les systèmes plus anciens, l’option est masquée. Voir [Enregistrement de l’écran](/docs/screen-recording/).

## Enregistrement

- Un enregistrement traité sur ce Mac s’arrête au bout de 4 heures. IndexOne vous prévient avant d’atteindre la limite.
- Un enregistrement traité sur les serveurs d’IndexOne, avec Ivy on the web, s’arrête au bout de 2 heures.
- Quand le stockage de votre compte IndexOne est plein, les nouveaux téléversements et enregistrements vers votre compte sont suspendus jusqu’à ce que vous libériez de l’espace. Voir [Stockage](/docs/storage/).
- Si une organisation désactive le traitement sur les serveurs d’IndexOne, un enregistrement placé dans cette organisation n’obtient ni transcription ni note du serveur tant qu’un propriétaire ou un administrateur ne le réactive pas.

## Ivy on this Mac

- Chaque modèle d’Ivy a besoin d’une quantité minimale de mémoire. Si votre Mac en a moins que ce que le modèle demande, Settings › AI Models affiche « This Mac doesn't have enough memory for Ivy ». IndexOne choisit un modèle adapté à la mémoire de votre Mac. Voir [Modèles d’IA](/docs/ai-models/).
- Les modèles sont téléchargés une seule fois avant de pouvoir fonctionner. D’ici là, Ivy on this Mac n’est pas disponible.

## Comptes et internet

- Les espaces Personal et d’organisation exigent que vous soyez connecté, ainsi qu’une connexion au premier chargement. Ensuite, leur copie sur ce Mac s’ouvre hors ligne, et vos modifications sont envoyées dès que vous êtes de nouveau en ligne.
- Ivy on the web a besoin d’une connexion.
- Parcourir et installer des plugins et des compétences Ivy nécessite votre compte IndexOne. Les plugins installés continuent de fonctionner hors ligne.

## Contrôles de confidentialité

- Le masquage des noms est désactivé tant que vous n’avez pas téléchargé son modèle, et il ne couvre que les noms en polonais et en anglais. Il ne peut pas fonctionner pendant un enregistrement ; voir [Masquage des données et traitement dans le cloud](/docs/redaction/).
- Les visages, l’écriture manuscrite et tout ce qui est visible dans une image ne peuvent pas être masqués. Les images ne quittent le Mac que si vous activez **Send note images to the AI model**, ou si vous autorisez Claude Code ou Codex à regarder les images d’une vidéo que vous importez. Dans les espaces Personal et d’organisation, Study notes et les questions sur des images envoient les images ou images de vidéo sélectionnées au fournisseur d’IA dans le cloud.
- Une fois le traitement dans le cloud autorisé, Settings n’a aucun interrupteur pour le retirer. Pour arrêter, choisissez Ivy on this Mac pour chaque espace de travail.
- Le verrouillage de l’application n’arrête ni l’enregistrement ni les applications connectées. Une application d’IA connectée via le serveur MCP local peut toujours lire les espaces que vous avez autorisés pendant que l’application est verrouillée. Voir [Verrouillage de l’application et Touch ID](/docs/app-lock/).
- Les verrous et la protection ne sont disponibles que dans On this Mac, pas dans les espaces Personal ou d’organisation.

## Sauvegardes et passage à un nouveau Mac

- Les sauvegardes excluent les dossiers verrouillés, même déverrouillés pour la session en cours. La corbeille, les tâches et les éléments partagés avec vous n’y figurent pas non plus. Tout le reste est enregistré sans chiffrement dans le dossier que vous choisissez. Voir [Sauvegardes](/docs/backups/).
- La clé qui chiffre votre bibliothèque reste dans le trousseau de votre ancien Mac. Pour passer à un nouveau Mac, créez une sauvegarde avec **Restorable in IndexOne** activé, puis restaurez-la sur le nouveau Mac depuis Settings › Imports.
