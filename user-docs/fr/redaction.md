---
title: Masquage et traitement cloud
description: Ce qu'IndexOne supprime du texte avant son envoi à Claude Code, Codex ou un serveur d'IA réseau, le masquage des noms et comment voir ce qui est parti.
keywords: masquage, redaction, traitement dans le cloud, consentement, masquage des noms, e-mails, numéros de téléphone, numéros de carte, claude code, codex, ce qui quitte ce mac
---

Avant qu'un texte parte vers une IA dans le cloud, IndexOne en retire les informations personnelles, puis les remet ensuite dans vos notes. Rien ne part vers Claude Code ou Codex tant que vous n'avez pas autorisé une fois le traitement dans le cloud, et chaque appel est listé dans Analytics.


Pour les forfaits et les quotas cloud, voir [Forfaits et facturation](/docs/plans-and-billing/). Le contenu cloud standard est stocké et traité sur des serveurs lisibles par l'opérateur, sans chiffrement de bout en bout. Les verrous locaux du Mac ne changent pas cette limite. Le masquage par motifs n'est pas une anonymisation complète.

## Quand le masquage s'applique

Le masquage s'exécute sur ce Mac avant l'envoi du texte vers :

- **Claude Code**, via le programme `claude` de votre Mac, qui l'envoie à Anthropic ;
- **Codex**, via le programme `codex` de votre Mac, qui l'envoie à OpenAI ;
- un **Local AI server** situé à une adresse qui n'est pas sur ce Mac.

Il couvre les transcriptions, les notes, vos questions, le glossaire et le contexte envoyé avec eux. Les recherches des connecteurs (recherche web, Jira, Slack, Notion, ClickUp) n'envoient que votre requête, masquée de la même façon.

**Ivy on this Mac** et un Local AI server sur ce Mac gardent tout ici : il n'y a donc rien à supprimer. **Ivy on the web** fonctionne différemment : vos enregistrements vont sur les serveurs d'IndexOne, qui produisent la transcription et la note. Voir [Ce qui quitte votre Mac](/docs/data-flow/).

## Ce qui est supprimé

IndexOne remplace ces éléments par des marqueurs avant que le texte parte :

- les adresses e-mail ;
- les numéros de carte et de compte bancaire ;
- les numéros de téléphone.

Quand la réponse ou la note revient, IndexOne remet les vraies valeurs en place : vos notes se lisent donc normalement.

Les dates et les montants sont conservés : une note dit donc toujours quand quelque chose est dû et combien cela coûte.

## Masquage des noms

Par défaut, les noms des personnes ne sont **pas** supprimés. La recherche par motifs ne sait pas trouver les noms de façon fiable : sans masquage des noms, ils quittent donc le Mac avec la transcription.

Pour masquer aussi les noms, ouvrez Settings › Privacy & Security et choisissez **Turn on name masking (download model)**. IndexOne télécharge une seule fois un petit modèle ; le téléchargement n'envoie aucun contenu de réunion. Le modèle s'exécute sur ce Mac et remplace les noms de personnes, en polonais et en anglais, avant que tout texte parte. Quand il est prêt, la page affiche **Name masking on**.

![La page de réglages Privacy & Security avec les sections sur ce qui est supprimé avant l'envoi du texte et sur le traitement dans le cloud](shot:settings-privacy "Ce qui est supprimé avant l'envoi du texte, masquage des noms et traitement dans le cloud")

### Pendant un enregistrement

Le modèle de masquage des noms ne peut pas fonctionner pendant que vous enregistrez. Si vous posez une question à une IA dans le cloud pendant un enregistrement, IndexOne n'envoie pas la question et vous le dit. Vous pouvez la poser de nouveau après l'enregistrement, ou choisir **Send without name masking** pour cette seule question. Un tel appel est marqué **Names not masked** dans Analytics.

## Autorisation du traitement dans le cloud

Claude Code et Codex restent désactivés tant que vous n'avez pas autorisé une fois le traitement dans le cloud. Choisissez **Allow cloud processing** dans Settings › Privacy & Security › Cloud processing, ou dans la fenêtre qu'IndexOne affiche la première fois qu'une IA dans le cloud est nécessaire. La page affiche alors **Cloud processing allowed**. Interroger Ivy on the web demande la même autorisation.

Vous pouvez continuer à utiliser Ivy on this Mac sans aucun cloud.

### Arrêter le traitement dans le cloud

IndexOne 3.19 n'a pas d'interrupteur pour retirer l'autorisation. Pour arrêter d'envoyer du texte à une IA dans le cloud, choisissez **Ivy on this Mac** dans Settings › AI Models › AI in this workspace pour chaque workspace qui utilise Claude Code, Codex ou Ivy on the web. Voir [Modèles d'IA](/docs/ai-models/).

Une requête déjà en route peut quand même aboutir.

## Images dans les notes

IndexOne lit sur ce Mac le texte contenu dans les images de vos notes. Ce texte voyage avec la note comme le reste de son texte, et il est masqué de la même façon.

Les images elles-mêmes restent sur ce Mac, sauf si vous activez **Send note images to the AI model** dans Settings › Privacy & Security › Images in notes. Ce réglage est désactivé par défaut. Quand il est activé, les images vont à Claude Code :

- dans Ask, jusqu'à quatre images des notes sur lesquelles vous posez la question, sous forme de copies plus petites sans métadonnées ;
- dans les notes de réunion, jusqu'à 36 images de l'enregistrement d'écran de la réunion.

Les visages, l'écriture manuscrite et tout ce qui est visible dans une image ne peuvent pas être masqués comme du texte. Codex et Ivy on this Mac ne reçoivent que le texte reconnu sur ce Mac.

## Classement automatique

Quand une IA dans le cloud classe une note pour vous, elle reçoit votre instruction, le titre de l'élément, jusqu'à trois étiquettes, son mois et son type, ainsi que les noms de vos dossiers. Elle ne reçoit jamais de transcriptions, de notes complètes ni d'audio.

## Voir ce qui a été envoyé

Analytics a un panneau **What leaves this Mac**. Sur les 7, 30 ou 90 derniers jours, il montre :

- les **Cloud calls** et les **Tokens sent** ;
- combien d'e-mails, de numéros de téléphone, de cartes et de noms ont été supprimés ;
- les tokens **By model** et **By day** ;
- les **Recent calls**, avec la destination, le workspace, le modèle, les images envoyées éventuelles et la mention **Names not masked**.

Le panneau enregistre des nombres, des tailles et des destinations, jamais le texte qui a été envoyé. Voir [Graphe et analytics](/docs/graph-and-analytics/).
