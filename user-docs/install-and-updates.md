---
title: Install and update IndexOne
description: Install IndexOne on your Mac, check the download, keep the app up to date, and move your notes and meetings from an old Mac to a new one.
keywords: install, download, dmg, checksum, update, check version, restart, required update, new mac, move, backup, restore, apple silicon
---

This page shows how to install IndexOne, keep it up to date and move your work to a new Mac. You need a Mac with an Apple silicon chip (M1 or later) and macOS 13.4 or later. There is no version for Macs with an Intel chip.

## Install

1. Download the `.dmg` file from the [latest release](https://github.com/monoone-dev/index-one-landing-page/releases/latest).
2. Open the file and drag IndexOne to your **Applications** folder.
3. Open IndexOne from Applications.
4. Follow the setup. See [Your first recording](/docs/first-recording/).

### Check the download

This step is optional. Each release includes a file called `SHA256SUMS.txt`. Save it in the same folder as the `.dmg`, open Terminal in that folder and run:

```bash
shasum -a 256 --ignore-missing -c SHA256SUMS.txt
```

The line for the `.dmg` should end with `OK`. If it doesn't, delete the file and download it again.

## Update

1. Open Settings › Updates.
2. Choose **Check version**.
3. If there is a newer version, choose **Download**. IndexOne checks the signature of the file.
4. Choose **Install update**.
5. Choose **Restart now** when you are ready.

Finish any recording or processing first. IndexOne does not install or restart while one is running. To read what changed, choose **What's new?** on the same page.

### Check when the app starts

Go to Settings › Updates › **More** and use **Check for updates on launch**. When it is on, IndexOne asks GitHub once at each launch whether there is a new version. The request identifies the app and its version. It contains none of your content.

### When IndexOne asks you to update

Sometimes a strip at the top says that a new version is available. Choose **Update and restart** to do everything in one step.

If your version no longer works with IndexOne, you see **Update IndexOne to continue**. Choose **Update and restart** there too. Your notes stay on your Mac. A recording that is running is not interrupted: the message waits until you finish it.

If the update fails, download the latest version and install it over the old one.

## Move to a new Mac

Work in Personal and organizations is in your account. Sign in on the new Mac to see it. For work in **On this Mac**, make a copy and restore it.

On the old Mac:

1. Open Settings › Copies and export.
2. Choose a folder you can move to the new Mac, for example on an external drive.
3. Set the format to **Markdown + structure**. The other formats cannot rebuild your folders.
4. Choose **Save a copy**.

On the new Mac:

1. Install IndexOne and go through the setup.
2. Open Settings › Import data and choose **IndexOne backup**.
3. Choose **Choose and scan** and pick the folder with the copy.
4. Check the summary, then start the restore.

> [!WARNING]
> The copy leaves out audio and screen recordings, tasks, the trash and protected folders. Before you make it, export the recordings you want to keep and remove protection from the folders you want to take. Check the new Mac before you erase the old one.

See [Backups](/docs/backups/) for more about copies and formats.

## Run the setup again

To go through the first-launch setup again, open Settings › Updates › **More** and choose **Run setup again**.
