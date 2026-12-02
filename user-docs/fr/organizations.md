---
title: Organisations et Personal
description: Connectez-vous pour utiliser Personal et les organisations : créer ou rejoindre, inviter, travailler en espaces, enregistrer et travailler hors ligne.
keywords: organisations, personal, compte, connexion, invitation, rôles, espaces, dossiers, enregistrer dans une organisation, envoi, pas encore envoyé, hors ligne, copie en conflit, traitement ia, notes partagées
---

Personal et les organisations sont les emplacements qui vivent dans votre compte IndexOne. Personal est réservé à vous seul ; une organisation est partagée avec une équipe. Ce sont les mêmes que ceux que vous voyez dans IndexOne sur le web, et tous deux s’ouvrent sur votre Mac avec les mêmes écrans que On this Mac.


Pour les forfaits et les quotas cloud, voir [Forfaits et facturation](/docs/plans-and-billing/). Le contenu cloud standard est stocké et traité sur des serveurs lisibles par l’opérateur, sans chiffrement de bout en bout. Les verrous locaux du Mac ne changent pas cette limite. Le masquage par motifs n’est pas une anonymisation complète.

## Se connecter

On this Mac ne demande aucun compte. Pour utiliser Personal et les organisations, connectez-vous à un compte IndexOne dans Settings › Account, ou choisissez **Sign in to open your workspaces** dans le sélecteur d’espaces. Tout le monde peut créer un compte avec une adresse e-mail.

Une fois connecté, Settings › Account affiche le compte avec **Sign out**. Vos notes dans On this Mac restent sur ce Mac quand vous vous déconnectez.

## Personal et les organisations

Après la connexion, le sélecteur d’espaces liste **On this Mac**, **Personal** et chaque organisation dont vous faites partie.

- **Personal** (« Just you ») est l’espace personnel de votre compte. Vous seul le voyez.
- Une **organisation** contient des **espaces**. Chaque espace est ouvert à toutes les personnes de l’organisation ou seulement à celles que vous ajoutez. Les membres voient les espaces qu’ils peuvent ouvrir, les mêmes que sur le web.

