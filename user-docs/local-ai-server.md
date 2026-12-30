---
title: Use your own AI server
description: Connect IndexOne to a model you run in Ollama, LM Studio, oMLX or another OpenAI-compatible server, on your Mac or on your network.
keywords: local ai server, ollama, lm studio, omlx, openai-compatible, context allowance, num_ctx, api key, test connection
---

If you already run a model in Ollama, LM Studio, oMLX or another OpenAI-compatible server, it can write your notes and answers in the Mac app. Your Mac still makes the transcript.

## Connect your server

1. Start your server and make sure a model is available in it.
2. Open Settings › Processing › More and expand **Local AI server (advanced)**.
3. Enter the **Address**. It is usually `http://localhost:11434` for Ollama, `http://localhost:1234` for LM Studio and `http://localhost:8000` for oMLX.
4. If the server asks for a key, enter it in **API key (optional)**.
5. Choose **Load models** and pick one, or type its name.
6. Choose **Test connection**. A working server answers with the model name and the response time.
7. Choose **Save**.

## Use it in a place

Saving the server doesn't switch anything yet. Go to the place where you want it, open Settings › Processing, choose **Change** next to **Who writes the text**, and pick **Local AI server**. IndexOne checks the server with a fixed test prompt that contains no meeting text.

If the server stops answering later, it stays the AI of that place and nothing is sent anywhere else instead. Start the server again, or [choose another AI](/docs/ai-models/).

## Set the context allowance

**Context allowance** is how much text the model can take in at once, the same as `num_ctx` in Ollama. The default is 32,768 tokens and the minimum is 16,384.

- Ollama receives this value with every request.
- In other servers, load the model with at least this window.

A transcript that is too long is condensed in parts to fit. A larger allowance needs more memory, so lower it or pick a smaller model if the server runs out.

## Use a server on another computer

A server at `localhost` runs on your Mac, so your text stays there. With any other address, IndexOne treats the server as an outside AI:

- Meeting text goes to that computer. You have to tick **Send meeting text to** with its name before you can save.
- Emails, phone numbers, card numbers and bank account numbers are masked first. Names are masked only when name masking is on. See [Redaction and cloud processing](/docs/redaction/).
- An API key can be sent only over HTTPS.

IndexOne contacts only the address you entered. If the server redirects to another address, the test tells you, and you enter the new address yourself.

## Remove the key or the server

The API key is kept in your Mac's Keychain and goes only to the address you saved it with. **Remove key** deletes it. **Turn off** disconnects the server, and places that used it go back to their default AI.
