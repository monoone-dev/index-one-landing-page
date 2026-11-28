---
title: Mode développeur et diagnostics
description: Activez le mode développeur pour lire le journal de l'app IndexOne, le filtrer et enregistrer un lot de diagnostics quand vous devez étudier un problème.
keywords: mode développeur, journaux, journal de l'app, lot de diagnostics, débogage, plantage, dépannage, conservation, session précédente, afficher dans le finder
---

Le mode développeur est désactivé par défaut. Activez-le quand quelque chose s'est mal passé et que vous voulez voir ce que l'app a réellement fait. Il ne change rien à la façon dont IndexOne enregistre, transcrit ou rédige les notes.

## Activer le mode développeur

Dans Settings › Developer, activez **Developer mode**. Un groupe **Developer mode** contenant le journal de l'app apparaît dans la barre latérale. Vous pouvez aussi choisir **Open logs** dans la ligne **Logs** de la même page.

## Le journal de l'app

Le journal est une liste lisible de ce qu'IndexOne a fait pendant son exécution : étapes, compteurs et erreurs. Il contient des identifiants et des noms d'étapes, jamais le texte de vos notes, le texte de vos transcriptions, vos titres ni vos clés.

- Passez de la session **Current** à la session **Previous**. IndexOne conserve le journal de la session précédente afin qu'un plantage puisse être lu après le redémarrage, y compris les dernières lignes d'une exécution qui a planté.
- Filtrez par niveau (**All**, **Errors**, **Warnings**, **Info**, **Debug**) ou par texte du message.
- Cliquez sur une ligne pour voir l'entrée complète, avec son heure, son niveau, sa cible, son message et son texte brut, ainsi que **Copy entry**.
- Utilisez **Auto-refresh**, **Refresh**, **Copy**, **Reveal in Finder** ou **Clear**.

## Combien de temps le journal est conservé

Le journal reste uniquement sur ce Mac. L'afficheur montre les dernières 24 heures ; les entrées plus anciennes restent seulement dans le fichier de journal. Le fichier lui-même supprime les entrées de plus de sept jours et ne dépasse jamais 16 Mo, selon la limite atteinte en premier : une session longue ou bavarde ne peut donc pas remplir le disque.

## Le lot de diagnostics

**Save diagnostics bundle**, sur la page du journal, écrit un fichier texte à côté des journaux ; **Reveal in Finder** ouvre ce dossier. Il contient :

- la version de l'app, le système d'exploitation et l'architecture de la puce
- les réglages du journal
- les noms des fichiers des modèles vocaux présents sur le disque
- les entrées du journal de la session en cours et de la session précédente

Il ne lit que les journaux et les noms de fichiers des modèles, jamais vos notes, enregistrements ni transcriptions. Il peut tout de même contenir des chemins de fichiers de votre Mac, qui peuvent inclure votre nom d'utilisateur macOS.

> [!WARNING]
> Ne joignez pas le lot de diagnostics à un ticket ou à une discussion publics. Décrivez-y le problème, ou utilisez [Send feedback](/docs/feedback/). Si l'équipe a besoin du lot, elle vous le demandera en privé.

Le fichier reste sur votre Mac. Il ne part que si vous choisissez de l'envoyer.
