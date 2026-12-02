---
title: 设置导览
description: 按侧边栏显示的顺序介绍 IndexOne 设置的每个部分，说明各部分包含什么，以及到哪里了解更多。
keywords: 设置, 偏好设置, 方案与用量, 计费与席位, 删除账户, 外观, 窗口透明度, surface, 音频, 转录, 存储, 笔记, ai 模型, ivy, 连接器, 账户, 隐私, 导入, 备份, 健康检查, 开发者, 反馈, 关于
---

Settings 会在应用上方打开，各个部分排在左侧的侧边栏中。侧边栏顶部的 **Search** 框可以按名称查找任何设置。本页按侧边栏显示的顺序逐一介绍各个部分。

## General 和 Appearance

- **General**：**Run setup again** 会重新打开首次运行的设置。你现有的设置会保留并预先填好。
- **Appearance**：**App language**（默认为 System；更改后窗口会重新加载）、**Light & dark**（Light、Dark 或 System）、**Window transparency**、**Accent color**（默认为 Blue，也可选 Warm orange、Teal、Green、Orange 或 Pink），以及笔记编辑器 **Formatting toolbar** 的位置（**Top bar** 或 **Dock**）。

IndexOne 在 Mac 和网页上只有一种外观，叫做 Surface；较早的 Studio、Paper 和 Minimalist 外观已在 [3.16](/changelog/#v3.16.0) 中移除。Mac 窗口在侧边栏处是半透明的。Window transparency 设置有多少桌面内容透过毛玻璃显示：0% 为最模糊。当 macOS 中开启了“减弱透明度”时，窗口会变为不透明。

## Capture

- **Audio & Capture**：麦克风、**Capture system audio**、**Smart speech detection**、**Keep high-fidelity masters**、**Split "Others" into individual speakers**、**Recognise speakers across meetings**、**Remove speaker echo from recordings** 以及 **Voice trigger**。参见[录音](/docs/recording/)。
- **Transcription**：转录语言（Auto-detect 或固定语言）、在这台 Mac 上运行且只需下载一次的 Whisper 模型，以及可选的 **Custom model file**。
- **Storage**：你的录音在这台 Mac 上占用多少磁盘空间、存储上限、自动删除旧录音、**Free up space now** 以及待恢复的录音。参见[存储空间](/docs/storage/)。

## Notes & AI

- **Notes**：会议笔记如何撰写和归档：**Summary style** 和你自己的模板、**Your typed notes** 的使用方式、笔记语言、**Workspace glossary**、**Flag potentially unsupported claims** 以及 **Automatic filing**。参见[笔记](/docs/notes/)。
- **AI Models**：每个工作区中由谁来生成转录、笔记和回答、Ivy on this Mac 的下载以及 Local AI server。参见[每个工作区的 AI](/docs/ai-models/)和[本地 AI 服务器](/docs/local-ai-server/)。
- **Ivy**：你的助手做什么、记住什么：会议中的语音助手和主动提示、笔记助手、跨会议记忆、搜索索引、每周 vault 审计，以及设备端 Ivy 保持加载的时长。参见 [Ivy](/docs/ivy/)。
- **Connectors**：Ivy 可以使用的工具（网页搜索、Jira、Slack、Notion 和 ClickUp，在你允许之前都是关闭的）、Claude Code 和 Codex 的 **AI connections**，以及 **Local server for Claude**。参见 [Ivy 能做什么](/docs/ivy-tools/)和[本地 MCP 服务器](/docs/mcp/)。

## Plugins

只有当你当前所在位置中有带设置的插件开启时，才会出现这个组，例如 **Screen recording**、**Languages** 或 **Study notes**。每个插件的设置在这里是一个部分；安装和移除插件在 Plugins 屏幕上进行。参见[插件](/docs/plugins/)。

## Organization

- **Plan and usage** 和 **Billing and seats**：你的方案、各项额度的已用量，以及组织的席位。方案在网页版应用中购买和更改。参见[套餐与计费](/docs/plans-and-billing/)。
- **Account**：未登录时，这里就是登录表单本身。登录后，它显示你所登录的账户和 **Sign out**。它还会列出已停用的共享功能留下的 **Old shared links**，方便你停止它们。要删除账户，请在网页版登录 IndexOne，并在 Settings › Account 中选择 **Delete account**。
- **Organization**：当在空间切换器中选中某个组织时出现。它包含 General（名称、AI processing、访问权限）、Members、Spaces & access 和 Storage 等标签页，以及该组织中安装的每个插件各自的标签页。参见[组织](/docs/organizations/)。

## Privacy & Data

- **Cloud storage**：登录期间出现。你在每个空间和组织中录制或上传到 IndexOne 账户的所有内容。参见[存储空间](/docs/storage/)。
- **Privacy & Security**：**App lock**、文字发出之前移除的内容（包括姓名遮蔽）、云端处理同意、笔记中的图片、锁定的文件夹、更新检查以及 **Send anonymous usage statistics**。参见[应用锁](/docs/app-lock/)、[脱敏](/docs/redaction/)和[哪些内容会离开你的 Mac](/docs/data-flow/)。
- **Imports**：从 Notion、Obsidian、Markdown 文件和 Apple Notes 导入笔记，恢复 IndexOne 备份，并在 IndexOne 与网页版之间移动文件夹。参见[导入与导出](/docs/imports-and-export/)。
- **Backups**：把所有内容保存为纯 Markdown，可在 IndexOne 中恢复。参见[备份与健康检查](/docs/backups/)。
- **Health Check**：IndexOne 所需的一切是否都在正常工作。参见[备份与健康检查](/docs/backups/#health-check)。
- **Developer**：开发者模式和应用日志。参见[开发者模式与诊断](/docs/diagnostics/)。

## Help

- **Feedback**：你报告的错误和提交的想法，以及它们的状态和团队的回复。参见[发送反馈](/docs/feedback/)。
- **About**：你运行的版本、**Check for updates** 和安装更新，以及 IndexOne 使用的开源模型。参见[安装与更新](/docs/install-and-updates/)。
