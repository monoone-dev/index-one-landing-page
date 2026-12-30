---
title: Known limitations
description: Check what IndexOne needs and where it stops, including Mac and macOS versions, recording length, name masking, folder locks and offline work.
keywords: known limitations, requirements, apple silicon, macos, recording limit, video length, memory, offline, name masking, backups
---

Check this page before you rely on IndexOne for something important, or when a feature is missing on your Mac.

## Mac and macOS

- IndexOne needs a Mac with Apple Silicon (M1 or later) and macOS 13.4 or later. It does not run on Intel Macs.
- [Screen recording](/docs/screen-recording/) needs macOS 14 or later.
- Ivy on this Mac needs enough memory. If yours is too small, Settings › Processing › More says **This Mac doesn't have enough memory for Ivy.** You can choose another AI there. See [Choose your AI](/docs/ai-models/).

## Recording length

| What you record or import | Longest length |
| --- | --- |
| A recording in On this Mac, or in Personal when your Mac makes the transcript | 4 hours |
| A recording processed on IndexOne servers | 2 hours |
| A recording saved to an organization | 2 hours |
| An imported video | 2 hours |

IndexOne warns you 10 minutes before a recording reaches its limit. For a longer meeting, finish the recording and start another one. Low account storage can shorten the time further.

## Privacy

- **Names are sent to outside AI.** In version 3.42 the name masking model cannot be downloaded, so masking works only on Macs that already have it. Even there it can miss names. See [Redaction and cloud processing](/docs/redaction/).
- **Pictures cannot be masked.** If you allow images to be sent, faces, handwriting and text in them go as they are.
- **Account content is not end-to-end encrypted.** See [What leaves your Mac](/docs/data-flow/).

## Locks

- Protected folders work only in On this Mac.
- Locking the app does not stop a recording in progress.
- Screen sharing is detected from the windows of known apps, so a share can be missed.
- A protected folder opens only with the key in that Mac's Keychain. If the key is lost, the contents cannot be recovered. See [Lock the app and folders](/docs/app-lock/).

## Backups

- Backups leave out audio, screen recordings, tasks, the trash and protected folders.
- Backup files are not encrypted.
- There are no scheduled backups. See [Backups](/docs/backups/).

## Working offline

- On this Mac works offline once the models are downloaded, as long as you use Ivy on this Mac.
- Personal and organizations need a connection the first time. After that you can open the copy on your Mac offline, and your edits are sent when you are back online.
- Claude Code, Codex, Ivy on the web and connected services need a connection.

## Account places

- When account storage is full, new recordings and uploads to the account are paused. See [Storage](/docs/storage/).
- Sources in Ivy's answers show the time in the recording only in Personal and organizations. In On this Mac a source opens the recording without a time.
