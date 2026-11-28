---
title: Ce qu'Ivy sait faire
description: Les outils de réunion, le menu d'Ivy, ce qu'Ask peut atteindre, les connecteurs optionnels, la mémoire, les synthèses planifiées et l'audit du coffre.
keywords: ivy, actions de réunion, menu more, re-summarize, menu ivy, connecteurs, recherche web, jira, slack, notion, clickup, calendrier, mémoire, faits, synthèses planifiées, audit du coffre, sources de connaissances
---

Ivy travaille à plusieurs endroits : sur une réunion, dans l'éditeur de notes, dans Ask et sur sa propre page Ivy. Cette page liste ce qu'il peut faire à chaque endroit, ce qu'il peut atteindre et ce qui demande d'abord votre consentement. Pour les bases, commencez par [Découvrir Ivy](/docs/ivy/).

## Sur une réunion

Le menu **More** d'une réunion contient les outils de réunion d'Ivy et les actions de la réunion :

- **Action items**, **Smart reminders** et **Live context** : des panneaux qui s'ouvrent à côté de la note.
- **Re-summarize** : réécrire la note à partir de la transcription.
- **Choose note template** : le modèle par défaut, une structure intégrée ou l'un de vos propres modèles, depuis Settings › Notes.
- **Convert to note** : transformer la réunion en note autonome liée.
- **New reminder**, **Edit**, **Rename**, **Move…**, **Protect…** et **Link people & projects**.
- **Copy Markdown**, **Save Markdown…**, **Save as PDF**, **Save audio…**, **Save video…** (avec un enregistrement d'écran) et **Export master (mic)…** / **Export master (system)…** (quand les masters haute fidélité sont conservés).

Le bouton **Ask Ivy** à côté du menu More interroge sur cette réunion. Voir [Découvrir Ivy](/docs/ivy/#asking-about-one-meeting-or-note).

## Dans l'éditeur de notes

Sélectionnez du texte et choisissez **Ask Ivy** (ou appuyez sur ⌘J) pour dix-neuf actions :

| Groupe | Action | Ce qu'elle fait |
| --- | --- | --- |
| Edit | Refine | Clarté, grammaire et fluidité, même sens |
| | Fix grammar | Orthographe et grammaire uniquement |
| | Shorten | Environ moitié moins long, tous les faits conservés |
| | Expand | Des notes brèves transformées en texte rédigé |
| | Simplify | Un langage simple, sans jargon |
| | Change tone | Professional, Casual, Confident, Friendly ou Direct |
| | Translate | Vers une autre langue |
| Structure | Bullet points | Un texte suivi transformé en liste claire |
| | Table | Des lignes transformées en tableau Markdown |
| | Key points | Un court condensé |
| From your Ivy | Enhance context | Ajoute un passage fondé sur vos réunions et vos notes |
| | Find related | Les notes, réunions et personnes qui correspondent |
| | Link entities | Transforme les noms connus en `[[wikilinks]]` |
| | Fact-check | Signale les affirmations qui contredisent vos notes |
| | Ask about this | Interroge Ivy sur la sélection |
| Extract | Action items | Extrait les tâches dans une liste de contrôle |
| | Decisions | Extrait les décisions prises |
| Create | Draft follow-up | Un e-mail ou un message prêt à envoyer |
| | Spin-off note | Une nouvelle note liée, créée à partir de la sélection |

Vous pouvez aussi saisir votre propre instruction. Activez ou désactivez les actions dans Settings › Ivy › Note assistant. Voir [Notes et éditeur](/docs/notes/#the-ivy-command-menu).

## Ce qu'Ask peut atteindre

Quand Ivy répond à une question, il décide lesquels de ses outils utiliser et fonde la réponse sur ce qu'ils renvoient. Ses outils sont répartis en trois niveaux, et les niveaux qu'une question peut utiliser sont imposés par l'app, sans être laissés au jugement du modèle :

| Niveau | Ce qu'Ivy peut lire |
| --- | --- |
| Réunion en cours | Uniquement la réunion en cours d'enregistrement |
| Votre bibliothèque | Vos réunions, notes, documents, projets, engagements en cours, ainsi que les personnes et les projets de votre graphe |
| Connecteurs | Les connecteurs que vous avez activés, ci-dessous |

La page Ask peut utiliser les trois. Pendant un enregistrement, Ivy commence par la réunion en cours et n'atteint votre bibliothèque et les connecteurs que si la question en a besoin.

Ivy peut aussi préparer une note pour vous. Un brouillon n'est qu'une proposition : il s'affiche comme brouillon avec **Add to note** et **Dismiss**, et rien n'est écrit tant que vous n'acceptez pas. Ivy n'écrit une note ou ne crée un rappel de lui-même que là où cet écran l'autorise explicitement.

## Connecteurs

Les connecteurs permettent à Ivy de regarder au-delà de vos notes. Configurez-les dans Settings › Connectors. Ils sont **désactivés par défaut**, et chacun de ceux qui font sortir des données de votre Mac demande d'abord un consentement explicite, donné une seule fois.

| Connecteur | Ce qu'Ivy peut chercher | Ce qu'il faut |
| --- | --- | --- |
| Web search | Le web, via Brave Search | Votre propre clé d'API Brave Search |
| Jira | Vos tickets Jira | Site, e-mail et jeton d'API |
| Slack | Vos messages Slack | Un jeton utilisateur |
| Notion | Vos pages et bases de données Notion | Un jeton d'intégration |
| ClickUp | Vos tâches ClickUp mises à jour récemment | Identifiant du workspace et jeton d'API |

- Les réponses s'appuient d'abord sur vos notes. Les résultats des connecteurs sont ajoutés comme sources supplémentaires, avec une mention comme « via web » ou « via Jira ».
- Seule la requête de recherche quitte votre Mac, jamais vos notes ni votre transcription, et elle est masquée d'abord.
- Les clés et les jetons sont stockés dans le Keychain de votre macOS.
- Notion et ClickUp sont en lecture seule : IndexOne n'y crée ni n'y modifie jamais rien.

Le Calendrier de votre macOS fonctionne différemment. Quand vous autorisez l'accès au Calendrier, Ivy peut consulter votre calendrier sur votre Mac, et les réunions y trouvent leurs titres et leurs participants. Rien de tout cela ne quitte votre Mac.

Settings › Connectors permet aussi de connecter Claude Code et Codex, et d'activer le serveur local qui laisse d'autres apps d'IA lire vos réunions. Voir [Modèles d'IA](/docs/ai-models/) et [MCP](/docs/mcp/).

## La page Ivy

Browse › Ivy montre tout ce sur quoi Ivy peut raisonner et le travail qu'il fait pour vous.

![La page Ivy avec les Knowledge sources et les sections des connexions, du graphe, de la mémoire, des synthèses et de l'audit du coffre](shot:ivy "Browse › Ivy")

### Sources de connaissances

Le haut de la page compte les réunions, documents et notes qu'Ivy peut lire, et renvoie vers Ask. Choisissez un dossier, puis utilisez **Add document** (fichiers Markdown ou texte) ou **Add note** pour donner plus de matière à Ivy. **Connections** montre comment les personnes et les projets sont liés dans votre bibliothèque, et **Full Ivy graph** dessine l'ensemble sur une seule carte ; voir [Graphe, personnes et analytics](/docs/graph-and-analytics/).

### Ce qu'Ivy sait de vous

Avec **Cross-meeting memory** activé (Settings › Ivy), Ivy garde de courts faits sur vous qu'il apprend au fil des réunions, comme votre façon de travailler et ce dont vous êtes responsable, afin que ses réponses viennent avec du contexte. Chaque fait est listé avec l'endroit où Ivy l'a appris et **Forget** ; **Forget all** efface tout. Les faits sont stockés sur votre Mac et respectent les dossiers verrouillés. Vous pouvez aussi importer des souvenirs exportés depuis un autre assistant. Désactivez la mémoire et rien de nouveau n'est conservé.

La mémoire conserve aussi des **observations** utiles, comme des décisions et des engagements, à côté des citations des réunions dont elles viennent. Relisez-les, et corrigez-en une ou clôturez-la quand les choses changent. Donnez aux personnes des **alias** et des relations pour qu'Ivy sache que deux noms désignent une même personne. Les synthèses peuvent être actualisées quand leurs sources changent, et vos propres notes restent séparées du texte qu'Ivy génère. Ce que vous voyez est toujours vérifié par rapport à la source actuelle et à vos réglages de confidentialité. Sur le web, un Space a la même mémoire personnelle avec la preuve de sa source.

### Synthèses planifiées

Une synthèse (brief) est un condensé récurrent de vos réunions récentes, de vos tâches en cours et de ce qu'IndexOne sait, proposé à votre relecture. Donnez-lui un **Name**, un **Day** (Daily ou un jour de la semaine), un **Time**, la durée de **Look back** (de 1 à 90 jours) et un **Focus** facultatif, puis choisissez **Schedule brief**. Chaque planification peut être mise en pause, reprise ou supprimée.

Une synthèse terminée attend que vous choisissiez **Save as note** ou **Dismiss**. Les synthèses ne lisent que du contenu qui n'est pas verrouillé.

### Audit du coffre

**Audit now** vérifie vos notes pour cinq types de problèmes : contradictions, notes périmées, liens cassés, mentions sans lien et notes orphelines. Chaque constat attend votre relecture :

- **Explain (AI)** demande à l'IA du workspace pourquoi c'est important. Les IA dans le cloud ne voient que du texte masqué.
- **Accept** applique la correction suggérée. **Dismiss** masque le constat.

Rien ne change tant que vous n'acceptez pas. Pour lancer l'audit chaque semaine sur votre Mac, activez **Weekly vault audit** dans Settings › Ivy.
