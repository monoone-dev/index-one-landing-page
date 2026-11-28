---
title: Installation et mises à jour
description: Téléchargez et vérifiez le DMG d'IndexOne, installez-le, gardez-le à jour depuis l'app et déplacez votre bibliothèque vers un nouveau Mac sans rien perdre.
keywords: installation, télécharger, dmg, sha256, somme de contrôle, mise à jour, intel, apple silicon, nouveau mac, migrer, restaurer, murmur
---

IndexOne est fourni sous forme de DMG signé et, depuis la version 3.8, se met à jour depuis l'app. Cette page couvre la première installation, les mises à jour et le passage à un nouveau Mac.

## Télécharger

Téléchargez le dernier DMG et `SHA256SUMS.txt` depuis la [dernière version](https://github.com/monoone-dev/index-one-landing-page/releases/latest). Le DMG est signé et notarisé par Apple.

IndexOne 3.31 fonctionne sur les Mac Apple Silicon (M1 ou plus récent) avec macOS 13.4 ou plus récent.

### Vérifier le téléchargement

Placez le DMG et `SHA256SUMS.txt` dans le même dossier, ouvrez Terminal dans ce dossier et exécutez :

```
shasum -a 256 -c SHA256SUMS.txt
```

La ligne du DMG doit se terminer par `OK`. Sinon, supprimez le fichier et téléchargez-le de nouveau.

## Installer

1. Ouvrez le DMG. Il s'ouvre sous la forme d'une fenêtre d'installation.
2. Faites glisser IndexOne sur Applications.
3. Ouvrez IndexOne depuis Applications.

Le premier lancement affiche une courte configuration. Vous choisissez le modèle vocal et l'IA pour On this Mac, et vous pouvez activer les modèles d'Ivy sur l'appareil. [Votre premier enregistrement](/docs/first-recording/) vous guide pas à pas.

## Mises à jour

Depuis la version 3.8, IndexOne se met à jour dans l'app. Vous n'avez plus à télécharger chaque version à la main.

- **Settings › About › Software update** propose **Check for updates**. Quand une nouvelle version existe, il l'indique, avec un lien vers ses notes de version.
- **Download** récupère la mise à jour et vérifie sa signature. Quand « Signature verified. Ready to install. » s'affiche, choisissez **Install update**.
- Quand la mise à jour est installée, choisissez **Restart now**, ou redémarrez plus tard.

IndexOne vous prévient aussi quand une mise à jour est recommandée ou obligatoire.

Terminez d'abord tout enregistrement ou traitement en cours. IndexOne n'installe pas et ne redémarre pas tant qu'il y en a un.

IndexOne demande aussi une fois au lancement à GitHub s'il existe une version plus récente. La requête n'envoie ni notes, ni réunions, ni rien de ce que vous avez écrit, mais elle nomme l'app et la version que vous utilisez. Désactivez-la avec **Check for updates on launch** dans Settings › Privacy & Security. **Check for updates** dans Settings › About continue de fonctionner dans les deux cas.

> [!NOTE]
> Si vous utilisez une version antérieure à la 3.8, téléchargez une fois le DMG actuel à la main. Les versions suivantes arriveront dans l'app.

### Mac Intel

Depuis la version 3.19, IndexOne fonctionne uniquement sur Apple Silicon (M1 ou plus récent). Les Mac Intel ne sont plus pris en charge. La version 3.18.0 a été la dernière à fonctionner sur les Mac Intel, et la mise à jour dans l'app ne propose de nouvelles versions que sur un Mac pris en charge.

### Passer de Murmur à IndexOne

IndexOne s'appelait Murmur avant la version 3.0. Si vous avez encore Murmur.app, IndexOne s'installe à côté et ouvre la même bibliothèque : notes, enregistrements, dossiers, réglages et clés du Keychain restent où ils sont. Les deux apps ne peuvent pas fonctionner en même temps. Une fois qu'IndexOne a démarré, vous pouvez supprimer Murmur.app.

Une bibliothèque plus ancienne peut aussi nécessiter une **Ivy engine migration** unique. IndexOne affiche un avis quand c'est le cas, et la migration se trouve aussi dans Settings › About.

## Passer à un nouveau Mac

Ce qui se déplace dépend de l'endroit où vit votre travail.

- **Personal et les organisations** vivent dans votre compte IndexOne. Connectez-vous sur le nouveau Mac et ils s'y ouvrent, avec une copie récente sur ce Mac.
- **On this Mac** vit uniquement sur votre ancien Mac. Déplacez-le avec une sauvegarde restaurable.

Pour déplacer On this Mac :

1. Sur votre ancien Mac, ouvrez Settings › Backups et créez une sauvegarde avec **Restorable in IndexOne** activé.
2. Copiez le dossier `index-one.backup` sur le nouveau Mac.
3. Sur le nouveau Mac, ouvrez Settings › Imports › IndexOne backup et choisissez ce dossier. Une sauvegarde restaurable reconstruit vos espaces, projets, dossiers, notes et réunions tels qu'ils étaient.
4. Gardez la bibliothèque de votre ancien Mac jusqu'à ce que vous ayez vérifié que tout est arrivé.

> [!WARNING]
> Une sauvegarde exclut les dossiers verrouillés, la corbeille, les tâches et les éléments partagés avec vous. Retirez le verrou d'un dossier avant la sauvegarde si vous voulez qu'il soit déplacé. Voir [Sauvegardes](/docs/backups/).

Si IndexOne trouve une bibliothèque chiffrée dont il ne peut pas lire la clé, ce qui arrive en général après avoir copié une bibliothèque sur un nouveau Mac, il refuse de créer une nouvelle clé : aucune réunion ne devient donc illisible. Restaurez plutôt depuis une sauvegarde, comme ci-dessus.
