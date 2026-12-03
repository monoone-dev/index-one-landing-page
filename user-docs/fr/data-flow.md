---
title: Ce qui quitte votre Mac
description: Ce qu'IndexOne garde sur votre Mac, les trois petits messages envoyés par défaut, et ce qui ne part que si vous le choisissez, avec comment tout désactiver.
keywords: confidentialité, flux de données, réseau, vérification des mises à jour, statistiques d'utilisation, télémétrie, connexion, cloud, hors ligne, ce qui quitte ce mac
---

IndexOne est conçu pour fonctionner d'abord sur votre Mac. Cette page liste chaque type de trafic réseau d'IndexOne : ce qui ne part jamais, les trois petits messages envoyés par défaut, et tout ce qui ne part qu'après votre choix.


Pour les forfaits et les quotas cloud, voir [Forfaits et facturation](/docs/plans-and-billing/). Le contenu cloud standard est stocké et traité sur des serveurs lisibles par l'opérateur, sans chiffrement de bout en bout. Les verrous locaux du Mac ne changent pas cette limite. Le masquage par motifs n'est pas une anonymisation complète.

## Reste sur ce Mac

Tant que vous travaillez dans **On this Mac** avec **Ivy on this Mac** comme IA, votre contenu ne quitte pas le Mac :

- L'audio de vos enregistrements, et la vidéo de l'écran si vous l'enregistrez.
- Les transcriptions. Whisper transcrit sur ce Mac.
- Les notes, réunions, tâches, rappels, ainsi que les personnes et les sujets qu'IndexOne y trouve.
- Les réponses d'Ivy sur ce Mac, et l'index de recherche derrière Ask.
- Les clés qui chiffrent votre bibliothèque et vos dossiers verrouillés.

Le serveur MCP local, qui permet aux apps d'IA de votre Mac de lire IndexOne, s'exécute lui aussi sur ce Mac. Voir [MCP](/docs/mcp/).

## Part par défaut

Trois petits messages sont envoyés sans que vous fassiez rien. Aucun ne contient de réunions, de notes, de transcriptions ni d'enregistrements, et vous pouvez désactiver la vérification des mises à jour et les statistiques d'utilisation. La vérification de version s'arrête avec la vérification des mises à jour, sauf si un compte s'est déjà connecté sur ce Mac.

| Quoi | Où cela va | Ce qui est envoyé | Comment le désactiver |
| --- | --- | --- | --- |
| Vérification des mises à jour | GitHub, où IndexOne est publié | Une demande de la dernière version d'IndexOne. Aucune réunion, note ni information de compte | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| Vérification de version | Le serveur d'IndexOne | Au lancement, puis toutes les heures : une question pour savoir si votre version est toujours prise en charge, avec la version de l'app. Aucune réunion, note ni information de compte | Elle s'exécute tant que **Check for updates on launch** est activé. Si un compte s'est déjà connecté sur ce Mac, elle continue même avec l'interrupteur désactivé |
| Statistiques d'utilisation | Le serveur d'IndexOne | Une fois par jour : un identifiant d'installation aléatoire, la version de l'app, la version de macOS, le type de processeur, la langue du système et si vous êtes connecté | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

La vérification des mises à jour s'exécute une fois au lancement. La vérification de version s'exécute au lancement, puis toutes les heures, et demande au serveur d'IndexOne seulement si la version que vous utilisez est toujours prise en charge. Quand la vérification des mises à jour est désactivée, **Check for updates** dans Settings › About fonctionne toujours, car c'est vous qui le demandez en appuyant dessus. Quand vous acceptez une mise à jour, IndexOne la télécharge depuis la page publique des versions sur GitHub et vérifie sa signature avant de l'installer. Voir [Installation et mises à jour](/docs/install-and-updates/).

Les statistiques d'utilisation sont envoyées une première fois peu après le lancement, puis au plus une fois par jour. Quand l'interrupteur est désactivé, rien n'est envoyé.

> [!NOTE]
> Si vous êtes connecté à votre compte IndexOne, le message quotidien d'utilisation est envoyé avec la connexion de votre compte, comme les autres requêtes vers votre compte. Désactivez l'interrupteur si vous ne voulez pas qu'il soit envoyé.

## Ne part que si vous le choisissez

Tout ce qui suit n'arrive qu'après que vous l'avez activé, que vous vous êtes connecté ou que vous avez appuyé sur un bouton.

| Votre choix | Ce qui quitte votre Mac | Où cela va |
| --- | --- | --- |
| Se connecter | Vos identifiants de connexion, ou une connexion avec Apple, Google ou GitHub | Le serveur d'IndexOne |
| Enregistrer dans Personal ou dans un espace d'organisation | La réunion ou la note, avec son enregistrement, sa transcription, sa note et ses fichiers | Votre compte IndexOne |
| Ivy on the web | Les enregistrements et les questions, pour la transcription, la note et les réponses ; pour Study notes et les questions sur des images, aussi les images ou images de vidéo sélectionnées | Les serveurs d'IndexOne et son fournisseur de modèles d'IA |
| Claude Code ou Codex | Transcriptions, notes et questions, après suppression des informations personnelles | Anthropic (Claude Code) ou OpenAI (Codex), via le programme présent sur votre Mac |
| Local AI server sur une autre machine | Le texte des réunions, après suppression des informations personnelles | Uniquement l'adresse que vous avez saisie et confirmée |
| Images de notes | Jusqu'à quatre images par question, ou jusqu'à 36 images d'un enregistrement d'écran par note | Claude Code |
| Images d'une vidéo importée | Des images de la vidéo, lues pour placer jusqu'à 45 captures d'écran dans la note, seulement si vous l'autorisez pour cette vidéo | Claude Code ou Codex |
| Connecteurs | Votre requête de recherche, après suppression des informations personnelles | Brave, Jira, Slack, Notion ou ClickUp |
| Plugins et skills d'Ivy | Votre demande de parcourir, d'installer ou d'activer | Votre compte IndexOne |
| Feedback | Votre rapport, ainsi que la capture d'écran, les images et les détails techniques que vous laissez joints | Le serveur d'IndexOne |
| Rapports d'erreurs | Seulement si vous l'acceptez : le type d'erreur, l'endroit dans le code, la version de l'app et du système, le modèle d'écran et un numéro de rapport aléatoire. Ni réunions, ni notes, ni texte de l'erreur, ni compte, ni e-mail. À désactiver dans Settings › Privacy & Security | Le serveur d'IndexOne |
| Téléchargements de modèles | Une demande de téléchargement. Aucun contenu de réunion | Hugging Face |

