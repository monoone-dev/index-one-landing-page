---
title: 录音与转录
description: IndexOne 如何录制你的麦克风，以及（开启系统音频采集并授予 macOS 权限后）通话对方的声音，本地模式下在 Mac 上用 Whisper 转录、服务器模式下在 IndexOne 服务器上转录，显示实时字幕，并恢复失败的录音。
keywords: 录音, 转录, whisper, 实时字幕, 系统音频, 麦克风, me others, 稍后处理, 恢复录音, 重新生成笔记, 四小时限制, 回声, 发言人
---

IndexOne 会录制你的麦克风；开启系统音频采集并授予 macOS 权限后，还会录制通话对方的声音，把两者合成一份转录，然后由 Ivy 撰写笔记。本地模式下，IndexOne 在你的 Mac 上用 Whisper 转录录音。服务器处理模式（Ivy on the web）下，转录在 IndexOne 服务器上生成。本页介绍录音时会发生什么、哪些设置会影响它，以及录音没能变成笔记时该怎么办。

![录音进行中，Ivy 在实时转录旁回答一个问题](shot:record-ivy "录音中：右侧是实时转录，Ask Ivy 在笔记上方展开")

## 两路音频，一份转录

IndexOne 分别录制两个来源：

- **Me**：你的麦克风。在 Settings › Audio & Capture › Microphone 中选择使用哪一个。“System default”跟随你的 macOS 输入设备；如果所选设备被拔掉，会回退到默认设备。
- **Others**：你 Mac 上通话的声音，来自 Zoom、Meet、Teams 或任何其他应用。在 Settings › Audio & Capture 中用 **Capture system audio** 开启或关闭。第一次使用时，macOS 会请你在 Screen & System Audio Recording 下允许 IndexOne。

每一路音频各自转录，然后按时间合并成一份 Me / Others 转录。

> [!TIP]
> 采集系统音频时请戴耳机。使用扬声器时，其他参会者的声音也会进入你的麦克风。如果你确实使用扬声器录音，Settings › Audio & Capture 中的 **Remove speaker echo from recordings** 会在每次录音结束后，在你的 Mac 上把他们的声音从你的麦克风音轨中消除。

## 开始和停止

可以从 Record 屏幕、悬浮录音栏或菜单栏中的 IndexOne 图标开始录音。录音栏可以从主窗口弹出，这样它会始终显示在你的通话之上。

开始之前，Record 屏幕上的 **Saves to** 一行会显示录音的去向（On this Mac、Personal 或组织中的一个空间）、转录和笔记在哪里生成的标记，以及你可以录多久。第一次录音时，IndexOne 会提醒你告知会议中的所有人正在录音。录音到空间的方法参见[组织](/docs/organizations/)。

停止时，你可以选择：

- **Stop and create the note now**：IndexOne 完成转录，Ivy 撰写笔记。
- **Process later**：录音会留在这台 Mac 上的处理队列中等待（Browse › Processing queue）。**Process now** 处理一条录音，**Process all** 处理全部。在你处理之前，不会写入或发送任何内容。

长时间录音在转录时，你可以继续工作。

> [!NOTE]
> 在“在这台 Mac 上”（On this Mac）空间中，单次录音最长 4 小时。在 IndexOne 服务器上处理的录音会在 2 小时后停止；保存到组织的录音默认也在 2 小时后停止。IndexOne 会在达到上限前几分钟提醒你，然后停止录音并写出笔记。当你录音到账户时，剩余时间还可能受存储空间限制。

### 免手动开始

打开 **Voice trigger**（Settings › Audio & Capture）后，说出“start recording”，IndexOne 就会开始录音。空闲时，它用你的 Whisper 模型在你的 Mac 上监听。

## 转录

本地模式下，IndexOne 在你的 Mac 上用 Whisper 转录录音。服务器处理模式（Ivy on the web）下，转录在 IndexOne 服务器上生成。在 Mac 上转录时，可在 Settings › Transcription 中设置：

- **Language**：Auto-detect，或固定一种语言。如果你主要说一种语言，固定语言会有帮助，因为自动检测在短片段上可能出错。
- **Model**：IndexOne 会为你的 Mac 推荐一个大小，并下载一次。**Show every size** 会列出其他大小。模型越大越准确，也越慢。
- **Custom model file**：改为让 IndexOne 指向你自己的 Whisper 模型文件。

Settings › Audio & Capture 中的可选附加项：

- **Smart speech detection** 会跳过静音，使转录更干净、更快。推荐开启。
- **Keep high-fidelity masters** 会为你的麦克风和系统音频各保留一份独立的完整音质文件。这大约会让一场会议占用的磁盘空间翻倍。可在会议的 More 菜单中用 **Export master (mic)…** 和 **Export master (system)…** 导出。
- **Split "Others" into individual speakers** 会把对方的人员标为 Speaker 1、2、3。这是实验性功能，需要系统音频，第一次使用时会下载约 40 MB 的模型。
- **Recognise speakers across meetings** 会在你的 Mac 上，于之后的会议中识别同一位发言人。这是实验性的、需要你主动开启的功能，会保存远程参会者的声纹。**Forget** 删除其中一个，**Forget all** 删除全部。

## 实时字幕

录音时，**Live transcript** 面板会在人们说话的同时显示字幕。它们来自一个设备端的小型字幕模型，IndexOne 会把它与你的转录模型一起下载；为了让你的 Mac 保持凉爽，IndexOne 从不实时运行大型模型。面板的状态会显示它能跟随谁的声音，例如 **Me + Others** 或 **Me only**。

字幕只是预览。保存的转录是在你停止后，由完整录音生成的。如果字幕停止、因为让 Mac 降温而暂停，或因为某个文件夹被锁定而隐藏，录音本身会继续。**Restart captions** 会重试。

面板还可以在字幕出现时翻译它们。在面板顶部的 **Translate** 菜单中选择一种语言。参见[语言与翻译](/docs/languages/)。

Ivy 可以在会议期间回答问题。参见[认识 Ivy](/docs/ivy/#ivy-while-you-record)。

## 采集出问题时

IndexOne 会在屏幕上告诉你，而不是悄悄继续：

- 如果系统音频意外停止，IndexOne 会说明，并继续录制你的麦克风，让你知道对方的声音可能缺失。
- 如果设备或存储问题导致音频中断，IndexOne 会保留已录制的内容，并据此写出笔记。
- 没有语音的录音会显示“Nothing to send — no speech was recorded”，并保留在这台 Mac 上。

### 没能变成笔记的录音

出现故障时，你的音频不会被删除。只有在笔记生成之后才会删除。

- **Transcribe again**：转录没有完成，但录音仍在磁盘上。再运行一次，即可得到转录和笔记。
- **Recover recording**：会议因错误而结束，但仍保留音频。IndexOne 会转录它并写出笔记。如果再次失败，它会显示原因，**Copy error** 可复制原因用于报告。
- **Generate note again**：转录已就绪，但笔记失败了。这会根据已保存的转录写出笔记，而不必重新转录录音。

**Settings › Storage › Recordings to recover** 列出没有对应会议的、被保留的录音。**Recover** 会把其中一条变成带转录和笔记的会议。**Export as WAV** 会把一份副本保存到你的“下载”文件夹，绝不会改动原件。只有在有内容可恢复时，才会出现这个列表。

## 相关页面

- [你的第一次录音](/docs/first-recording/)
- [Screen recording 插件](/docs/screen-recording/)
- [存储空间](/docs/storage/)：录音占用空间的限制。
- [快捷键](/docs/shortcuts/)
