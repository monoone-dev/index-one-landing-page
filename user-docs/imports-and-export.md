---
title: Imports and export
description: Bring in notes from Notion, Obsidian, Apple Notes or Markdown, import transcripts and videos, move folders to the web, and export as Markdown or PDF.
keywords: import, transcript, video, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, backup, restore, indexone on the web, indexone.tar, export, pdf, migrate
---

Settings › Imports brings notes in from other apps and moves folders between your Mac and IndexOne on the web. A meeting can also leave the app as Markdown or a PDF.

![Settings › Imports with the IndexOne on the web section and the Import from another app section, Notion selected](shot:settings-imports "Settings › Imports")

## Import from another app

Every import from another app runs on your Mac. Nothing is uploaded. Choose a source on the left:

| Source | What to do |
| --- | --- |
| Notion | In Notion, use Settings › Workspace › General › Export all workspace content, format **Markdown & CSV**, with **Create folders for subpages** on. Then choose **Choose export .zip…** for the archive Notion emails you, or **Choose unpacked folder…**. |
| Obsidian | Choose the vault folder. `[[wikilinks]]` and front matter are already the format IndexOne uses, so nothing is rewritten. The `.obsidian` settings and `.trash` are skipped. |
| Apple Notes | Choose **Read my Notes**. Notes has no export, so IndexOne asks the app directly; macOS asks your permission the first time. |
| Markdown files | Choose any folder of `.md` files. Every `.md` file inside, subfolders included, becomes a note. PNG and WebP images the notes link to come along. |
| Meeting transcript | See below. |
| IndexOne backup | Restores a backup made in Settings › Backups. See below. |

### Check before you import

Every import is planned before anything is written. **What this will do** shows how many new notes it will create, how many are **already here — will update**, and the attachments it brings. Choose where the notes go under **Import into**, and turn on **Mirror the source tree** to keep the original folder nesting. Then choose **Import** (for a backup, **Restore**).

Running an import again doesn't duplicate anything: notes already imported are updated. If you stop an import, what was imported so far is kept, and running it again picks up the rest. IndexOne doesn't write into a locked folder; unlock it first.

Imported notes are ordinary notes: filed in a folder, searchable, linkable and part of what Ivy can read.

### Import a meeting transcript

If you have a transcript but no recording, IndexOne can turn it into a meeting. It reads transcripts exported from Teams, Zoom or Google Meet, subtitle files (`.vtt` or `.srt`) and plain text.

1. In Settings › Imports, choose the transcript import and pick the file.
2. Enter the meeting's date. If it is missing, IndexOne shows an error under the field.
3. Choose a folder, or leave the meeting unfiled.

IndexOne opens the new meeting with its timestamps and speakers, then writes the note.

### Restore an IndexOne backup

Choose the `index-one.backup` folder (the newest backup inside is used) or one dated folder in it.

- A backup made with **Restorable in IndexOne** turned on rebuilds your spaces, projects, folders, notes and meetings exactly as they were. Folders that already exist with the same name are reused, so nothing is duplicated.
- Any other backup brings the notes back into a new **Restored from backup** folder, with meeting notes and transcripts in a **Meetings** folder and images re-attached, so nothing you already have is overwritten.

This is also how you move On this Mac to a new Mac; see [Install and update](/docs/install-and-updates/#moving-to-a-new-mac) and [Backups](/docs/backups/).

## Import a video

On Mac and on the web, an MP4 or MOV video becomes a note with a transcript, a summary and screenshots taken through the video. Select a screenshot to jump the player to that moment.

- **On the Mac**, drop the video onto the list of meetings. In On this Mac, IndexOne processes the video on your Mac. For each video you choose whether Claude Code or Codex may look at its pictures. IndexOne reads the frames in two passes, ignores subtitles burned into the picture and places up to 45 screenshots in the note.
- **On the web**, use the import button, drop the file, or import it into an open note. The video is uploaded to your space and processed on IndexOne's servers. A processing dock shows the import on every screen until it is done.

With the [Study notes](/docs/plugins/) plugin on, a video can also become a study note with chapters, review questions and diagrams.

## IndexOne on the web

The **IndexOne on the web** section moves folders between your Mac and app.index-one.io.

### Copy to IndexOne on the web

1. Choose **Export for the web…** and pick the folders to copy.
2. Choose **Save file…**. IndexOne saves them as one `.indexone.tar` file. Everything also stays on your Mac.
3. On app.index-one.io, open Settings › Imports, choose **Import from IndexOne desktop** and pick the file.

The file holds your notes, with their history, and your meetings with their transcript and AI note. Audio and screen recordings stay on your Mac, and tasks, projects and Ivy's memory are not included.

### Import from IndexOne on the web

1. Download an export from app.index-one.io.
2. In Settings › Imports, choose **Choose file…** under **Import from IndexOne on the web** and open it.
3. IndexOne checks the whole file and shows what each space holds and how much of it you already have. For each space, pick a new folder or an existing one.
4. Each space becomes a folder on your Mac. Items you already imported are skipped.

The import brings notes, meetings with their transcript and AI note, and uploaded documents. Audio comes along when the web still has it. IndexOne refuses a damaged or altered file before it writes anything, and a locked folder can't receive an import.

## Export a meeting or your notes

A meeting can leave IndexOne on its own. In the meeting's **More** menu:

- **Copy Markdown** copies the note to the clipboard.
- **Save Markdown…** saves it as a `.md` file.
- **Save as PDF** saves it as a PDF.

To export your notes all at once, make a backup: it writes notes, meeting notes and transcripts as plain `.md` files in a folder you choose. See [Backups](/docs/backups/).
