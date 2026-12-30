---
title: Redaction and cloud processing
description: Allow or stop cloud processing, see what IndexOne removes from text before an outside AI gets it, and learn what redaction cannot hide.
keywords: redaction, cloud processing, name masking, emails, phone numbers, card numbers, iban, claude code, codex, images, model calls
---

When you use an AI outside your Mac, IndexOne removes certain personal details from the text first. This page shows how to allow or stop that traffic, and what redaction misses.

![The Processing page with the current AI, cloud processing and image settings](shot:settings-ai "Settings › Processing")

## Allow or stop cloud processing

Claude Code and Codex do not run until you allow cloud processing.

1. Open Settings › Processing.
2. Next to **Who writes the text**, choose **Change** and pick an AI.
3. Read where your notes are kept, what the AI receives and what is removed.
4. Choose **Allow and use**.

The permission covers Claude Code and Codex in every place that uses them. To withdraw it, choose **Turn off** under **Cloud processing**. New notes and answers cannot be made with them until you allow it again. You can switch to **Ivy on this Mac** instead.

**Review** next to **Sample request** shows the current route at any time.

## What is always removed

IndexOne looks for these patterns and replaces them before sending:

- email addresses
- phone numbers
- card numbers
- bank account numbers

The real values are put back in the note or answer on your Mac. Dates and amounts are sent, because a summary needs them.

This applies to Claude Code, Codex, a [local AI server](/docs/local-ai-server/) on another computer, and searches in connected services. With Ivy on this Mac nothing is sent, so nothing is removed.

Ivy on the web works differently: your recordings go to IndexOne servers as they are. See [What leaves your Mac](/docs/data-flow/).

## Names

> [!WARNING]
> In version 3.42 the name masking model cannot be downloaded, so you cannot turn name masking on for the first time. Expect names to be sent to an outside AI. If a name must not leave your Mac, use Ivy on this Mac.

Name masking still works on Macs that already have the model. It finds names in Polish and English text and can miss some. The switch is **Hide emails and names before sending** in Settings › Processing. Emails are removed whether it is on or off.

On those Macs masking pauses during a recording. A question you ask then is held back. Choose **Send without name masking** to send it anyway, or keep it until the recording ends.

## Images

Text in images is read on your Mac and sent with the note's text, after the same patterns are removed.

The pictures stay on your Mac unless you turn on **Send note images to the AI model**, which works with Claude Code, or allow pictures for a video you import. Nothing inside a picture can be masked, including faces, handwriting and names on a slide.

## Check what was removed

Switch to **On this Mac** and open Settings › Model calls. **Patterns removed** shows the total. **Details** beside a call lists how many emails, phone numbers, cards and names were removed, and says when names were not masked.

## What redaction cannot do

Redaction hides patterns. It does not make a text anonymous: job titles, company names, projects and the story itself can still identify someone. An unusual way of writing a number can also slip through. For sensitive meetings, keep the work in On this Mac with Ivy on this Mac.
