---
title: Screen recording 插件
description: 在会议的同时录制屏幕，选择屏幕、窗口或应用，与转写文本同步回放，并把关键画面放进笔记。
keywords: 屏幕录制, 插件, 声音和屏幕, 来源选择器, 隐藏 indexone, 录制标签页, 播放器, 保存视频, 笔记中的屏幕, 画面帧, 分辨率, 帧率, macos 14
---

免费的 Screen recording 插件会在录制声音的同时录制你的屏幕。视频与转写文本同步回放，还可以把几个关键画面放进笔记。在你安装这个插件之前，屏幕录制的控件是隐藏的。在 Mac 上录制屏幕是免费的；把屏幕录制保存到云端需要 Personal 或 Team。

## 安装

1. 登录你的 IndexOne 账户。插件需要账户；安装之后，即使 Mac 离线，它们也能继续工作。
2. 打开左侧栏中的 **Plugins**，选择 **Screen recording**。
3. 选择 **Install**，并选择它要在哪里生效：On this Mac、Personal 或某个组织。插件只在你安装它的位置生效，每个位置都有自己的设置。只有组织的管理员才能为该组织安装它。

插件的总体运作方式，请见 [插件](/docs/plugins/)。

> [!NOTE]
> 在 Mac 上录制屏幕需要 macOS 14 或更高版本。在 macOS 13 上，该选项会显示“Voice + screen needs macOS 14 or later.”首次使用时，macOS 会请你在 Screen & System Audio Recording 下允许 IndexOne；来源选择器中有一个按钮，可以直接打开 System Settings 中的对应位置。

## 仅声音，或声音 + 屏幕

在 Record 界面和录音栏上，选择要录制的内容：

- **Voice**：照常录制你的麦克风和系统音频。
- **Voice + screen**：同上，另外加上屏幕。

新录音的默认值在插件的设置中设定。

## 选择来源

选择 Voice + screen 后，会打开来源选择器。它的标签页会列出你的屏幕（**Entire screen**）、来自所有桌面的单个窗口（**Window**）和应用（**App**），带有实时缩略图和搜索框。它会记住你上次使用的来源。

已最小化、已隐藏或在其他桌面上的窗口，会有相应标注。如果 macOS 无法捕获它，IndexOne 就只录制你的声音，并告诉你。

录制期间你可以：

- **Hide screen**：暂时停止录制画面。你的声音继续录制。
- **Change source**：切换到另一个屏幕、窗口或应用。你的声音会不间断地继续录制。

### 在录制中隐藏 IndexOne

录制整个屏幕时，**Hide IndexOne from recordings**（位于选择器的 Entire screen 标签页和插件的设置中）决定 IndexOne 主窗口是否出现在视频中。它默认开启。如果你想录制 IndexOne 本身，请把它关闭。录音栏和 IndexOne 的其他浮层永远不会被录进去。这个开关立即生效，录制期间也一样。

## 回放

带有屏幕录制的会议有一个 **Recording** 标签页。播放器会让屏幕视频与音频同步播放，时间线上有一条 **Screen** 轨道：点击它即可跳到某个时刻。轨道上带斜线的部分，表示屏幕当时被隐藏，只录制了你的声音。

你可以把播放器停靠起来，缩小为小型迷你播放器，以画中画或全屏方式显示，或者关闭它。

要保留一份副本，请在会议的 More 菜单中选择 **Save video…**。它会把屏幕视频连同会议音频一起保存。

## 笔记中的屏幕画面

当会议带有屏幕录制时，IndexOne 会挑出屏幕上重要的时刻，并把其中的几帧作为图片添加到笔记中。

开关是插件设置中 **All your devices** 下的 **Screens in AI notes**。它默认开启，并保存在你的账户中。

> [!NOTE]
> 在你的 Mac 上，每一帧里的文字都会被读取并当作文字使用。只有当你选择 **Allow sending images** 时，图片本身才会发送给 AI，并且只有 Claude Code 会收到，每条会议笔记最多 36 帧。Codex 和 Ivy on this Mac 得到的是识别出的文字。图片中可见的人脸、手写字迹和其他任何内容，无法像文字那样被遮盖。每一次发送都会列在 Analytics 的 What leaves this Mac 下。参见 [遮盖](/docs/redaction/)。

## 设置

打开 Settings，在 Plugins 下选择 **Screen recording**。**This Mac** 设置只保留在这台设备上：

| 设置 | 选项 |
| --- | --- |
| Default mode | Voice 或 Voice + screen |
| Quality | 1080p 或 720p，各自附有每小时的大小 |
| Frame rate | 15 fps 或 30 fps，各自附有每小时的大小 |
| Hide IndexOne from recordings | 开或关 |

该页面还会显示你的可用空间大约能容纳多少小时的屏幕录制，以及 macOS 是否允许 IndexOne 录制你的屏幕。

## 存储与已锁定的文件夹

屏幕视频和音频一样保留在你的 Mac 上。在已锁定的文件夹中，它们会连同窗口标题的时间线一起加密。

屏幕视频会计入 Settings › Storage 中的存储上限。当 IndexOne 在那里释放空间时，会先删除最早录音的屏幕视频，再删除它们的音频。笔记和转写文本会保留，会议会说明视频已被删除以节省空间。参见 [存储](/docs/storage/)。
