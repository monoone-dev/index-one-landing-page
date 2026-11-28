---
title: 你的第一次录音
description: 从首次启动到完成会议笔记：初始设置、Record 屏幕、悬浮栏、稍后处理，以及新笔记出现的位置。
keywords: 第一次录音, 快速入门, 引导, 设置, 采集, 录音, 保存到, 悬浮栏, 稍后处理, 同意, 快捷键
---

本页带你从首次启动一路走到完成一篇笔记。只需几分钟，其中大部分时间用于一次性的语音模型下载。

## 首次启动

![首次启动的欢迎卡片，显示 Welcome to IndexOne 和 Get started 按钮](shot:onboarding "首次启动时的欢迎卡片")

首次启动会打开一个简短的设置流程。点击 **Get started**，然后：

1. **选择转录模型。** Whisper 在你的 Mac 上把语音转成文字。选择会议所用的语言（或 Auto-detect）和质量，然后点击 **Download model**。下载只进行一次。用于实时字幕的小型附加模型会一并下载。
2. **AI on this Mac。** 选择在 On this Mac 中由谁来写笔记和回答：**Ivy on this Mac**（在这台 Mac 上完成，不会发送给外部 AI）、**Claude Code** 或 **Codex**。使用 Claude Code 或 Codex 时，转录仍在你的 Mac 上进行，文字在发出前会先脱敏。之后可在 Settings › AI Models 中更改。
3. **Enable Ivy。** 两个可选的小模型能让 Ivy 记住关于你的事实，并按含义搜索你的笔记，全部在你的 Mac 上完成。你可以跳过这一步，之后在 Ivy 页面再做。
4. **You're all set。** 最后一张卡片列出下面的快捷键。点击 **Start recording** 进入 Record 屏幕。

## 录音之前

第一次开始录音时，IndexOne 会请你告知他人：会议中的所有人都必须知道正在录音。每次录音都要告诉他们。IndexOne 只会显示一次这个提醒。

要录下其他参与者，请在 Settings › Audio & Capture 中开启 **Capture system audio**，并在 macOS 中授予 **Screen & System Audio Recording** 权限。请使用耳机，以免他们的声音进入你的麦克风音轨。

## Record 屏幕

点击侧边栏底部的 **Capture** 打开它，或按 `⌘R` 开始和停止录音。

在 **Start recording** 上方，**Saves to** 一行在同一行里显示三项内容：

- **录音保存到哪里。** On this Mac、Personal，或你某个组织中的一个空间。点击即可选择。未登录时只能选 On this Mac。参见[组织与 Personal](/docs/organizations/)。
- **处理标记。** 它说明由谁生成转录和笔记，例如 **Ivy on this Mac** 或 **Ivy on the web**。将鼠标悬停在上面可查看详情。
- **剩余时间。** On this Mac 会显示录音何时自动停止，例如“stops at 4:00:00”：该空间中一次录音最长四小时。账户中的位置还会显示剩余存储空间。

如果有会议应用正在运行，Record 屏幕可能会提议替你开始录音。

![录音进行中：笔记编辑器、实时转录面板、On this Mac 和 Ivy on this Mac 标记，底部是 Ask Ivy 和 Process later](shot:hero-record "录音中：左侧是你的笔记，右侧是实时字幕")

录音时，顶部栏会显示时间、保存位置、处理标记和剩余时间。你可以在编辑器中写自己的笔记；Ivy 会参考它来整理摘要。实时字幕显示在转录面板中，分为 **Me**（你的麦克风）和 **Others**（系统音频）。底部可以让麦克风静音，也可以就目前为止的会议向 **Ask Ivy** 提问。这个屏幕上的所有内容参见[录音](/docs/recording/)。

## 悬浮栏

点击 **Pop out**，或在任何应用中按 `⌘⇧R`，即可打开小型悬浮录音栏。它显示录音保存位置、处理标记和剩余时间，停止按钮与 Record 屏幕相同。IndexOne 在菜单栏中也有一个图标。

## 停止：现在或稍后

有两种停止方式：

- **停止按钮** 会立即生成笔记：转录完成，Ivy 写出结构化的笔记。
- **Process later**（其他控件旁的小图标按钮；在悬浮栏上是 **Later**）会停止录音，并把它保存到这台 Mac 上的队列中。当你需要用 Mac 做别的事时，可以用它。

稍后处理的录音会等在 Browse › **Processing queue** 中。**Process now** 处理你选中的录音，**Process all** 处理全部；无法处理的录音会说明原因，并提供 **Retry** 或 **Remove**。

> [!NOTE]
> 当录音在 IndexOne 服务器上处理（Ivy on the web）时，没有 Process later。

## 笔记出现的位置

停止后，IndexOne 会显示 **Recording complete** 以及这场会议的位置。On this Mac 中的新录音一开始是未归档的，所以会出现在侧边栏的 **Inbox › Meetings** 下，以及 Browse › **Meetings** 中。点击 **Open saved meeting** 阅读，或点击 **Move recording** 把它归入某个文件夹。保存到 Personal 或组织的录音，会出现在你选择的空间中。参见[工作区和文件夹](/docs/workspaces/)。

在会议页面中，你可以阅读笔记和转录、就它[向 Ivy 提问](/docs/ivy/)，或把它复制并保存为 Markdown 或 PDF。参见[笔记](/docs/notes/)。

## 快捷键

| 快捷键 | 作用 |
| --- | --- |
| `⌘R` | 开始或停止录音 |
| `⌘⇧R` | 在任何应用中打开悬浮录音栏 |

更多内容参见[键盘快捷键](/docs/shortcuts/)。
