---
title: Serveur d'IA local
description: Laissez un modèle que vous gérez vous-même (Ollama, LM Studio, oMLX, llama.cpp) rédiger les notes et réponses d'IndexOne, sur ce Mac ou votre réseau.
keywords: serveur d'ia local, local ai server, ollama, lm studio, omlx, llama.cpp, compatible openai, marge de contexte, clé d'api, keychain, tester la connexion, charger les modèles, serveur réseau
---

Si vous faites déjà tourner vos propres modèles, IndexOne peut les utiliser. La section Local AI server permet à Ollama, LM Studio, oMLX, llama.cpp ou à un autre serveur compatible OpenAI de rédiger vos notes et les réponses d'Ivy. Ivy reste le choix par défaut ; il s'agit d'une option avancée, désactivée tant que vous ne la configurez pas.

## La configurer

1. Ouvrez Settings › AI Models et développez **Local AI server (advanced)** en bas.
2. Saisissez l'**Address** du serveur. Les plus courantes sont :

   | Serveur | Adresse |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. Si votre serveur en demande une, saisissez sa **API key (optional)**.
4. Saisissez un nom de **Model**, ou choisissez **Load models** et sélectionnez-en un que le serveur propose.
5. Réglez la **Context allowance**.
6. Choisissez **Test connection**, puis **Save**.

Une fois enregistrée, la section affiche **On**, et **Local AI server** devient un choix de plus dans **AI in this workspace**. Sélectionnez-le pour chaque workspace où vous le voulez ; voir [L'IA dans chaque workspace](/docs/ai-models/). Pour ne plus l'utiliser, choisissez **Turn off**.

La transcription fonctionne toujours sur ce Mac avec Whisper. Le serveur rédige les notes et les réponses.

## Marge de contexte

La marge de contexte (context allowance) est la quantité de texte que le modèle peut lire d'un coup : sa fenêtre de contexte, comme `num_ctx` dans Ollama. La plus petite valeur est 16K (16 384 tokens), pour qu'une demande de note tienne toujours ; la valeur par défaut est 32K.

- Ollama reçoit votre marge de contexte à chaque requête.
- Pour les autres serveurs, chargez le modèle avec au moins cette fenêtre.

Une longue réunion est condensée morceau par morceau pour tenir dans la marge, au lieu d'être coupée. La place restante pour la transcription est mesurée à partir de la requête réelle, y compris vos notes saisies et les notes associées. Si le serveur arrête une note à sa limite de longueur, IndexOne signale la note comme incomplète et ne l'enregistre pas.

## Clé d'API

Le champ de clé d'API est destiné aux serveurs qui en demandent une, comme oMLX avec une clé d'API définie. La clé est conservée dans le Keychain de votre Mac, jamais dans les réglages d'IndexOne, et n'est envoyée qu'à l'adresse que vous avez saisie. Si vous changez l'adresse, saisissez de nouveau la clé. **Remove key** la supprime.

## Tester la connexion

Quand le serveur répond, Test connection affiche le modèle et le temps de réponse, par exemple « Connected · your-model answered in 850 ms ». Quand quelque chose ne va pas, il dit ce qui s'est passé :

| Message | Que faire |
| --- | --- |
| Your local AI server didn't answer. | Vérifiez qu'il fonctionne et que l'adresse et le port sont corrects. |
| Your local AI server asks for an API key. | Saisissez-la dans le champ de clé d'API. |
| Your local AI server refused the API key. | Copiez la clé depuis les réglages du serveur et saisissez-la de nouveau. |
| Your local AI server doesn't have this model. | Appuyez sur Load models et choisissez-en un qu'il propose. |
| Your local AI server ran out of memory for this model. | Réduisez la marge de contexte ou choisissez un modèle plus petit. |
| Your local AI server redirected to another address. | Saisissez l'adresse vers laquelle il redirige. |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | Vérifiez le port. |
| Your local AI server answered with an error. | Sa propre fenêtre ou son journal en donne la raison. |

## Un serveur sur ce Mac ou sur votre réseau

La destination de votre texte dépend uniquement de l'adresse.

- **Sur ce Mac** (`localhost`, `127.0.0.1` ou `::1`) : rien ne quitte votre Mac. Le choix du workspace indique « Nothing goes to an outside AI. »
- **N'importe où ailleurs sur votre réseau** : IndexOne le traite comme une IA externe. La section avertit que le texte des réunions sera envoyé à cet hôte, et vous devez cocher **Send meeting text to** cet hôte avant de pouvoir enregistrer. Les noms sont masqués d'abord ; voir [Masquage](/docs/redaction/).

IndexOne ne contacte que l'adresse que vous avez saisie et confirmée. Il ne suit pas les redirections et n'utilise pas de proxy issu de votre environnement : le texte des réunions et la clé d'API n'atteignent donc jamais un autre hôte.

> [!NOTE]
> Les anciennes notes rédigées avec l'ancien fournisseur Ollama portent l'étiquette « Ollama on this Mac ». La section Local AI server est arrivée dans la [3.17.1](/changelog/#v3.17.1) ; les clés d'API et les messages de test détaillés dans la [3.17.2](/changelog/#v3.17.2).