### Espaces personnels et d'organisation

Le sélecteur d'espace en haut de la barre latérale propose **On this Mac**, **Personal** et vos organisations. On this Mac vit uniquement sur votre Mac. Les espaces Personal et d'organisation vivent dans votre compte IndexOne : leur contenu est donc stocké sur les serveurs d'IndexOne. Voir [Organisations](/docs/organizations/).

Personal et chaque organisation dont vous faites partie conservent aussi une copie chiffrée sur ce Mac, afin de s'ouvrir sans connexion réseau. Les modifications faites hors ligne sont envoyées dès que vous êtes de nouveau en ligne. Pour sortir un enregistrement de son organisation, choisissez **Move to On this Mac** dans le menu de la réunion ; il reste alors uniquement sur ce Mac.

### Où fonctionnent les espaces cloud

Nous hébergeons les serveurs et la base de données d'IndexOne dans l'Union européenne (AWS, Suède). Dans le mode Ivy cloud par défaut, le texte nécessaire à une tâche est envoyé à Anthropic, qui peut le traiter en dehors de l'EEE. Pour Study notes et pour les questions sur des images, les images ou images de vidéo sélectionnées y sont aussi envoyées. Voir la [Politique de confidentialité](https://app.index-one.io/legal/en/privacy-policy.html) pour les détails.

### IA dans le cloud

Chaque workspace a un seul réglage d'IA, dans Settings › AI Models › AI in this workspace. **Ivy on this Mac**, et un Local AI server sur ce Mac, gardent tout ici. Ces choix envoient du contenu hors du Mac :

- **Ivy on the web** (Personal et organisations) : les enregistrements vont sur les serveurs d'IndexOne, qui produisent la transcription, la note et les réponses. Pour Study notes et les questions sur des images, les images ou images de vidéo sélectionnées vont aussi au fournisseur de modèles d'IA.
- **Claude Code** et **Codex** : les enregistrements sont transcrits sur ce Mac. La transcription, les notes et les questions vont à Anthropic ou à OpenAI via le programme `claude` ou `codex` de votre Mac. Les e-mails, les numéros de carte et de compte bancaire et les numéros de téléphone sont supprimés d'abord, ainsi que les noms si vous activez le masquage des noms.

Claude Code et Codex restent désactivés tant que vous n'avez pas autorisé une fois le traitement dans le cloud, dans Settings › Privacy & Security › Cloud processing. Interroger Ivy on the web demande la même autorisation. Voir [Masquage et traitement dans le cloud](/docs/redaction/) pour savoir ce qui est supprimé et comment voir ce qui a été envoyé.

### Local AI server

Un Local AI server à l'adresse `localhost` sur ce Mac garde tout ici. Un serveur à toute autre adresse n'est utilisé qu'après que vous avez confirmé cette adresse exacte, reçoit le même masquage qu'un fournisseur cloud, et IndexOne ne contacte que l'adresse que vous avez saisie. Voir [Serveur d'IA local](/docs/local-ai-server/).

### Connecteurs

La recherche web, Jira, Slack, Notion et ClickUp dans Settings › Connectors sont désactivés par défaut. Chacun demande un consentement unique avant d'envoyer quoi que ce soit, et n'envoie que votre requête de recherche, masquée d'abord, jamais vos notes ni vos transcriptions. Leurs clés et jetons restent dans le trousseau (Keychain) de votre Mac.

### Plugins et skills d'Ivy

Parcourir, installer et activer des plugins et des skills d'Ivy demande votre compte IndexOne. Une fois installés, les plugins continuent de fonctionner quand votre Mac est hors ligne. Voir [Plugins](/docs/plugins/) et [Skills d'Ivy](/docs/ivy-skills/).

### Feedback

**Send feedback** envoie votre titre et votre texte à l'équipe d'IndexOne. Vos notes, enregistrements et transcriptions ne sont jamais joints. Une capture d'écran de la fenêtre, les images que vous ajoutez et des détails techniques (la version de l'app et du système, l'écran où vous étiez, la langue et tout code d'erreur) ne sont envoyés que si vous les laissez dans le rapport. Une capture d'écran montre tout ce qui est dans la fenêtre : vérifiez-la avant d'envoyer. Voir [Feedback](/docs/feedback/).

### Téléchargements de modèles

Les modèles Whisper, Ivy, de détection des interlocuteurs, de recherche sémantique et de masquage des noms sont téléchargés depuis Hugging Face quand vous les configurez, ou la première fois qu'une fonction en a besoin. Un téléchargement n'envoie aucun contenu de réunion.

## Voir ce qui a été envoyé

Analytics a un panneau **What leaves this Mac**. Sur les 7, 30 ou 90 derniers jours, il montre les appels au cloud, les tokens envoyés, ce qui a été supprimé avant l'envoi, et chaque appel récent avec sa destination et son modèle. Voir [Graphe et analytics](/docs/graph-and-analytics/).
