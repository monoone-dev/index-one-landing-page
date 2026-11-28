---
title: Notes et éditeur
description: Écrivez des notes autonomes et des notes de réunion dans l'éditeur Markdown d'IndexOne, ajoutez des fichiers, des tags et modifiez une sélection avec Ivy.
keywords: notes, éditeur, markdown, note autonome, note de réunion, fichiers, pièces jointes, barre de mise en forme, barre d'outils, dock, menu ivy, ask ivy, tags, liens, verrou, aperçu, wikilinks
---

Chaque réunion a une note, et vous pouvez aussi écrire vos propres notes. Les deux utilisent le même éditeur Markdown, vivent dans les mêmes dossiers et sont lues par Ivy de la même façon. Cette page traite de l'écriture et de la modification ; la manière dont Ivy rédige la note de réunion est décrite dans [Enregistrement et transcription](/docs/recording/).

![L'éditeur de notes avec le menu de commandes d'Ivy ouvert sur un passage sélectionné](shot:notes-editor-ivy-menu "Sélectionnez du texte et Ask Ivy propose ses actions")

## Notes de réunion

Quand un enregistrement est traité, Ivy rédige une note structurée à partir de la transcription : un résumé, les décisions, les tâches et les citations marquantes. La note d'une réunion se trouve à côté de sa transcription et, s'il y en a un, de son enregistrement.

- **Écrire pendant la réunion.** Tout ce que vous tapez dans la note pendant l'enregistrement influence le résumé. Dans Settings › Notes › Your typed notes, **Enhance** (recommandé) utilise vos notes comme plan et les complète à partir de la transcription ; **Append** les conserve mot pour mot à la fin.
- **Modèles.** Settings › Notes définit la structure par défaut, et vous pouvez ajouter vos propres modèles. Pour une seule réunion, choisissez **Choose note template** dans son menu More.
- **Réécriture.** **Re-summarize** dans le menu More réécrit la note à partir de la transcription. Sur le Mac, le panneau de la note affiche la progression pendant le travail et garde la note actuelle lisible. En cas d'échec, vous voyez pourquoi et vous pouvez réessayer.
- **Affirmations non étayées.** Avec **Flag potentially unsupported claims** activé dans Settings › Notes, IndexOne compare la note à la transcription après l'avoir rédigée et marque les lignes qui méritent un second regard. Cela s'exécute sur votre Mac. Un marqueur invite à vérifier : ce n'est une preuve ni dans un sens ni dans l'autre.
- **Convert to note.** **Convert to note** dans le menu More transforme une réunion en note autonome liée.

## Notes autonomes

Créez une note avec **New note** (⌘T), **Quick note** dans la barre latérale, ou depuis un dossier. Browse › Notes les liste, **All notes** montrant tout ce que vous pouvez ouvrir dans l'espace actuel. Une note que vous écrivez fait partie de ce qu'Ivy peut lire, juste à côté de vos enregistrements.

### Fichiers dans les notes

Une note peut contenir n'importe quel fichier : images, PDF, enregistrements, documents. Utilisez **Add file**, collez avec ⌘V ou déposez un fichier sur la note. Les images et les liens de fichiers s'affichent dans le texte, avec des aperçus pour les images, PDF, audios, vidéos et textes. Une note peut contenir jusqu'à 100 fichiers de 2 Go chacun au maximum.

## Écrire

L'éditeur écrit en Markdown et l'affiche mis en forme au fil de la frappe.

- **Blocs.** Tapez `/` pour les blocs : titres, listes, listes de contrôle, citations, blocs de code, tableaux, séparateurs, encadrés, images et **Link to note**.
- **Collage.** Le texte enrichi que vous collez, y compris les tableaux et les images, est converti en Markdown.
- **Tab** indente les éléments de liste et passe d'une cellule de tableau à l'autre.
- **Write / Preview.** Passez de la modification à un aperçu en lecture seule.
- **Liens.** Les `[[wikilinks]]` relient notes, réunions et personnes. Les liens web s'ouvrent dans votre navigateur ; la fenêtre d'IndexOne reste sur IndexOne.
- **Lock.** **Lock** dans le menu More d'une note la met en lecture seule (« Locked — read-only ») jusqu'à ce que vous le désactiviez. Cela ne concerne pas le verrouillage d'un dossier ; voir [Verrouillage de l'app](/docs/app-lock/).
- **Front matter.** Tout YAML front matter déjà présent dans une note est conservé tel quel.

### La barre de mise en forme

La barre de mise en forme comprend un menu **Headings** (Heading 1 à Heading 6), gras, italique, barré, code en ligne, lien et wikilink, listes à puces, numérotées et de tâches, citation, bloc de code, augmenter et diminuer le retrait, et un modèle de nouvelle section. **Ask Ivy** se trouve à son extrémité droite.

Choisissez son emplacement dans Settings › Appearance › Formatting toolbar :

- **Top bar** : toujours fixée au-dessus de la note.
- **Dock** : une barre flottante en bas de la fenêtre.

## Le menu de commandes d'Ivy

Sélectionnez du texte dans n'importe quelle note et un bouton **Ask Ivy** apparaît à côté. Cliquez dessus, ou appuyez sur ⌘J. Le menu propose dix-neuf actions en cinq groupes :

| Groupe | Actions |
| --- | --- |
| Edit | Refine, Fix grammar, Shorten, Expand, Simplify, Change tone, Translate |
| Structure | Bullet points, Table, Key points |
| From your Ivy | Enhance context, Find related, Link entities, Fact-check, Ask about this |
| Extract | Action items, Decisions |
| Create | Draft follow-up, Spin-off note |

Ou tapez ce que vous voulez dans **Ask Ivy to edit…** et appuyez sur Retour pour l'exécuter comme votre propre instruction. Ivy montre d'abord le résultat ; vous pouvez **Accept**, **Insert** ou **Discard**. Les actions de « From your Ivy » utilisent vos propres réunions et notes, comme le fait [Ask Ivy](/docs/ivy/).

Les actions s'exécutent sur l'IA choisie pour le workspace dans Settings › AI Models. Quand cette IA est dans le cloud, les informations sensibles sont supprimées avant que le texte quitte votre Mac. Pour masquer les actions que vous n'utilisez pas, ouvrez Settings › Ivy › Note assistant et désactivez des actions seules ou des groupes entiers ; elles restent disponibles depuis la zone de commande. Plus de détails sur chaque action dans [Ce qu'Ivy sait faire](/docs/ivy-tools/).

## Tags

Ajoutez des tags à une réunion avec **+ Add tag**. La liste Meetings peut être filtrée par tag, et la liste des notes affiche une colonne Tags. Les tags que vous ajoutez sont séparés de ceux qu'IndexOne suggère. Ils sont inclus dans les sauvegardes et dans le serveur MCP local. Les tags des réunions d'un dossier verrouillé restent masqués tant que vous ne le déverrouillez pas.

## Notes dans une organisation

Dans un espace d'organisation, les notes viennent de votre compte IndexOne et s'ouvrent de la même façon. Si vous n'avez qu'un accès en lecture, l'éditeur l'indique. Si quelqu'un d'autre a modifié une note pendant que vous la modifiiez, IndexOne conserve votre texte et vous laisse choisir **Load the organization's version** ou **Keep my version**. Une note écrite hors ligne est enregistrée sur votre Mac et envoyée dès que vous êtes de nouveau en ligne. Voir [Organisations](/docs/organizations/).

## Emporter vos notes

Le menu More d'une réunion propose **Copy Markdown**, **Save Markdown…** et **Save as PDF**. Voir [Imports et export](/docs/imports-and-export/).
