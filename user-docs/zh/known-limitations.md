---
title: 已知限制
description: IndexOne 做不到什么、需要什么条件才能工作，包括 Mac 和 macOS 要求、录音时长、内存、账户和隐私控制。
keywords: 已知限制, 系统要求, apple silicon, intel, macos, 录音限制, 内存, 离线, 姓名遮蔽, 限制
---

本页直白地列出你在使用 IndexOne 时可能遇到的限制。每一条都符合已发布的应用。

## Mac 和 macOS

- IndexOne 运行在搭载 Apple Silicon（M1 或更新）并安装 macOS 13.4 或更高版本的 Mac 上。自 3.19 起不再支持 Intel Mac。参见[安装与更新](/docs/install-and-updates/)。
- 录制屏幕需要 macOS 14 或更高版本以及 Screen recording 插件。在较旧的系统上，该选项是隐藏的。参见[屏幕录制](/docs/screen-recording/)。

## 录音

- 在这台 Mac 上处理的录音会在 4 小时时停止。达到上限之前，IndexOne 会提醒你。
- 在 IndexOne 服务器上处理的录音（使用 Ivy on the web）会在 2 小时时停止。
- 当你的 IndexOne 账户存储空间已满时，向账户上传和录音的操作会暂停，直到你腾出空间。参见[存储空间](/docs/storage/)。
- 如果组织关闭了在 IndexOne 服务器上的处理，保存在该组织中的录音在所有者或管理员重新开启之前，不会从服务器获得转录或笔记。

## 本机上的 Ivy

- 每个 Ivy 模型都需要最低限度的内存。如果你的 Mac 内存少于模型所需，Settings › AI Models 会显示“This Mac doesn't have enough memory for Ivy”。IndexOne 会选择适合你 Mac 内存的模型。参见 [AI 模型](/docs/ai-models/)。
- 模型需要先下载一次才能运行。在此之前，无法使用 Ivy on this Mac。

## 账户与互联网

- Personal 和组织空间需要你登录，并且第一次加载时需要联网。之后，它们在这台 Mac 上的副本可以离线打开，恢复联网后会发送你的编辑。
- Ivy on the web 需要联网。
- 浏览和安装插件与 Ivy 技能需要你的 IndexOne 账户。已安装的插件离线时仍可使用。

## 隐私控制

- 姓名遮蔽在你下载其模型之前是关闭的，而且只覆盖波兰语和英语的姓名。它无法在录音期间运行；参见[脱敏与云端处理](/docs/redaction/)。
- 图像中可见的人脸、手写内容以及其他任何内容都无法被遮蔽。只有当你打开 **Send note images to the AI model**，或允许 Claude Code 或 Codex 查看你导入的视频中的画面时，图像才会离开这台 Mac。在 Personal 和组织空间中，Study notes 以及询问图片相关问题时，会把所选图片或视频帧发送给云端 AI 提供商。
- 一旦允许云端处理，Settings 中没有开关可以撤回。要停止，请为每个工作区选择 Ivy on this Mac。
- App lock 不会阻止录音或已连接的应用。通过本地 MCP 服务器连接的 AI 应用，在应用锁定时仍然可以读取你允许的工作区。参见[应用锁与 Touch ID](/docs/app-lock/)。
- 锁定和保护仅适用于 On this Mac，不适用于 Personal 或组织空间。

## 备份与迁移到新 Mac

- 备份不包含锁定的文件夹，即使它们在本次会话中已解锁。废纸篓、任务以及与你共享的项目同样不包含在内。其余所有内容都未加密地保存在你选择的文件夹中。参见[备份](/docs/backups/)。
- 加密你资料库的密钥保存在旧 Mac 的钥匙串中。要迁移到新 Mac，请在开启 **Restorable in IndexOne** 的情况下创建备份，然后在新 Mac 上通过 Settings › Imports 恢复。
