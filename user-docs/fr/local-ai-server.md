---
title: Utiliser votre propre serveur d’IA
description: Connectez IndexOne à un modèle que vous exécutez dans Ollama, LM Studio, oMLX ou un serveur compatible OpenAI, sur votre Mac ou votre réseau.
keywords: serveur d’ia local, ollama, lm studio, omlx, compatible openai, contexte autorisé, num_ctx, clé d’api, tester la connexion, local ai server
---

Si vous exécutez déjà un modèle dans Ollama, LM Studio, oMLX ou un autre serveur compatible OpenAI, il peut rédiger vos notes et vos réponses dans l’app Mac. La transcription reste faite par votre Mac.

## Connecter votre serveur

1. Démarrez votre serveur et vérifiez qu’un modèle y est disponible.
2. Ouvrez Réglages › Traitement › Plus et dépliez **Serveur d’IA local (avancé)**.
3. Saisissez l’**Adresse**. C’est en général `http://localhost:11434` pour Ollama, `http://localhost:1234` pour LM Studio et `http://localhost:8000` pour oMLX.
4. Si le serveur demande une clé, saisissez-la dans **Clé d’API (facultatif)**.
5. Choisissez **Charger les modèles** et sélectionnez-en un, ou saisissez son nom.
6. Choisissez **Tester la connexion**. Un serveur qui fonctionne répond avec le nom du modèle et le temps de réponse.
7. Choisissez **Enregistrer**.

## L’utiliser dans un lieu

Enregistrer le serveur ne change encore rien. Allez dans le lieu voulu, ouvrez Réglages › Traitement, choisissez **Modifier** à côté de **Qui rédige le texte** et sélectionnez **Serveur d’IA local**. IndexOne vérifie le serveur avec une requête de test fixe qui ne contient aucun texte de réunion.

Si le serveur cesse ensuite de répondre, il reste l’IA de ce lieu et rien n’est envoyé ailleurs à la place. Redémarrez le serveur, ou [choisissez une autre IA](/docs/ai-models/).

## Définir le contexte autorisé

**Contexte autorisé** est la quantité de texte que le modèle peut traiter à la fois, comme `num_ctx` dans Ollama. La valeur par défaut est de 32 768 jetons et le minimum de 16 384.

- Ollama reçoit cette valeur avec chaque requête.
- Dans les autres serveurs, chargez le modèle avec au moins cette fenêtre.

Une transcription trop longue est condensée par parties pour tenir. Un contexte plus grand demande plus de mémoire : réduisez-le ou choisissez un modèle plus petit si le serveur en manque.

## Utiliser un serveur sur un autre ordinateur

Un serveur à l’adresse `localhost` tourne sur votre Mac : votre texte y reste. Avec toute autre adresse, IndexOne traite le serveur comme une IA externe :

- Le texte des réunions part vers cet ordinateur. Vous devez cocher **Envoyer le texte des réunions à** suivi de son nom avant de pouvoir enregistrer.
- Les e-mails, les numéros de téléphone, les numéros de carte et les numéros de compte bancaire sont masqués d’abord. Les noms ne sont masqués que si le masquage des noms est activé. Consultez [Masquage et traitement cloud](/docs/redaction/).
- Une clé d’API ne peut être envoyée qu’en HTTPS.

IndexOne ne contacte que l’adresse saisie. Si le serveur redirige vers une autre adresse, le test vous le signale et vous saisissez vous-même la nouvelle adresse.

## Supprimer la clé ou le serveur

La clé d’API est conservée dans le Trousseau de votre Mac et n’est envoyée qu’à l’adresse avec laquelle vous l’avez enregistrée. **Supprimer la clé** l’efface. **Désactiver** déconnecte le serveur, et les lieux qui l’utilisaient reviennent à leur IA par défaut.
