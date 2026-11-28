---
title: Langues et traduction
description: Choisissez la langue de vos notes, traduisez une réunion et ses sous-titres en direct, et utilisez le plugin Languages et son glossaire.
keywords: langues, traduction, traduire, langue des notes, seconde langue, comparer avec l’original, traduction en direct, traduction de transcription, glossaire, plugin languages, multilingue
---

IndexOne peut rédiger vos notes dans la langue de votre choix, quelle que soit la langue de la réunion, et traduire ensuite la note et la transcription d’une réunion. L’original n’est jamais modifié. Les sous-titres en direct peuvent être traduits pendant l’enregistrement. Le plugin Languages ajoute une seconde copie de chaque note, un bouton de langue sur chaque réunion et un glossaire.

## La langue de vos notes

Settings › Notes › **Notes language** définit la langue dans laquelle Ivy rédige les notes :

- **Auto — match the meeting** : toute la note, titres compris, est rédigée dans la langue parlée pendant la réunion.
- Une langue : chaque note est rédigée dans cette langue, quelle que soit la langue parlée.

Ce réglage est disponible sans le plugin. La transcription garde la langue détectée, ou celle que vous avez définie dans Settings › Transcription.

Settings › Notes propose aussi un **Workspace glossary** : une graphie par ligne, avec des alias facultatifs après un signe égal, pour que les noms s’écrivent de la même façon dans toutes les notes.

## Traduire une réunion

Toute réunion qui a une note ou une transcription peut être traduite en anglais, polonais, allemand, espagnol, français, italien, portugais, ukrainien, néerlandais, chinois ou japonais.

1. Ouvrez la note ou la transcription de la réunion.
2. Dans la barre de traduction, choisissez une langue, puis **Translate**.
3. Une fois la traduction terminée, un sélecteur permet de passer de **Original** à chaque traduction.

- Les traductions sont en lecture seule. Passez à Original pour modifier la note.
- Dans une transcription traduite, **Show original** affiche la ligne d’origine sous chaque ligne traduite.
- Quand l’original change, sa traduction est marquée **Outdated**. **Re-translate** la remet à jour.
- Chaque langue peut être supprimée séparément avec le bouton de la corbeille.
- Les traductions sont conservées avec la réunion et sont verrouillées et déverrouillées avec son dossier.

La traduction utilise l’IA choisie pour l’espace de travail dans Settings › AI Models, avec les mêmes réglages de confidentialité et le même masquage que pour les notes.

## Traduction en direct

Pendant un enregistrement, ouvrez le menu **Translate** en haut du panneau Live transcript et choisissez une langue. Chaque ligne de sous-titre reçoit sa traduction en dessous. Choisissez **Translate: Off** pour arrêter.

Avec une IA sur l’appareil, la traduction en direct ne peut pas fonctionner en même temps que les sous-titres en direct. IndexOne vous le signale, et la transcription finale est alors traduite après l’arrêt de l’enregistrement.

## Le plugin Languages

Le plugin gratuit Languages fonctionne sur le Mac et sur le web, pour vous-même ou pour toute une organisation. Installez-le depuis **Plugins** dans la barre de gauche ; vous devez être connecté. Voir [Plugins](/docs/plugins/).

Ses réglages se trouvent dans Settings, sous Plugins › Languages :

| Réglage | Ce qu’il fait |
| --- | --- |
| Notes language | Le même réglage que Settings › Notes. |
| Also write every note in | Une seconde copie de chaque note, rédigée en même temps dans une autre langue. Choisissez None pour la désactiver. |
| Quick languages | Les langues proposées en premier quand vous traduisez. |
| Translate the transcript too | Chaque ligne de la transcription reçoit sa traduction, avec l’original à côté. |
| Glossary | Les noms et termes qu’Ivy garde tels quels ou traduit comme vous le souhaitez. |

### Par enregistrement

L’écran Record gagne une ligne **Note language**. Elle définit la langue de la note de cet enregistrement seulement et montre celle que vous utilisez habituellement.

### Sur une réunion

Le plugin ajoute un bouton de langue à la note :

- **Read in** liste l’original et chaque langue que la réunion possède, y compris votre seconde copie.
- **Translate to another language…** traduit la réunion plus tard. La nouvelle langue est ajoutée au bouton, et vous pouvez aussi traduire la transcription.
- **Compare with original** affiche une traduction et l’original côte à côte.

Une bannière au-dessus d’une note traduite indique de quelle langue elle a été traduite. Une traduction suit les modifications de l’original et se met à jour quand il change.

### Glossaire

Utilisez **Add term** pour ajouter un nom ou un terme. Pour chacun, choisissez de le garder tel quel (**Never translate**) ou indiquez le mot à utiliser dans une langue. Les traductions affichent « glossary applied » quand le glossaire a été utilisé.

### Dans une organisation

Les propriétaires et les administrateurs définissent les langues de toute l’organisation dans ses réglages :

- **Notes language** remplace le réglage personnel des membres au sein de l’organisation. Les membres voient « Notes in (language) — set by (organization) » dans leurs propres réglages.
- **Also write every note in** ajoute une seconde copie pour toute l’organisation.
- **Members can translate for themselves** décide si les membres peuvent ajouter leurs propres traductions.
- L’organisation peut avoir son propre glossaire, utilisé en complément du vôtre.

## Pages liées

- [Enregistrement et transcription](/docs/recording/)
- [Modèles d’IA](/docs/ai-models/)
- [Masquage des données](/docs/redaction/)
