---
title: Tour des réglages
description: Toutes les sections des réglages d’IndexOne, dans l’ordre de la barre latérale, avec ce que chacune contient et où en savoir plus.
keywords: réglages, préférences, plan and usage, billing and seats, supprimer le compte, apparence, transparence de la fenêtre, surface, audio, transcription, stockage, notes, modèles d’ia, ivy, connecteurs, compte, confidentialité, imports, sauvegardes, health check, développeur, feedback, à propos
---

Settings s’ouvre au-dessus de l’application, avec ses sections dans une barre latérale à gauche. Une zone **Search** en haut de la barre latérale retrouve n’importe quel réglage par son nom. Cette page parcourt les sections dans l’ordre de la barre latérale.

## General et Appearance

- **General** : **Run setup again** rouvre la configuration du premier lancement. Vos réglages existants sont conservés et préremplis.
- **Appearance** : **App language** (System par défaut ; le changer recharge la fenêtre), **Light & dark** (Light, Dark ou System), **Window transparency**, **Accent color** (Blue par défaut, ou Warm orange, Teal, Green, Orange ou Pink) et l’emplacement de la **Formatting toolbar** de l’éditeur de notes (**Top bar** ou **Dock**).

IndexOne a une seule apparence, appelée Surface, sur le Mac et sur le web ; les anciennes apparences Studio, Paper et Minimalist ont été supprimées dans la [3.16](/changelog/#v3.16.0). La fenêtre du Mac est translucide au-dessus de la barre latérale. Window transparency règle la part de votre bureau qui transparaît à travers le verre dépoli : 0 % est le plus dépoli. Quand « Reduce transparency » est activé dans macOS, la fenêtre devient opaque.

## Capture

- **Audio & Capture** : le micro, **Capture system audio**, **Smart speech detection**, **Keep high-fidelity masters**, **Split "Others" into individual speakers**, **Recognise speakers across meetings**, **Remove speaker echo from recordings** et **Voice trigger**. Voir [Enregistrement](/docs/recording/).
- **Transcription** : la langue de transcription (Auto-detect ou une langue fixe), le modèle Whisper, qui tourne sur ce Mac et se télécharge une seule fois, et un **Custom model file** facultatif.
- **Storage** : l’espace disque que vos enregistrements utilisent sur ce Mac, une limite de stockage, la suppression automatique des anciens enregistrements, **Free up space now** et les enregistrements à récupérer. Voir [Stockage](/docs/storage/).

## Notes & AI

- **Notes** : comment les notes de réunion sont rédigées et rangées : le **Summary style** et vos propres modèles, l’usage de **Your typed notes**, la langue des notes, un **Workspace glossary**, **Flag potentially unsupported claims** et **Automatic filing**. Voir [Notes](/docs/notes/).
- **AI Models** : qui produit les transcriptions, les notes et les réponses dans chaque espace de travail, le téléchargement d’Ivy on this Mac et le Local AI server. Voir [L’IA de chaque espace de travail](/docs/ai-models/) et [Serveur d’IA local](/docs/local-ai-server/).
- **Ivy** : ce que fait votre assistant et ce dont il se souvient : l’assistant vocal en réunion et les suggestions proactives, l’assistant de notes, la mémoire entre réunions, l’index de recherche, l’audit hebdomadaire du coffre et la durée pendant laquelle Ivy sur l’appareil reste chargé. Voir [Ivy](/docs/ivy/).
- **Connectors** : les outils qu’Ivy peut utiliser (recherche web, Jira, Slack, Notion et ClickUp, chacun désactivé tant que vous ne l’autorisez pas), les **AI connections** pour Claude Code et Codex, et le **Local server for Claude**. Voir [Ce que peut faire Ivy](/docs/ivy-tools/) et [Le serveur MCP local](/docs/mcp/).

## Plugins

Ce groupe n’apparaît que si un plugin ayant des réglages est activé à l’endroit où vous travaillez, comme **Screen recording**, **Languages** ou **Study notes**. Les réglages de chaque plugin forment une section ici ; l’installation et la suppression des plugins se font sur l’écran Plugins. Voir [Plugins](/docs/plugins/).

## Organization

- **Plan and usage** et **Billing and seats** : votre forfait, la part de ses quotas que vous avez utilisée, et les sièges d’une organisation. L’achat et le changement de forfait se font dans l’application web. Voir [Forfaits et facturation](/docs/plans-and-billing/).
- **Account** : si vous êtes déconnecté, c’est le formulaire de connexion lui-même. Une fois connecté, il affiche le compte avec lequel vous êtes connecté, avec **Sign out**. Il liste aussi les **Old shared links** issus du partage supprimé, pour que vous puissiez les arrêter. Pour supprimer votre compte, connectez-vous à IndexOne sur le web et choisissez **Delete account** dans Settings › Account.
- **Organization** : apparaît quand une organisation est choisie dans le sélecteur d’espaces. Il contient les onglets General (nom, AI processing, accès), Members, Spaces & access et Storage, ainsi qu’un onglet pour chaque plugin installé dans l’organisation. Voir [Organisations](/docs/organizations/).

## Privacy & Data

- **Cloud storage** : apparaît quand vous êtes connecté. Tout ce que vous avez enregistré ou téléversé dans votre compte IndexOne, dans tous les espaces et toutes les organisations. Voir [Stockage](/docs/storage/).
- **Privacy & Security** : l’**App lock**, ce qui est retiré avant que le texte ne parte (y compris le masquage des noms), le consentement au traitement dans le cloud, les images dans les notes, les dossiers verrouillés, la vérification des mises à jour et **Send anonymous usage statistics**. Voir [Verrouillage de l’application](/docs/app-lock/), [Masquage des données](/docs/redaction/) et [Ce qui quitte votre Mac](/docs/data-flow/).
- **Imports** : importer des notes depuis Notion, Obsidian, des fichiers Markdown et Apple Notes, restaurer une sauvegarde IndexOne et déplacer des dossiers vers et depuis IndexOne sur le web. Voir [Imports et export](/docs/imports-and-export/).
- **Backups** : tout enregistrer en Markdown simple, restaurable dans IndexOne. Voir [Sauvegardes et Health Check](/docs/backups/).
- **Health Check** : indique si tout ce dont IndexOne a besoin fonctionne. Voir [Sauvegardes et Health Check](/docs/backups/#health-check).
- **Developer** : le mode développeur et le journal de l’application. Voir [Mode développeur et diagnostics](/docs/diagnostics/).

## Help

- **Feedback** : les bugs que vous avez signalés et les idées que vous avez envoyées, avec leur statut et les réponses de l’équipe. Voir [Envoyer un retour](/docs/feedback/).
- **About** : la version que vous utilisez, **Check for updates** et l’installation d’une mise à jour, ainsi que les modèles open source qu’IndexOne utilise. Voir [Installation et mises à jour](/docs/install-and-updates/).
