---
title: What leaves your Mac
description: See what IndexOne keeps on your Mac, what it sends by default and how to turn each item off, and what leaves only when you choose it.
keywords: privacy, data flow, network, update check, usage statistics, error reports, telemetry, cloud processing, account, offline, model calls
---

Use this page to decide what you let IndexOne send: what stays on your Mac, what goes out by default, and what leaves only after you choose it.

## What stays on this Mac

Work in **On this Mac** with **Ivy on this Mac** writing the text, and your content is made and kept on your computer:

- audio and screen recordings
- transcripts, made by a speech model on your Mac
- notes, tasks, reminders, people and topics
- questions to Ivy, its answers and the search index
- encryption keys, which sit in the macOS Keychain

You need no account for this. Once the models are downloaded, it works without a network connection.

## What IndexOne sends by default

None of these messages contains meetings, notes, transcripts or file names.

| What | What it contains | How to turn it off |
| --- | --- | --- |
| Update check, once at each launch | A request to GitHub for the newest version, with the app's name and version | Settings › Updates › More › **Check for updates on launch** |
| Version check, at launch and then every hour | Your app version, sent to IndexOne to learn whether it is still supported | The same switch, if no account has been used on this Mac |
| Usage statistics, at most once a day | A random install ID, app version, macOS version, processor type, system language and region | Settings › Report a problem › **Send usage statistics** |
| Speech helper models, the first time a recording needs them | A download request to Hugging Face | Settings › Sound and speakers › **Skip silence** and **Tell voices apart in a recording**, before your first recording |

After an account has been used on this Mac, the version check runs even with the switch off. Usage statistics are sent without your account.

## What leaves only when you choose it

### Reports to IndexOne

- **Error reports.** IndexOne asks once whether to send them. If you agree, a report holds the error type and code, the place in the app's code, the app and macOS versions, the time, the kind of screen and a random report ID. It leaves out the error's text, your content and your account. Change this in Settings › Report a problem › **Send error reports**.
- **Feedback.** A report you write goes to IndexOne with the images and technical details you leave attached. IndexOne then checks for replies. See [Get help](/docs/diagnostics/).

### Your account

- **Signing in** sends your sign-in details to IndexOne, or uses Apple, Google or GitHub.
- **Personal and organizations** store their content on IndexOne servers: notes, transcripts and recordings. This includes meetings transcribed on your Mac. An encrypted copy stays on the Mac so you can open it offline.
- **Ivy on the web** sends your recordings as they are, and your questions, to IndexOne servers. They make the transcript, note and answers with the help of outside AI providers.
- While you are signed in, IndexOne regularly contacts its servers to sync, check your plan and look for replies to your reports.

> [!IMPORTANT]
> Content in Personal and organizations is not end-to-end encrypted. IndexOne, as the operator, can read it on its servers. Locks on your Mac do not change that.

The [privacy policy](https://app.index-one.io/legal/en/privacy-policy.html) lists the providers, server locations and how long data is kept.

### AI outside this Mac

IndexOne removes emails, phone numbers, card numbers and bank account numbers from text first. Pictures go as they are. Names stay in unless name masking works on your Mac. See [Redaction and cloud processing](/docs/redaction/).

| What you turn on | What is sent | Where it goes |
| --- | --- | --- |
| Claude Code | Transcripts, questions and the passages Ivy finds | Anthropic |
| Codex | The same text | OpenAI |
| Local AI server on another computer | The same text, never pictures | The address you confirmed |
| **Send note images to the AI model** | Up to four note images with a question, or up to 36 frames of a screen recording with a meeting | Anthropic, through Claude Code |
| Pictures from a video you import | Frames of that one video; IndexOne asks each time | Anthropic or OpenAI |
| **Rules, then ask the model** in automatic filing | Your instruction, titles, folder names, each item's month and kind, up to three labels (people, topics, tags) and the first line of an untitled note | The AI you use |

Claude Code and Codex stay off until you allow cloud processing. To stop them, choose **Turn off** under **Cloud processing** in Settings › Processing. A Local AI server on this Mac sends nothing out.

### Services and other apps

- **Connected services** are off until you agree to each one. Brave web search, Jira, Slack and Notion receive a search query with the same details removed. For ClickUp, IndexOne reads recently updated tasks and sends no query.
- **MCP servers you add** receive Ivy's queries after you agree.
- **My agents** lets AI apps on this Mac read your notes. The connection stays on the Mac, but the app that reads a note may send it to its own provider. See [Connect AI apps with MCP](/docs/mcp/).
- **Plugins and Ivy skills** from the online catalog are loaded through your account.
- **Speech, Ivy and search models** come from Hugging Face when you download them.

## Check what was sent to AI

1. Switch to **On this Mac**.
2. Open Settings › Model calls.
3. Pick the last 7, 30 or 90 days.
4. Under **Recent calls**, choose **Details** to see the destination, model, time and how many details were removed.

The list records calls, not the text in them.
