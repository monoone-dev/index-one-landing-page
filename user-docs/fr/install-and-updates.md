---
title: Installer et mettre à jour IndexOne
description: Installez IndexOne sur votre Mac, vérifiez le téléchargement, gardez l’app à jour et transférez vos notes et réunions d’un ancien Mac vers un nouveau.
keywords: installer, télécharger, dmg, somme de contrôle, mise à jour, check version, redémarrer, nouveau mac, migrer, sauvegarde, restaurer, apple silicon
---

Cette page explique comment installer IndexOne, le tenir à jour et transférer votre travail vers un nouveau Mac. Il faut un Mac avec une puce Apple silicon (M1 ou plus récente) et macOS 13.4 ou ultérieur. Il n’existe pas de version pour les Mac à puce Intel.

## Installer

1. Téléchargez le fichier `.dmg` depuis la [dernière version](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Ouvrez le fichier et faites glisser IndexOne dans votre dossier **Applications**.
3. Ouvrez IndexOne depuis Applications.
4. Suivez la configuration. Consultez [Votre premier enregistrement](/docs/first-recording/).

### Vérifier le téléchargement

Cette étape est facultative. Chaque version contient un fichier nommé `SHA256SUMS.txt`. Enregistrez-le dans le même dossier que le `.dmg`, ouvrez le Terminal dans ce dossier et exécutez :

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

La ligne du `.dmg` doit se terminer par `OK`. Sinon, supprimez le fichier et téléchargez-le à nouveau.

## Mettre à jour

1. Ouvrez Réglages › Mises à jour.
2. Choisissez **Vérifier la version**.
3. S’il existe une version plus récente, choisissez **Télécharger**. IndexOne vérifie la signature du fichier.
4. Choisissez **Installer la mise à jour**.
5. Choisissez **Redémarrer maintenant** quand vous êtes prêt.

Terminez d’abord tout enregistrement ou traitement. IndexOne n’installe pas de mise à jour et ne redémarre pas tant que l’un d’eux est en cours. Pour lire les changements, choisissez **Quoi de neuf ?** sur la même page.

### Vérifier au démarrage de l’app

Allez dans Réglages › Mises à jour › **Plus** et utilisez **Rechercher des mises à jour au lancement**. Quand l’option est activée, IndexOne demande à GitHub, une fois à chaque lancement, s’il existe une nouvelle version. La requête identifie l’app et sa version. Elle ne contient rien de votre contenu.

### Quand IndexOne demande une mise à jour

Un bandeau en haut annonce parfois qu’une nouvelle version est disponible. Choisissez **Mettre à jour et redémarrer** pour tout faire en une étape.

Si votre version ne fonctionne plus avec IndexOne, vous voyez **Mettez à jour IndexOne pour continuer**. Là aussi, choisissez **Mettre à jour et redémarrer**. Vos notes restent sur votre Mac. Un enregistrement en cours n’est pas interrompu : le message attend que vous l’ayez terminé.

Si la mise à jour échoue, téléchargez la dernière version et installez-la par-dessus l’ancienne.

## Passer à un nouveau Mac

Le travail dans Personnel et dans les organisations est dans votre compte. Connectez-vous sur le nouveau Mac pour le voir. Pour le travail de **Sur ce Mac**, faites une copie puis restaurez-la.

Sur l’ancien Mac :

1. Ouvrez Réglages › Copies et export.
2. Choisissez un dossier que vous pourrez transférer sur le nouveau Mac, par exemple sur un disque externe.
3. Réglez le format sur **Markdown + structure**. Les autres formats ne permettent pas de reconstituer vos dossiers.
4. Choisissez **Enregistrer une copie**.

Sur le nouveau Mac :

1. Installez IndexOne et suivez la configuration.
2. Ouvrez Réglages › Importer des données et choisissez **Sauvegarde IndexOne**.
3. Choisissez **Choisir et analyser** et sélectionnez le dossier de la copie.
4. Vérifiez le résumé, puis lancez la restauration.

> [!WARNING]
> La copie ne contient pas les enregistrements audio ni les enregistrements d’écran, les tâches, la corbeille et les dossiers protégés. Avant de la créer, exportez les enregistrements à conserver et retirez la protection des dossiers à emporter. Vérifiez le nouveau Mac avant d’effacer l’ancien.

Consultez [Sauvegardes](/docs/backups/) pour en savoir plus sur les copies et les formats.

## Relancer la configuration

Pour repasser par la configuration du premier lancement, ouvrez Réglages › Mises à jour › **Plus** et choisissez **Relancer la configuration**.
