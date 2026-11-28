---
title: Verrouillage et Touch ID
description: Verrouillez IndexOne avec Touch ID ou le mot de passe du Mac, choisissez le délai, verrouillez au partage d'écran et protégez dossiers, notes et réunions.
keywords: verrouillage de l'app, app lock, touch id, mot de passe du Mac, verrouiller après, partage d'écran, protéger, protection, tout verrouiller, déverrouiller, inactivité
---

IndexOne peut demander Touch ID ou le mot de passe de votre Mac avant de s'ouvrir, et se verrouiller quand vous vous éloignez ou partagez votre écran. Vous pouvez aussi protéger un Workspace, un dossier, une note ou une réunion : son contenu reste alors chiffré jusqu'à ce que vous le déverrouilliez.

![La page de réglages Privacy & Security avec la section App lock en haut](shot:settings-privacy "Settings › Privacy & Security")

## Verrouiller toute l'app

Ouvrez Settings › Privacy & Security › App lock.

- **Require Touch ID or your Mac password to open IndexOne** active le verrouillage. IndexOne demande Touch ID ou votre mot de passe avant d'enregistrer ce réglage : vous ne risquez donc pas de vous enfermer dehors.
- **Lock after** définit le moment du verrouillage : **Immediately**, ou après **1 minute**, **5 minutes** (valeur par défaut), **15 minutes** ou **1 hour** sans activité. **Immediately** verrouille dès que vous passez à une autre app ou masquez la fenêtre.
- **Lock when screen sharing starts** verrouille IndexOne quand il détecte Zoom, Teams, Meet, Webex, Slack ou une autre app de partage d'écran. Ce réglage est activé par défaut.
- **Lock now** apparaît une fois le verrouillage activé et verrouille l'app aussitôt.

Désactiver le verrouillage, choisir un délai plus long ou désactiver **Lock when screen sharing starts** demande aussi Touch ID ou votre mot de passe.

Quand le verrouillage est activé, IndexOne démarre verrouillé. Une app verrouillée affiche seulement « IndexOne is locked ». Choisissez **Unlock**, puis utilisez Touch ID ou le mot de passe de votre Mac.

Verrouiller l'app verrouille aussi tous les dossiers, notes et réunions protégés que vous aviez déverrouillés.

> [!NOTE]
> L'enregistrement et les apps connectées continuent de fonctionner pendant qu'IndexOne est verrouillé. Une app d'IA connectée par le serveur MCP local peut toujours lire les workspaces que vous lui avez autorisés. Pour garder un contenu hors de portée des apps connectées, protégez-le (voir plus bas) ou désactivez son workspace dans les réglages MCP. Voir [MCP](/docs/mcp/).

## Protéger un Workspace, un dossier, une note ou une réunion

Dans On this Mac, vous pouvez protéger un élément seul :

- un Workspace ou un dossier : choisissez **Protect…** dans son menu, dans la barre latérale ;
- une note ou une réunion : choisissez **Protect…** dans son menu.

Le panneau latéral **Protect** s'ouvre. Activez **Require Touch ID or your Mac password**. L'élément, ou tout le contenu d'un Workspace ou d'un dossier, est alors chiffré et masqué de la recherche, d'Ivy et des apps connectées jusqu'à ce que vous le déverrouilliez.

**Lock again after inactivity** définit combien de temps un élément déverrouillé reste ouvert sans activité : **Never**, **1 minute**, **5 minutes**, **15 minutes** ou **1 hour**. **Lock now** le verrouille tout de suite.

Quelques règles :

- Une note qui appartient à une réunion est protégée par sa réunion.
- Une note ou une réunion placée dans un dossier verrouillé est déjà protégée par le verrou de ce dossier.
- Pour retirer la protection, ouvrez **Protection…** et désactivez l'interrupteur. IndexOne vous demande de confirmer, puis demande Touch ID ou votre mot de passe. Tout est alors déchiffré et de nouveau visible.
- Un élément protégé ne peut ni être supprimé ni être déplacé tant que vous n'avez pas retiré sa protection.

La protection est disponible dans On this Mac. Les espaces personnels et d'organisation vivent dans votre compte IndexOne et suivent les règles d'accès de ce compte. Voir [Organisations](/docs/organizations/).

## Déverrouiller et reverrouiller

Sélectionnez un élément verrouillé et choisissez **Unlock**, puis utilisez Touch ID ou le mot de passe de votre Mac. Un élément reste déverrouillé pour cette session seulement.

La barre latérale indique combien d'éléments protégés sont déverrouillés, avec **Lock all**. Verrouiller un dossier verrouille aussi tout ce qu'il contient.

Les dossiers et éléments déverrouillés se reverrouillent aussi tout seuls quand IndexOne détecte un partage d'écran, même si App lock est désactivé.

## À ne pas confondre avec le verrou d'une note

Le verrou de l'éditeur, qui met une note en lecture seule, est une autre fonction. Il ne chiffre rien. Pour chiffrer une note, protégez-la comme décrit plus haut.

Pour savoir comment la protection fonctionne en interne, voir [Le modèle de verrouillage](/docs/lock-model/).
