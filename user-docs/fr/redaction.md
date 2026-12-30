---
title: Masquage et traitement cloud
description: Autorisez ou arrêtez le traitement cloud, voyez ce qu’IndexOne retire du texte avant une IA externe et ce que le masquage laisse passer.
keywords: masquage, anonymisation, traitement cloud, masquage des noms, e-mails, numéros de téléphone, numéros de carte, iban, claude code, codex, images, appels aux modèles
---

Quand vous utilisez une IA hors de votre Mac, IndexOne retire d’abord du texte certaines données personnelles. Cette page montre comment autoriser ou arrêter ce trafic, et ce que le masquage laisse passer.

![La page Traitement avec l’IA actuelle, le traitement cloud et les réglages des images](shot:settings-ai "Réglages › Traitement")

## Autoriser ou arrêter le traitement cloud

Claude Code et Codex ne fonctionnent pas tant que vous n’autorisez pas le traitement cloud.

1. Ouvrez Réglages › Traitement.
2. À côté de **Qui rédige le texte**, choisissez **Modifier** et sélectionnez une IA.
3. Lisez où vos notes sont conservées, ce que reçoit l’IA et ce qui est retiré.
4. Choisissez **Autoriser et utiliser**.

L’autorisation couvre Claude Code et Codex dans tous les lieux qui les utilisent. Pour la retirer, choisissez **Désactiver** sous **Traitement cloud**. Ils ne peuvent plus produire de notes ni de réponses tant que vous ne l’autorisez pas à nouveau. Vous pouvez passer à **Ivy sur ce Mac** à la place.

**Examiner**, à côté de **Requête d’essai**, montre à tout moment le trajet actuel.

## Ce qui est toujours retiré

IndexOne recherche ces motifs et les remplace avant l’envoi :

- les adresses e-mail
- les numéros de téléphone
- les numéros de carte
- les numéros de compte bancaire

Les vraies valeurs sont remises dans la note ou la réponse sur votre Mac. Les dates et les montants sont envoyés, car un résumé en a besoin.

Cela s’applique à Claude Code, à Codex, à [votre propre serveur d’IA](/docs/local-ai-server/) sur un autre ordinateur et aux recherches dans les services connectés. Avec Ivy sur ce Mac, rien n’est envoyé, donc rien n’est retiré.

Ivy sur le web fonctionne autrement : vos enregistrements sont envoyés tels quels aux serveurs d’IndexOne. Consultez [Ce qui quitte votre Mac](/docs/data-flow/).

## Les noms

> [!WARNING]
> Dans la version 3.42, le modèle de masquage des noms ne peut pas être téléchargé : vous ne pouvez donc pas activer le masquage des noms pour la première fois. Attendez-vous à ce que les noms soient envoyés à une IA externe. Si un nom ne doit pas quitter votre Mac, utilisez Ivy sur ce Mac.

Le masquage des noms fonctionne toujours sur les Mac qui ont déjà le modèle. Il repère les noms dans les textes en polonais et en anglais et peut en manquer. L’interrupteur est **Masquer les e-mails et les noms avant l’envoi** dans Réglages › Traitement. Les e-mails sont retirés, qu’il soit activé ou non.

Sur ces Mac, le masquage est suspendu pendant un enregistrement. Une question posée à ce moment est retenue. Choisissez **Envoyer sans masquage des noms** pour l’envoyer quand même, ou gardez-la jusqu’à la fin de l’enregistrement.

## Les images

Le texte des images est lu sur votre Mac et envoyé avec le texte de la note, après le retrait des mêmes motifs.

Les images restent sur votre Mac, sauf si vous activez **Envoyer les images des notes au modèle d’IA**, qui fonctionne avec Claude Code, ou si vous autorisez les images d’une vidéo importée. Rien ne peut être masqué à l’intérieur d’une image : ni les visages, ni l’écriture manuscrite, ni les noms sur une diapositive.

## Vérifier ce qui a été retiré

Passez à **Sur ce Mac** et ouvrez Réglages › Appels aux modèles. **Motifs supprimés** indique le total. **Détails**, à côté d’un appel, liste le nombre d’e-mails, de numéros de téléphone, de cartes et de noms retirés, et signale quand les noms n’ont pas été masqués.

## Ce que le masquage ne peut pas faire

Le masquage porte sur des motifs. Elle ne rend pas un texte anonyme : les intitulés de poste, les noms d’entreprises, les projets et le récit lui-même peuvent toujours identifier une personne. Une façon inhabituelle d’écrire un numéro peut aussi passer. Pour les réunions sensibles, gardez le travail dans « Sur ce Mac » avec Ivy sur ce Mac.
