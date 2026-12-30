---
title: Ce qui quitte votre Mac
description: Voyez ce qu’IndexOne garde sur votre Mac, ce qu’il envoie par défaut et comment l’arrêter, et ce qui ne sort que si vous le choisissez.
keywords: confidentialité, flux de données, réseau, mises à jour, statistiques d’utilisation, rapports d’erreurs, télémétrie, traitement cloud, compte, hors ligne
---

Utilisez cette page pour décider ce que vous laissez IndexOne envoyer : ce qui reste sur votre Mac, ce qui sort par défaut et ce qui ne sort qu’après votre choix.

## Ce qui reste sur ce Mac

Travaillez dans **Sur ce Mac** avec **Ivy sur ce Mac** pour rédiger le texte, et votre contenu est créé et conservé sur votre ordinateur :

- les enregistrements audio et d’écran
- les transcriptions, produites par un modèle vocal sur votre Mac
- les notes, tâches, rappels, personnes et sujets
- les questions à Ivy, ses réponses et l’index de recherche
- les clés de chiffrement, placées dans le Trousseau macOS

Aucun compte n’est nécessaire. Une fois les modèles téléchargés, tout fonctionne sans connexion réseau.

## Ce qu’IndexOne envoie par défaut

Aucun de ces messages ne contient de réunions, de notes, de transcriptions ni de noms de fichiers.

| Quoi | Ce que cela contient | Comment le désactiver |
| --- | --- | --- |
| Recherche de mise à jour, une fois à chaque lancement | Une requête à GitHub pour connaître la dernière version, avec le nom et la version de l’app | Réglages › Mises à jour › Plus › **Rechercher des mises à jour au lancement** |
| Vérification de version, au lancement puis toutes les heures | La version de votre app, envoyée à IndexOne pour savoir si elle est encore prise en charge | Le même interrupteur, si aucun compte n’a été utilisé sur ce Mac |
| Statistiques d’utilisation, au plus une fois par jour | Un identifiant d’installation aléatoire, les versions de l’app et de macOS, le type de processeur, la langue et la région du système | Réglages › Signaler un problème › **Envoyer les statistiques d’utilisation** |
| Petits modèles vocaux, la première fois qu’un enregistrement en a besoin | Une requête de téléchargement à Hugging Face | Réglages › Son et intervenants › **Ignorer les silences** et **Distinguer les voix dans l’enregistrement**, avant votre premier enregistrement |

Après l’utilisation d’un compte sur ce Mac, la vérification de version a lieu même avec l’interrupteur désactivé. Les statistiques d’utilisation sont envoyées sans votre compte.

## Ce qui ne sort que si vous le choisissez

### Rapports à IndexOne

- **Rapports d’erreurs.** IndexOne demande une fois s’il faut les envoyer. Si vous acceptez, un rapport contient le type et le code de l’erreur, l’endroit dans le code de l’app, les versions de l’app et de macOS, l’heure, le type d’écran et un identifiant de rapport aléatoire. Il ne contient ni le texte de l’erreur, ni votre contenu, ni votre compte. Modifiez ce choix dans Réglages › Signaler un problème › **Envoyer les rapports d’erreurs**.
- **Avis.** Un signalement que vous rédigez est envoyé à IndexOne avec les images et les détails techniques que vous laissez joints. IndexOne vérifie ensuite s’il y a des réponses. Consultez [Obtenir de l’aide](/docs/diagnostics/).

### Votre compte

- **La connexion** envoie vos identifiants à IndexOne, ou passe par Apple, Google ou GitHub.
- **Personnel et les organisations** stockent leur contenu sur les serveurs d’IndexOne : notes, transcriptions et enregistrements. Cela inclut les réunions transcrites sur votre Mac. Une copie chiffrée reste sur le Mac pour l’ouvrir hors ligne.
- **Ivy sur le web** envoie vos enregistrements tels quels, ainsi que vos questions, aux serveurs d’IndexOne. Ceux-ci produisent la transcription, la note et les réponses avec l’aide de fournisseurs d’IA externes.
- Tant que vous êtes connecté, IndexOne contacte régulièrement ses serveurs pour synchroniser, vérifier votre offre et chercher des réponses à vos signalements.

> [!IMPORTANT]
> Le contenu de Personnel et des organisations n’est pas chiffré de bout en bout. IndexOne, en tant qu’exploitant, peut le lire sur ses serveurs. Les verrous sur votre Mac n’y changent rien.

La [politique de confidentialité](https://app.index-one.io/legal/en/privacy-policy.html) liste les fournisseurs, l’emplacement des serveurs et la durée de conservation des données.

### L’IA hors de ce Mac

IndexOne supprime d’abord du texte les e-mails, les numéros de téléphone, les numéros de carte et les numéros de compte bancaire. Les images partent telles quelles. Les noms restent, sauf si le masquage des noms fonctionne sur votre Mac. Consultez [Masquage et traitement cloud](/docs/redaction/).

| Ce que vous activez | Ce qui est envoyé | Où cela va |
| --- | --- | --- |
| Claude Code | Transcriptions, questions et passages trouvés par Ivy | Anthropic |
| Codex | Le même texte | OpenAI |
| Serveur d’IA local sur un autre ordinateur | Le même texte, jamais d’images | L’adresse que vous avez confirmée |
| **Envoyer les images des notes au modèle d’IA** | Jusqu’à quatre images de note avec une question, ou jusqu’à 36 images d’un enregistrement d’écran avec une réunion | Anthropic, via Claude Code |
| Images d’une vidéo importée | Des images de cette seule vidéo ; IndexOne demande à chaque fois | Anthropic ou OpenAI |
| **Règles, puis demander au modèle** dans le classement automatique | Votre consigne, les titres, les noms de dossiers, le mois et le type de chaque élément, jusqu’à trois étiquettes (personnes, sujets, tags) et la première ligne d’une note sans titre | L’IA que vous utilisez |

Claude Code et Codex restent désactivés tant que vous n’autorisez pas le traitement cloud. Pour les arrêter, choisissez **Désactiver** sous **Traitement cloud** dans Réglages › Traitement. Un serveur d’IA local sur ce Mac n’envoie rien à l’extérieur.

### Services et autres apps

- **Les services connectés** sont désactivés tant que vous n’avez pas accepté chacun. La recherche web Brave, Jira, Slack et Notion reçoivent une requête de recherche débarrassée des mêmes détails. Pour ClickUp, IndexOne lit les tâches récemment mises à jour et n’envoie aucune requête.
- **Les serveurs MCP que vous ajoutez** reçoivent les requêtes d’Ivy après votre accord.
- **Mes agents** permet aux apps d’IA de ce Mac de lire vos notes. La connexion reste sur le Mac, mais l’app qui lit une note peut l’envoyer à son propre fournisseur. Consultez [Connecter des apps d’IA avec MCP](/docs/mcp/).
- **Les plugins et les compétences d’Ivy** du catalogue en ligne sont chargés via votre compte.
- **Les modèles vocaux, d’Ivy et de recherche** viennent de Hugging Face quand vous les téléchargez.

## Vérifier ce qui a été envoyé à une IA

1. Passez à **Sur ce Mac**.
2. Ouvrez Réglages › Appels aux modèles.
3. Choisissez les 7, 30 ou 90 derniers jours.
4. Sous **Appels récents**, choisissez **Détails** pour voir la destination, le modèle, l’heure et le nombre de détails supprimés.

La liste enregistre les appels, pas le texte qu’ils contiennent.
