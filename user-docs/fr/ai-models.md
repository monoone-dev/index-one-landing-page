---
title: Choisir votre IA
description: Choisissez quelle IA rédige vos notes et réponses dans chaque lieu, d’Ivy sur ce Mac ou sur le web à Claude Code, Codex ou votre propre serveur.
keywords: traitement, modèles d’ia, ivy sur ce mac, ivy sur le web, claude code, codex, traitement cloud, whisper, modèle de transcription, télécharger ivy
---

Vous décidez quelle IA rédige vos notes et vos réponses, et si cela se fait sur votre Mac. « Sur ce Mac », Personnel et chaque organisation gardent chacun leur choix.

![La page Traitement des Réglages pour « Sur ce Mac » : Ivy sur ce Mac rédige le texte, avec en dessous les sections Traitement cloud et Images et masquage](shot:settings-ai "Réglages › Traitement")

## Changer l’IA d’un lieu

1. Allez dans le lieu avec le sélecteur en haut de la barre latérale.
2. Ouvrez Réglages › Traitement.
3. À côté de **Qui rédige le texte**, choisissez **Modifier**.
4. Choisissez une IA. IndexOne montre ce qui serait envoyé et où, puis vous demande de confirmer.

Le changement s’applique à partir de la prochaine note ou question. Ce que vous avez déjà ne change pas. **Examiner**, à côté de **Requête d’essai**, montre le trajet actuel de votre texte.

## Ce que fait chaque choix

| Choix | Transcription | Notes et réponses |
| --- | --- | --- |
| **Ivy sur ce Mac** | Sur ce Mac | Sur ce Mac |
| **Ivy sur le web** (Personnel et organisations uniquement) | Sur les serveurs d’IndexOne | Sur les serveurs d’IndexOne |
| **Claude Code** | Sur ce Mac | Envoyées à Claude Code |
| **Codex** | Sur ce Mac | Envoyées à Codex |
| **Serveur d’IA local** (une fois configuré) | Sur ce Mac | Sur le serveur que vous exploitez |

Ivy sur ce Mac est le choix par défaut. Dans Personnel et les organisations, un Mac sans assez de mémoire démarre avec Ivy sur le web.

Avec Ivy sur ce Mac, rien ne va à une IA externe. Dans Personnel ou une organisation, l’enregistrement, la transcription et la note terminés sont tout de même enregistrés dans ce lieu. [Ce qui quitte votre Mac](/docs/data-flow/) en donne le tableau complet.

## Télécharger Ivy

Ivy sur ce Mac a besoin d’un modèle, que vous téléchargez une fois. Ouvrez Réglages › Traitement › Plus. La ligne **Ivy sur ce Mac** indique la taille et un bouton **Télécharger**, ou **Prêt** quand le modèle est en place. Si votre Mac ne peut pas le faire tourner, la ligne l’indique.

## Utiliser Claude Code ou Codex

Les deux utilisent l’outil en ligne de commande installé sur votre Mac et votre propre identifiant.

1. Installez l’outil et connectez-vous. Codex doit être en version 0.147 ou ultérieure.
2. Ouvrez Réglages › Traitement › Plus et consultez sa carte sous **Connexions d’IA**. S’il manque quelque chose, la carte indique quoi faire.
3. Choisissez l’outil sous **Qui rédige le texte**.
4. Si le traitement cloud est désactivé, choisissez **Autoriser et utiliser**.

Cette autorisation couvre les deux outils dans tous les lieux qui les utilisent. Pour la retirer, choisissez **Désactiver** sous **Traitement cloud**. Ensuite, ils ne peuvent plus rédiger de notes ni de réponses tant que vous ne l’autorisez pas à nouveau.

Les e-mails, les numéros de téléphone, les numéros de carte et les numéros de compte bancaire sont masqués avant l’envoi du texte. Les noms ne sont masqués que si le masquage des noms est activé et que le modèle est déjà sur votre Mac. Dans la version 3.42, ce modèle ne peut pas être téléchargé. Consultez [Masquage et traitement cloud](/docs/redaction/).

## Choisir le modèle de transcription

Les transcriptions faites sur votre Mac utilisent Whisper. Ouvrez Réglages › Son et intervenants pour définir la **Langue parlée**, voir le **Modèle sur le Mac** et en télécharger un autre. **Fichier personnel** permet d’utiliser un fichier de modèle Whisper que vous avez déjà.

## Quand une organisation désactive le traitement

Les propriétaires et les administrateurs peuvent désactiver le traitement sur les serveurs d’IndexOne. Ivy sur le web affiche alors « Désactivé par votre organisation » et ne peut pas être choisi. Le traitement sur votre Mac continue de fonctionner. Consultez [Personnel et organisations](/docs/organizations/).
