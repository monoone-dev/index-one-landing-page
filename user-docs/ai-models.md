---
title: Choose your AI
description: Choose which AI writes your notes and answers in each place, from Ivy on this Mac or on the web to Claude Code, Codex or your own server.
keywords: processing, ai models, ivy on this mac, ivy on the web, claude code, codex, cloud processing, whisper, transcription model, download ivy
---

You decide which AI writes your notes and answers, and whether that happens on your Mac. On this Mac, Personal and each organization keep their own choice.

![The Processing page in Settings for On this Mac: Ivy on this Mac writes the text, with the Cloud processing and Images and masking sections below](shot:settings-ai "Settings › Processing")

## Change the AI for a place

1. Go to the place in the switcher at the top of the sidebar.
2. Open Settings › Processing.
3. Next to **Who writes the text**, choose **Change**.
4. Pick an AI. IndexOne shows what would be sent and where, then asks you to confirm.

The change applies from the next note or question. What you already have stays as it is. **Review**, next to **Sample request**, shows the route your text takes now.

## What each choice does

| Choice | Transcript | Notes and answers |
| --- | --- | --- |
| **Ivy on this Mac** | On this Mac | On this Mac |
| **Ivy on the web** (Personal and organizations only) | On IndexOne servers | On IndexOne servers |
| **Claude Code** | On this Mac | Sent to Claude Code |
| **Codex** | On this Mac | Sent to Codex |
| **Local AI server** (once you set it up) | On this Mac | On the server you run |

Ivy on this Mac is the default. In Personal and organizations, a Mac without enough memory for it starts with Ivy on the web.

With Ivy on this Mac, nothing goes to an outside AI. In Personal or an organization, the finished recording, transcript and note are still saved to that place. [What leaves your Mac](/docs/data-flow/) has the full picture.

## Download Ivy

Ivy on this Mac needs a model, which you download once. Open Settings › Processing › More. The **Ivy on this Mac** row shows the size and a **Download** button, or **Ready** when the model is in place. If your Mac can't run it, the row says so.

## Use Claude Code or Codex

Both use the command-line tool installed on your Mac and your own login there.

1. Install the tool and sign in to it. Codex must be version 0.147 or later.
2. Open Settings › Processing › More and check its card under **AI connections**. If something is missing, the card says what to do.
3. Choose the tool under **Who writes the text**.
4. If cloud processing is off, choose **Allow and use**.

That permission covers both tools in every place that uses them. To withdraw it, choose **Turn off** under **Cloud processing**. After that, they can't write new notes or answers until you allow it again.

Emails, phone numbers, card numbers and bank account numbers are masked before text is sent. Names are masked only when name masking is on with a model already on your Mac. In version 3.42 that model cannot be downloaded. See [Redaction and cloud processing](/docs/redaction/).

## Choose the transcription model

Transcripts made on your Mac use Whisper. Open Settings › Sound and speakers to set the **Speech language**, see the **Model on this Mac** and download another one. **Own file** lets you use a Whisper model file you already have.

## When an organization turns processing off

Owners and admins can turn off processing on IndexOne servers. Ivy on the web then shows "Turned off by your organization" and can't be picked. Processing on your Mac keeps working. See [Personal and organizations](/docs/organizations/).
