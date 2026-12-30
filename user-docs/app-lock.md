---
title: Lock the app and folders
description: Lock IndexOne with Touch ID or your Mac password, choose when it locks, and encrypt single folders, notes or meetings until you unlock them.
keywords: app lock, touch id, mac password, protection, protect folder, locked space, screen sharing, inactivity, lock all, lost key, encryption
---

Lock the whole app when you step away, or protect one folder so its contents stay encrypted until you open it. Both use Touch ID or your Mac password.

![The Protection page with the app lock, inactivity time and a list of folders](shot:settings-privacy "Settings › Lock and protection")

## Lock the app

1. Open Settings › Lock and protection.
2. Under **After inactivity**, choose 1 minute, 5 minutes, 15 minutes or 1 hour. **Never** keeps the lock off.
3. Confirm with Touch ID or your Mac password.
4. Tick **When you switch to another app** to lock as soon as you leave IndexOne.
5. Tick **While the screen is shared** to lock when a call starts sharing your screen.

**Lock now** locks the app at once. With the lock on, IndexOne also starts locked. Choose **Unlock** to get back in.

Screen sharing is detected from the windows of apps such as Zoom, Teams, Meet, Webex and Slack. It can miss a share, so lock the app yourself before showing something sensitive.

### While the app is locked

- A recording in progress continues.
- Recordings waiting to go to your account are sent after you unlock.
- Apps connected through My agents cannot read your notes.
- Reminder notifications hide their content.
- Protected folders you had opened are locked again.

## Protect a folder, note or meeting

Protection works in **On this Mac**. In Personal and organizations, [access rules](/docs/organizations/) decide who sees what.

1. Open the menu of a folder or Space in the sidebar, or the menu of a note or meeting.
2. Choose **Protect…**.
3. Turn on **Require Touch ID or your Mac password**.
4. Under **Lock again after inactivity**, choose how long it may stay open.

You can also choose **Turn on protection** beside a folder in Settings › Lock and protection. Protecting a folder covers its subfolders. To protect a meeting's note, protect the meeting.

A protected item is encrypted with its own key. Its previews, quotes and search results are hidden while it is locked.

![A protected Space in the sidebar and its locked screen with an unlock button](shot:spaces-locked "A locked Space shows no content until you unlock it")

## Open and lock it again

Open the item and choose **Unlock on this Mac**. It locks again after the time you chose, when you close the window or quit, when the app locks, or when screen sharing is detected.

To lock everything yourself, choose **Lock all** in the sidebar. It appears while something is open.

To stop protecting an item, open **Protection…** in its menu and choose **Remove protection**. You need to do this before you move or delete a protected item.

## What the lock does not cover

- Files you exported or shared before you locked the folder. Stop shares separately.
- Backups: protected folders are always left out, even while open. See [Backups](/docs/backups/).
- Content stored in your account. See [What leaves your Mac](/docs/data-flow/).

## If a folder will not open

The key is in the Keychain of the Mac where you protected the folder. Try unlocking it in Settings › Recording protection first. If that fails, choose **I don't have the key**, then **Lost the key? Reset this folder…**.

> [!WARNING]
> **Delete contents and reset** permanently deletes the notes, transcripts, recordings and images in that folder. It is available only when the key cannot be found.
