---
title: Graphe, personnes et statistiques
description: Les personnes et projets qu’IndexOne repère dans vos réunions, le graphe complet d’Ivy et Analytics, dont le relevé de tout ce qui a quitté votre Mac.
keywords: graphe, graphe de connaissances, personnes, projets, entités, dossier, engagements, faits, registre des décisions, graphe complet ivy, analytics, statistiques, fils de sujets, résumé hebdomadaire, ce qui quitte ce mac, appels cloud, tokens
---

Quand vous enregistrez et écrivez, IndexOne repère les personnes et les projets dont vous parlez et les relie dans un graphe, sur votre Mac. Browse › Graph et Browse › People vous permettent de l’explorer, la page Ivy dessine tout sur une seule carte, et Browse › Analytics montre combien vous êtes en réunion et ce qui a quitté votre Mac, précisément.

## Le graphe se construit tout seul

Chaque note de réunion nomme les personnes et les projets qu’elle mentionne. IndexOne les relie automatiquement d’une réunion à l’autre, sans aucune configuration : ouvrez une personne ou un projet et vous voyez toutes les réunions où il a été évoqué. **Link people & projects**, dans le menu More d’une réunion, relie les personnes et les projets de sa note.

Le graphe n’affiche que ce que vous pouvez ouvrir. Les éléments d’un dossier verrouillé sont masqués jusqu’à son déverrouillage, et la page indique quand quelque chose est masqué. On this Mac n’affiche que les réunions qui ne sont pas dans une organisation.

## Graph

Browse › **Graph** liste les personnes et les projets de toutes vos réunions, avec le nombre de mentions de chacun.

![La page Graph avec People et Projects, chacun avec son nombre de mentions](shot:graph "Browse › Graph")

- **Search people and projects…** réduit la liste.
- **All**, **People** et **Projects** filtrent par type.
- **Sort** trie par **Most mentioned** ou **Name**.

Ouvrez un élément pour voir ses détails : les réunions où il est **Mentioned in**, les entités avec lesquelles il apparaît, et un registre des décisions, **Changes**, sur les 90 derniers jours ou sur toute la période. Chaque entrée renvoie à la réunion d’origine. Voir [Reçus](/docs/receipts/).

## People

Browse › **People** liste toutes les personnes de vos réunions : à quand remonte votre dernier échange, combien d’engagements en cours et de faits connus elles ont. Ouvrez une personne pour voir son dossier :

- **Timeline** : les réunions qui la mentionnent.
- **Who owes what** : les engagements en cours, avec leurs échéances.
- **Facts** : ce qu’IndexOne sait d’elle aujourd’hui, et **What changed** au fil du temps.
- **Also appears with** : les personnes et les projets avec lesquels elle revient le plus souvent.

## Le graphe complet d’Ivy

Sur la page Ivy (Browse › Ivy), **Full Ivy graph** dessine tout, réunions, notes, documents, personnes et projets, sur une seule carte.

![Le graphe complet d’Ivy avec des groupes de réunions, de notes, de documents et de personnes](shot:ivy-graph "Le graphe complet d’Ivy dans la disposition Clusters")

- **Layers** ou **Clusters** organise la carte.
- **Nodes** affiche ou masque People & projects, Meetings, Notes et Documents.
- **Links** affiche ou masque chaque type de lien : Co-occurrence, Mentions, Wikilinks, Companion, Manual et Semantic, ainsi que les liens **Suggested**.
- La taille indique à quel point un élément est connecté, et l’épaisseur du trait indique la force d’un lien. Faites glisser pour déplacer la carte, faites défiler pour zoomer, cliquez pour sélectionner et double-cliquez pour ouvrir. **List** affiche les mêmes éléments sous forme de liste, et **Fit** ajuste la carte à la fenêtre.

Le graphe s’utilise aussi au clavier : les flèches vont à l’élément le plus proche, Page précédente et Page suivante parcourent tous les éléments, Entrée ouvre l’élément sélectionné et Échap efface la sélection.

## Analytics

Browse › **Analytics** résume vos réunions :

- **Total meetings**, **Total time**, **This week** et **Avg length**.
- **Activity** : les réunions par jour sur les 30 derniers jours.
- **By status**, **Longest session**, **Notes created** et **Recording since**.
- **Topic threads** : les sujets qui reviennent d’une réunion à l’autre.

### Résumé hebdomadaire

Choisissez 7 ou 30 jours, puis **Generate digest** pour obtenir un résumé rédigé de cette période. Il est produit par l’IA choisie pour l’espace, avec le masquage habituel.

### Ce qui quitte ce Mac

C’est le relevé qui accompagne le masquage : chaque appel qu’IndexOne a fait à une IA dans le cloud, sur 7, 30 ou 90 jours.

- **Cloud calls** et **Tokens sent** (un token correspond à environ ¾ de mot).
- **Emails, phones and cards removed** avant l’envoi, puis rétablis dans vos notes, ainsi que le nombre de noms masqués quand le masquage des noms est activé.
- Les ventilations **By model** et **By day**, et les **Recent calls**, y compris les images envoyées.
- Un appel envoyé sans masquage des noms est marqué **Names not masked**. Un appel envoyé pendant un enregistrement indique que seul le masquage par motifs a été appliqué, parce que le modèle de noms sur l’appareil était en pause.

Quand rien n’a été envoyé, la page indique que tout est resté sur ce Mac. Voir [Masquage des données](/docs/redaction/) et [Circulation des données](/docs/data-flow/).
