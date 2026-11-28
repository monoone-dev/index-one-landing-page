---
title: 每个工作区的 AI
description: 在 Settings › AI Models 中为每个工作区选择一种 AI：本机上的 Ivy、网页版 Ivy、Claude Code、Codex 或你自己的本地 AI 服务器。
keywords: ai 模型, 此工作区的 ai, 本机 ivy, 网页版 ivy, claude code, codex, 本地 ai 服务器, whisper, 转录, 下载 ivy, 组织 ai 处理
---

IndexOne 中的每个工作区都有一个 AI 设置。这一个选择决定了该工作区里的一切由谁来生成转录、笔记和 Ivy 的回答。你可以在 Settings › AI Models 中设置。

## 每个工作区一个选择

Settings › AI Models 的第一项是 **AI in this workspace**。它的副标题会写明所适用的工作区，例如“Applies only to On this Mac.”。在空间切换器中切换工作区，就可以设置其他工作区：On this Mac、Personal 以及你的每个组织，都各自保存自己的选择。

这个选择用于转录、笔记、Ask Ivy、人物与主题、事实、翻译以及会议中的助手。

![AI Models 设置页：On this Mac 选中了 Ivy on this Mac，下方是 Ivy on this Mac 下载行和已折叠的 Local AI server 部分](shot:settings-models "On this Mac 的 Settings › AI Models")

## 可选项与文字的去向

每个选项都带有一个标记，说明工作在哪里完成。

| 选项 | 适用范围 | 会发生什么 |
| --- | --- | --- |
| Ivy on this Mac | 每个工作区 | 在这台 Mac 上完成。在 On this Mac 中，没有任何内容会发送给外部 AI。在 Personal 或组织中，录音、转录和笔记随后会保存到该工作区，同样不使用外部 AI。 |
| Ivy on the web | Personal 和组织 | 录音会发送到 IndexOne 服务器，由服务器生成转录、笔记和回答。 |
| Claude Code | 每个工作区 | 在这台 Mac 上转录。笔记和回答会发送给 Claude Code，发送前先做脱敏。 |
| Codex | 每个工作区 | 在这台 Mac 上转录。笔记和回答会发送给 Codex，发送前先做脱敏。 |
| Local AI server | 每个工作区，设置好之后可用 | 在这台 Mac 上转录。由你自己运行的模型来撰写笔记和回答。参见[本地 AI 服务器](/docs/local-ai-server/)。 |

默认选项是 Ivy on this Mac。在 Personal 或组织中，如果 Mac 的内存不足以运行 Ivy，则会改用 Ivy on the web。

Claude Code 和 Codex 只需在 Settings › Connectors 的 **AI connections** 下设置一次，之后就可以在任何工作区中选用。尚未就绪的选项会显示 **Needs setup**。在第一个请求离开这台 Mac 之前，IndexOne 会请你给出一次性许可，而且每个请求都会先做脱敏；参见[脱敏](/docs/redaction/)和[哪些内容会离开你的 Mac](/docs/data-flow/)。

- **Claude Code** 使用安装在你 Mac 上的 Claude 命令行工具。你可以在 Connectors 中让 IndexOne 指向另一个 Claude 程序；使用新程序之前，IndexOne 会请你确认。
- **Codex** 使用你已安装的 Codex 命令行工具。如果它的卡片提示需要设置，请在“终端”中运行 `codex login`。每个请求都是一次性的，Codex 的工具、工作区读取、网页搜索和连接器都已关闭。

> [!NOTE]
> Ollama、Anthropic API、AI gateway 和 Parakeet 转录已在 [3.15](/changelog/#v3.15.0) 中作为独立提供方移除。Ollama 及类似服务器在 [3.17.1](/changelog/#v3.17.1) 中通过 Local AI server 部分回归。如果某个工作区原来使用已移除的提供方，现在它会改用 Ivy on this Mac，IndexOne 会提示你一次。

## 下载 Ivy

Ivy on this Mac 需要把它的模型放在你的 Mac 上。应用本身不附带任何模型。在工作区选项下方，**Ivy on this Mac** 一行会显示它的状态：

- **Not downloaded**，并显示大小和 **Download** 按钮。
- 下载过程中显示进度条。
- 就位后显示 **Ready** 和占用的磁盘大小。
- 在无法运行 Ivy 的 Mac 上，显示“This Mac doesn't have enough memory for Ivy.”。

Ivy 就绪后，这一行还会列出它用于笔记和回答的模型，以及量化方式和上下文窗口。下载完成后，Ivy on this Mac 在断网时也能工作。

## 使用 Whisper 转录

当工作区在这台 Mac 上生成转录时（除 Ivy on the web 之外的所有选项），语音由 Whisper 在你的 Mac 上转录。转录语言和模型在 Settings › Transcription 中选择。模型只下载一次，之后每次录音都会重复使用。你也可以在 **Custom model file** 下让 IndexOne 指向你自己的 Whisper 模型文件。

使用 Ivy on the web 时，转录改由 IndexOne 服务器生成。

## 组织中的 AI 处理

组织有一个适用于其所有空间（包括新建空间）的 **AI processing** 设置。所有者和管理员可在 Settings › Organization › General 中更改。

当组织关闭在 IndexOne 服务器上的处理时：

- Ivy on the web 会显示“Turned off by your organization”，无法选择。
- 原来使用 Ivy on the web 的工作区会改用 Ivy on this Mac，IndexOne 会提示你一次。
- 保存到由服务器处理的空间中的录音，在所有者或管理员重新开启处理之前，不会生成转录或笔记。

组织的其余设置参见[组织](/docs/organizations/)。
