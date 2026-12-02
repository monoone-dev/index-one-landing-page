---
title: 导入与导出
description: 从 Notion、Obsidian、Apple Notes 或 Markdown 导入笔记，导入转录和视频，把文件夹移到网页版，并导出为 Markdown 或 PDF。
keywords: 导入, 转录, 视频, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, 备份, 恢复, 网页版 indexone, indexone.tar, 导出, pdf, 迁移
---

Settings › Imports 可以从其他应用导入笔记，也可以在你的 Mac 与网页版 IndexOne 之间移动文件夹。会议还可以导出为 Markdown 或 PDF。

![Settings › Imports，显示 IndexOne on the web 部分和 Import from another app 部分，已选中 Notion](shot:settings-imports "Settings › Imports")

## 从其他应用导入

从其他应用导入的所有操作都在你的 Mac 上运行，不会上传任何内容。在左侧选择来源：

| 来源 | 操作 |
| --- | --- |
| Notion | 在 Notion 中，使用 Settings › Workspace › General › Export all workspace content，格式选 **Markdown & CSV**，并打开 **Create folders for subpages**。然后选择 **Choose export .zip…**（Notion 通过邮件发给你的压缩包），或 **Choose unpacked folder…**。 |
| Obsidian | 选择保险库文件夹。`[[wikilinks]]` 和 front matter 本来就是 IndexOne 使用的格式，所以不会改写任何内容。`.obsidian` 设置和 `.trash` 会被跳过。 |
| Apple Notes | 选择 **Read my Notes**。备忘录没有导出功能，所以 IndexOne 直接向该应用读取；macOS 第一次会请求你的许可。 |
| Markdown files | 选择任意包含 `.md` 文件的文件夹。其中的每个 `.md` 文件（包括子文件夹）都会变成一篇笔记。笔记所链接的 PNG 和 WebP 图片也会一并导入。 |
| Meeting transcript | 见下文。 |
| IndexOne backup | 恢复在 Settings › Backups 中创建的备份。见下文。 |

### 导入之前先检查

每次导入都会在写入任何内容之前先做规划。**What this will do** 会显示将新建多少篇笔记、有多少篇 **already here — will update**，以及带入的附件。在 **Import into** 下选择笔记的去向，打开 **Mirror the source tree** 可保持原有的文件夹层级。然后点击 **Import**（备份则是 **Restore**）。

重复运行导入不会产生重复内容：已导入的笔记会被更新。如果你中途停止导入，已导入的部分会保留，再次运行会接着导入其余部分。IndexOne 不会写入锁定的文件夹，请先解锁。

导入的笔记就是普通笔记：可以归入文件夹、可搜索、可链接，也属于 Ivy 能读取的内容。

### 导入会议转录

如果你有转录但没有录音，IndexOne 可以把它变成一场会议。它能读取从 Teams、Zoom 或 Google Meet 导出的转录、字幕文件（`.vtt` 或 `.srt`）以及纯文本。

1. 在 Settings › Imports 中，选择转录导入并选取文件。
2. 输入会议日期。如果缺少日期，IndexOne 会在输入框下方显示错误。
3. 选择一个文件夹，或让会议保持未归档。

IndexOne 会打开新会议，带有时间戳和发言人，然后写出笔记。

### 恢复 IndexOne 备份

选择 `index-one.backup` 文件夹（会使用其中最新的备份），或选择其中某个带日期的文件夹。

- 开启了 **Restorable in IndexOne** 的备份，会原样重建你的空间、项目、文件夹、笔记和会议。同名的已有文件夹会被复用，因此不会产生重复。
- 其他备份会把笔记恢复到一个新的 **Restored from backup** 文件夹中，会议笔记和转录放在 **Meetings** 文件夹里，图片会重新附上，因此你已有的内容不会被覆盖。

把 On this Mac 迁移到新 Mac 也是这样操作；参见[安装与更新](/docs/install-and-updates/#moving-to-a-new-mac)和[备份](/docs/backups/)。

## 导入视频

在 Mac 和网页版上，MP4 或 MOV 视频都可以变成一篇笔记，包含转录、摘要以及在视频各处截取的截图。选择一张截图，播放器就会跳到那个时刻。

- **在 Mac 上**，把视频拖到会议列表中。在 On this Mac 中，IndexOne 会在你的 Mac 上处理视频。你可以为每段视频分别决定是否允许 Claude Code 或 Codex 查看其中的画面。IndexOne 会分两轮读取视频帧，忽略画面中内嵌的字幕，并在笔记中放置最多 45 张截图。
- **在网页版上**，使用导入按钮、拖入文件，或导入到已打开的笔记中。视频会上传到你的空间，并在 IndexOne 的服务器上处理。处理面板会在每个界面上显示导入进度，直到完成。

开启 [Study notes](/docs/plugins/) 插件后，视频还可以变成一篇学习笔记，包含章节、复习题和图示。

## 网页版 IndexOne

**IndexOne on the web** 部分用于在你的 Mac 与 app.index-one.io 之间移动文件夹。

### 复制到网页版 IndexOne

1. 选择 **Export for the web…**，选取要复制的文件夹。
2. 选择 **Save file…**。IndexOne 会把它们保存为一个 `.indexone.tar` 文件。所有内容也仍保留在你的 Mac 上。
3. 在 app.index-one.io 上，打开 Settings › Imports，选择 **Import from IndexOne desktop** 并选取该文件。

文件包含你的笔记及其历史，以及你的会议及其转录和 AI 笔记。音频和屏幕录制会留在你的 Mac 上，任务、项目和 Ivy 的记忆不包含在内。

### 从网页版 IndexOne 导入

1. 从 app.index-one.io 下载一份导出文件。
2. 在 Settings › Imports 中，在 **Import from IndexOne on the web** 下选择 **Choose file…** 并打开它。
3. IndexOne 会检查整个文件，显示每个空间包含的内容以及其中有多少是你已有的。为每个空间选择一个新文件夹或已有文件夹。
4. 每个空间都会变成你 Mac 上的一个文件夹。已导入过的项目会被跳过。

导入内容包括笔记、带转录和 AI 笔记的会议，以及上传的文档。如果网页版仍保留音频，音频也会一并导入。IndexOne 会在写入任何内容之前拒绝已损坏或被改动的文件，锁定的文件夹无法接收导入。

## 导出会议或笔记

会议可以单独导出，不必经过其他工具。在会议的 **More** 菜单中：

- **Copy Markdown** 把笔记复制到剪贴板。
- **Save Markdown…** 把它保存为 `.md` 文件。
- **Save as PDF** 把它保存为 PDF。

要一次导出全部笔记，请创建备份：它会把笔记、会议笔记和转录以纯 `.md` 文件的形式写入你选择的文件夹。参见[备份](/docs/backups/)。
