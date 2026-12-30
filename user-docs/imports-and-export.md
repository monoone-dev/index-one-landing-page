---
title: Imports and export
description: Bring notes in from Notion, Obsidian, Apple Notes or Markdown, import recordings and transcripts, and save or move copies of your work.
keywords: import, export, notion, obsidian, apple notes, markdown, transcript, vtt, srt, video, recording, backup, restore, save a copy, archive for the web, pdf
---

You can bring in notes, transcripts and recordings, save your work as files, and move it between your Mac and your account.

## Import notes from another app

These steps are for the Mac app.

1. Open Settings › Import data.
2. Under **Source**, choose Notion, Obsidian, Apple Notes or Markdown files.
3. Choose **Choose and scan**. IndexOne shows what is new and what it will update.
4. Choose the folder to import into.
5. Start the import. If you stop halfway, the notes already imported stay.

![Import settings with the source picker and the scan button](shot:settings-imports "Settings › Import data")

What to know about each source:

- **Notion**: first export the whole workspace from Notion as **Markdown & CSV**, with folders for subpages. Databases are skipped.
- **Obsidian**: choose your vault folder. IndexOne doesn't change its files.
- **Apple Notes**: macOS asks you to allow access.
- **Markdown files**: every `.md` file in the folder and its subfolders is read, with linked PNG and WebP images.

An import is a one-time copy. Later changes in the other app don't follow. A locked folder can't receive an import until you unlock it.

## Import a transcript or recording

- **Transcript**: choose Create › **Import a transcript** and pick a `.vtt`, `.srt`, `.docx` or `.txt` file. Check the title, date and speakers before you save.
- **Recording**: choose Create › **Load a recording** and pick an MP4, MOV or M4V file, one at a time. IndexOne makes a meeting from it, and you can add screenshots from the video.

> [!IMPORTANT]
> In an account, the sound and video of an imported recording are stored on IndexOne's servers. You confirm that you have the right to use the recording first.

## Save a copy of your work

1. On your Mac, open Settings › Copies and export.
2. Choose a format: **Markdown + structure**, **Markdown only** or **Archive for the web**.
3. Choose **Save a copy**.

The copy leaves out the trash, tasks, other people's materials and protected folders. To keep copies you can restore, see [Backups](/docs/backups/).

To restore one, open Settings › Import data and choose **IndexOne backup** as the source.

## Export one meeting or note

In a meeting, choose ⋯ › **Export** and pick what to save. Depending on the meeting, you can choose Markdown, PDF, sound, or video with sound.

For a note in your account, open ⋯ › More › **Save Markdown…**.

Exported files are outside the app's protection, including any lock you set.

## Move work from your Mac to your account

1. In Settings › Copies and export, choose **Archive for the web** and then **Save a copy**.
2. Pick the folders and choose **Save file…**.
3. In your account on the web, open Settings › Import data, choose **Archive from the Mac** as the source and pick the file.

The archive holds notes with their history, and meetings with their transcript and Ivy note. It doesn't hold sound, screen recordings, tasks, projects or Ivy memory. Locked folders and meetings without a transcript stay on your Mac.

## Move work from the web to your Mac

1. On the web, switch to the place you want to copy and open Settings › Copies and export. Under **Export from the server**, choose **Prepare** and then **Download**. Only owners and admins can download an organization.
2. On your Mac, open Settings › Import data and choose **Archive from the web** as the source.
3. Choose **Choose and scan** and pick a folder.

Each Space becomes a folder. Items you already imported are skipped. Sound comes along if the web still has it.

## Related pages

- [Storage](/docs/storage/)
- [What leaves your Mac](/docs/data-flow/)