Le contenu de Personal et des organisations est stocké dans votre compte IndexOne, avec une copie chiffrée sur votre Mac. Qui produit les transcriptions, les notes et les réponses à cet endroit est un choix distinct ; voir [Traitement par l’IA](#ai-processing) plus bas.

## Créer ou rejoindre une organisation

Ouvrez le sélecteur d’espaces :

- **New organization** crée une organisation d’entreprise. Votre espace Personal reste séparé.
- **Join organization** accepte une invitation envoyée à l’adresse avec laquelle vous vous êtes connecté. Collez l’e-mail d’invitation, ou saisissez l’identifiant de l’organisation et celui de l’invitation.

## Membres, rôles et invitations

Les propriétaires et les administrateurs invitent des personnes dans Settings › Organization › **Members** : saisissez une adresse e-mail, choisissez un rôle et, sous **Space access**, les espaces que la personne peut ouvrir, puis **Send invitation**.

| Rôle | Ce que cela signifie |
| --- | --- |
| Owner | Gère l’organisation, ses membres et ses propriétaires. |
| Admin | Gère les membres et les espaces. |
| Member | Voit tous les espaces ouverts à l’organisation. |
| Guest | Ne voit que les espaces que vous choisissez. Un invité a besoin d’au moins un espace. |

Les propriétaires peuvent attribuer tous les rôles ; les administrateurs peuvent inviter des membres et des invités. Dans un espace, une personne est **Viewer**, **Editor** ou **Owner**. Les rôles d’organisation ne contournent pas un espace réservé aux personnes que vous ajoutez. Quand quelqu’un part, l’organisation conserve tous les espaces et toutes les notes.

## Espaces et dossiers

Les espaces d’une organisation apparaissent dans l’arborescence de la barre latérale. Depuis la 3.18, un espace peut contenir des dossiers, et des dossiers dans des dossiers, comme les dossiers de ce Mac :

- Créez, renommez, déplacez et supprimez des dossiers depuis l’arborescence de l’espace.
- Créez une note directement dans un dossier, ou déplacez une note vers un autre dossier du même espace.
- Si vous ne pouvez que consulter un espace, vous voyez ses dossiers mais vous ne pouvez pas les modifier.

Les propriétaires et les administrateurs créent des espaces avec **+** à côté de l’arborescence de la barre latérale, ou dans Settings › Organization › **Spaces & access**. Là, **Who sees it** rend un espace ouvert à toutes les personnes de l’organisation ou seulement à celles que vous ajoutez.

Une organisation a des notes, des réunions, l’enregistrement, Ask Ivy, des tâches, la recherche et une corbeille. Elle n’a pas de projets, de rappels, de page Ivy, de statistiques, de graphe, de personnes ni de file de traitement ; ces éléments restent dans le menu Browse et l’indiquent. Une nouvelle note dans une organisation y est créée.

## Enregistrer dans une organisation

Sur l’écran Record, la ligne **Saves to** choisit la destination : On this Mac, Personal, ou un espace d’une de vos organisations. Le menu liste chaque organisation avec une ligne par espace. Une organisation sans espace dans lequel vous pouvez enregistrer est grisée et en indique la raison.

L’endroit où la transcription et la note sont produites dépend du choix d’IA de cet emplacement dans Settings › AI Models, et le badge de traitement de la ligne Saves to l’indique :

- **Ivy on this Mac** : l’enregistrement, la transcription et la note sont produits sur votre Mac. Puis l’enregistrement, sa transcription et sa note sont envoyés à l’espace ; aucune IA externe n’intervient.
- **Ivy on the web** : l’enregistrement va dans l’espace, et les serveurs d’IndexOne produisent la transcription, la note et les réponses.
- **Claude Code** ou **Codex** : transcrit sur votre Mac ; le texte masqué est confié à cet outil, qui rédige la note.

### L’envoi et le sens des statuts

Un enregistrement sauvegardé dans Personal ou dans une organisation apparaît tout de suite dans son espace : pendant qu’il s’enregistre, pendant que votre Mac le traite et pendant son envoi. Vous pouvez l’ouvrir avant son arrivée ; la note, la transcription et l’audio viennent de votre Mac jusqu’à ce que l’espace les ait. Il n’est jamais listé deux fois.

Chaque enregistrement affiche un seul statut :

- **Sending…** : IndexOne est en train de l’envoyer. Rien à faire.
- **Not sent yet** : il attend votre intervention. La réunion et sa page en indiquent la raison, et **Send now** apparaît quand un nouvel envoi peut aider.

La plupart des enregistrements sont renvoyés tout seuls une fois le problème résolu, par exemple quand vous êtes de nouveau en ligne, que vous vous reconnectez ou que vous déverrouillez l’application. Quand votre stockage est plein, libérez de l’espace et l’enregistrement est envoyé. Le sélecteur affiche un nombre à côté d’une organisation qui a des enregistrements en attente de votre intervention.

Une fois qu’un enregistrement est arrivé, la copie sur votre Mac est supprimée ; il ne reste rien sur votre Mac en dehors de la copie de l’espace.

Pour sortir un enregistrement de son organisation, choisissez **Move to On this Mac** dans le menu de la réunion. Il reste alors uniquement sur ce Mac. Un enregistrement que vous ne pouvez pas ouvrir dans son organisation, par exemple parce que vous vous êtes déconnecté, reste sous On this Mac avec son statut : il ne disparaît donc jamais.

## Travailler hors ligne

Personal et chaque organisation dont vous faites partie conservent une copie chiffrée sur votre Mac, et s’ouvrent donc sans connexion au réseau. Le sélecteur indique la fraîcheur de la copie : « Up to date », « Syncing… » ou « Offline, showing your copy from » suivi d’une heure.

- Les modifications faites hors ligne sont mises en file d’attente, et le sélecteur indique combien de changements attendent. Elles sont envoyées quand vous êtes de nouveau en ligne.
- Si quelqu’un a modifié la même note entre-temps, les deux versions sont conservées : la sienne dans la note, la vôtre dans une note marquée « (conflict copy) » juste à côté.
- Si des modifications ne peuvent pas du tout être envoyées, IndexOne les garde dans On this Mac, une note par emplacement, et vous indique où.

Les enregistrements que vous écoutez restent sur votre Mac. Pour garder disponibles hors ligne tous les enregistrements d’un emplacement, activez **Keep recordings on this Mac** dans Settings › AI Models quand cet emplacement est sélectionné.

## Traitement par l’IA

Chaque emplacement a un réglage d’IA dans Settings › AI Models, sous **AI in this workspace**. Pour Personal et les organisations, les choix sont Ivy on this Mac, Ivy on the web, Claude Code et Codex (et un Local AI server, si vous en avez configuré un). Il sert à la transcription, aux notes, à Ask et aux autres fonctions d’IA de cet emplacement. Voir [Modèles d’IA](/docs/ai-models/).

Une organisation a aussi **AI processing for this organization**, un seul réglage pour tous les espaces, y compris les nouveaux. Les propriétaires et les administrateurs le modifient dans Settings › Organization › General. Quand il est désactivé, rien de l’organisation n’est traité sur les serveurs d’IndexOne : un enregistrement placé là avec Ivy on the web n’obtient ni transcription ni note, et le badge indique **Server processing is off**. Les enregistrements traités sur un Mac continuent de fonctionner.

## Réglages de l’organisation

Quand une organisation est sélectionnée, Settings › **Organization** (ou **Settings** et **People** dans le sélecteur d’espaces) ouvre ses réglages. Les onglets :

| Onglet | Ce qu’il contient |
| --- | --- |
| General | Le nom de l’organisation (les propriétaires et les administrateurs la renomment), AI processing et **Refresh access** |
| Members | Les invitations, les membres et leurs rôles |
| Spaces & access | Les espaces et qui peut ouvrir chacun |
| Storage | L’espace de stockage utilisé par l’organisation ; les propriétaires et les administrateurs voient aussi qui a téléversé quoi |

Chaque plugin installé dans l’organisation ajoute son propre onglet. Voir [Plugins](/docs/plugins/).

Utilisez **Refresh access** quand quelqu’un modifie ce que vous pouvez voir.

> [!NOTE]
> Les applications d’IA connectées via le serveur MCP local ne peuvent lire une organisation qu’après que vous l’avez activée dans les réglages du serveur MCP. Les organisations sont désactivées tant que vous ne le faites pas. Voir [Serveur MCP](/docs/mcp/).

## Ce que sont devenues les anciennes notes partagées

Avant la 3.15, IndexOne proposait un partage chiffré de bout en bout avec des personnes, des liens de partage et ses propres organisations chiffrées. Ces fonctions sont retirées.

- Tout ce qui avait été partagé avec vous, et chaque ancienne organisation chiffrée sur ce Mac, a été déplacé dans **On this Mac › Shared** : dossiers, notes, réunions, transcriptions, enregistrements et fichiers. IndexOne vous indique une seule fois où ils sont allés, et combien d’enregistrements n’ont pas pu être conservés, le cas échéant.
- Settings › Account liste vos anciens liens de partage sous **Old shared links**. Toute personne qui possède l’un de ces liens peut ouvrir la note jusqu’à ce que vous choisissiez **Stop sharing** ou que le lien expire.
- Les tâches des anciennes organisations restent sur ce Mac. Voir [Tâches et rappels](/docs/tasks-and-reminders/).
