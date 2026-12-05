---
title: 哪些内容会离开你的 Mac
description: IndexOne 在你的 Mac 上保存什么、默认发送哪三条小消息，以及只有在你选择后才会发出的内容，并说明如何逐项关闭。
keywords: 隐私, 数据流, 网络, 更新检查, 使用统计, 遥测, 登录, 云端, 离线, 离开这台 mac
---

IndexOne 以在你的 Mac 上运行为先。本页列出 IndexOne 中的每一种网络流量：哪些内容绝不会离开、默认发送的三条小消息，以及只有在你选择之后才会发出的所有内容。


关于云端方案和额度，请参见 [套餐与计费](/docs/plans-and-billing/)。标准云端内容存放和处理在运营方可读取的服务器上，不是端到端加密。Mac 本地的锁不会改变这一边界。模式遮盖不等于完全匿名化。

## 留在这台 Mac 上

只要你在 **On this Mac** 中工作，并使用 **Ivy on this Mac** 作为 AI，你的内容就不会离开这台 Mac：

- 录音的音频，以及你录制屏幕时的屏幕视频。
- 转写文本。Whisper 在这台 Mac 上转写。
- 笔记、会议、任务、提醒，以及 IndexOne 从中找出的人物和主题。
- 在这台 Mac 上运行的 Ivy 给出的回答，以及 Ask 背后的搜索索引。
- 加密你的资料库和已锁定文件夹的密钥。

让这台 Mac 上的 AI 应用读取 IndexOne 的本地 MCP 服务器，同样运行在这台 Mac 上。参见 [MCP](/docs/mcp/)。

## 默认会发出的内容

有三条小消息无需你操作就会发送。它们都不包含会议、笔记、转写文本或录音，你可以关闭更新检查和使用统计。版本检查会随更新检查一起停止，除非这台 Mac 上曾经登录过账户。

| 内容 | 发往哪里 | 发送什么 | 如何关闭 |
| --- | --- | --- | --- |
| 更新检查 | GitHub（IndexOne 的发布地） | 询问 IndexOne 最新版本的请求。不含会议、笔记或账户信息 | Settings › Privacy & Security › Update check › **Check for updates on launch** |
| 版本检查 | IndexOne 的服务器 | 启动时发送一次，之后每小时一次：询问你的版本是否仍受支持，并附上应用版本。不含会议、笔记或账户信息 | 只要 **Check for updates on launch** 开启就会运行。如果这台 Mac 上曾经登录过账户，即使关闭该开关，它也会继续运行 |
| 使用统计 | IndexOne 的服务器 | 每天一次：随机的安装 ID、应用版本、macOS 版本、处理器类型、系统语言，以及你是否已登录 | Settings › Privacy & Security › Usage statistics › **Send anonymous usage statistics** |

更新检查在启动时运行一次。版本检查在启动时运行，之后每小时一次，它只向 IndexOne 的服务器询问你正在运行的版本是否仍受支持。关闭更新检查后，Settings › About 中的 **Check for updates** 仍然可用，因为那是你自己点击发起的。当你同意更新时，IndexOne 会从 GitHub 的公开发布页下载更新，并在安装前校验它的签名。参见 [安装与更新](/docs/install-and-updates/)。

使用统计在启动后不久首次发送，之后最多每天一次。开关关闭时，不会发送任何内容。

> [!NOTE]
> 如果你已登录 IndexOne 账户，每日的使用统计消息会像发往账户的其他请求一样，带上你账户的登录信息。如果不想发送，请关闭该开关。

## 只有在你选择后才会发出的内容

下面的一切，都只会在你开启功能、登录或点击按钮之后发生。

| 你的选择 | 离开你 Mac 的内容 | 发往哪里 |
| --- | --- | --- |
| 登录 | 你的登录信息，或通过 Apple、Google、GitHub 登录 | IndexOne 的服务器 |
| 保存到 Personal 或组织空间 | 会议或笔记，连同录音、转写文本、笔记和文件 | 你的 IndexOne 账户 |
| Ivy on the web | 录音和问题，用于生成转写文本、笔记和回答；使用 Study notes 以及询问图片相关问题时，还包括所选图片或视频帧 | IndexOne 的服务器，及其 AI 模型提供商 |
| Claude Code 或 Codex | 转写文本、笔记和问题，已先去除个人信息 | Anthropic（Claude Code）或 OpenAI（Codex），通过你 Mac 上的程序发送 |
| 另一台机器上的 Local AI server | 会议文本，已先去除个人信息 | 仅发往你输入并确认的地址 |
| 笔记图片 | 每个问题最多四张图片，或每条笔记最多 36 帧屏幕录制画面 | Claude Code |
| 导入视频中的画面 | 视频的帧，用于在笔记中放置最多 45 张截图，仅在你为该视频允许时发送 | Claude Code 或 Codex |
| 连接器 | 你的搜索查询，已先去除个人信息 | Brave、Jira、Slack、Notion 或 ClickUp |
| 插件和 Ivy 技能 | 你浏览、安装或开启它们的请求 | 你的 IndexOne 账户 |
| 反馈 | 你的报告，以及你保留在其中的截图、图片和技术信息 | IndexOne 的服务器 |
| 错误报告 | 征得你同意后才会发送。报告包含错误类型、错误在代码中的位置、应用和系统的版本、界面模板及随机生成的报告编号。报告不含会议内容、笔记、错误消息、账户信息或电子邮件地址。你可以在 Settings › Privacy & Security 中关闭错误报告 | IndexOne 的服务器 |
| 模型下载 | 一个下载请求。不含会议内容 | Hugging Face |

### Personal 和组织空间

侧边栏顶部的空间切换器包含 **On this Mac**、**Personal** 和你所在的各个组织。On this Mac 只存在于你的 Mac 上。Personal 和组织空间存放在你的 IndexOne 账户中，所以它们的内容保存在 IndexOne 的服务器上。参见 [组织](/docs/organizations/)。

Personal 和你加入的每个组织，也会在这台 Mac 上保留一份加密副本，因此无需网络连接也能打开。离线时所做的修改，会在你重新联网后发送。要把录音从组织中取出，请在会议菜单中选择 **Move to On this Mac**；之后它只保留在这台 Mac 上。

### 云空间运行在哪里

我们的 IndexOne 服务器和数据库托管在欧盟（AWS，瑞典）。在默认的云端 Ivy 模式下，完成任务所需的文本会发送给 Anthropic，Anthropic 可能在欧洲经济区之外处理这些文本。使用 Study notes 以及询问图片相关问题时，所选图片或视频帧也会发送给 Anthropic。详情请参见 [隐私政策](https://app.index-one.io/legal/en/privacy-policy.html)。

### 云端 AI

每个 Workspace 在 Settings › AI Models › AI in this workspace 中有一项 AI 设置。**Ivy on this Mac** 和这台 Mac 上的 Local AI server，会让一切都留在本机。以下选择会把内容发出这台 Mac：

- **Ivy on the web**（Personal 和组织）：录音发送到 IndexOne 的服务器，由它生成转写文本、笔记和回答。使用 Study notes 以及询问图片相关问题时，所选图片或视频帧也会发送给 AI 模型提供商。
- **Claude Code** 和 **Codex**：录音在这台 Mac 上转写。转写文本、笔记和问题，通过你 Mac 上的 `claude` 或 `codex` 程序发送给 Anthropic 或 OpenAI。邮箱、银行卡号和银行账号、电话号码会先被去除；如果开启了姓名遮盖，姓名也会被去除。

在你于 Settings › Privacy & Security › Cloud processing 中允许一次云端处理之前，Claude Code 和 Codex 一直处于关闭状态。向 Ivy on the web 提问也需要同一项许可。哪些内容会被去除，以及如何查看发送了什么，请参见 [遮盖与云端处理](/docs/redaction/)。

### Local AI server

位于这台 Mac 上 `localhost` 的 Local AI server，会让一切都留在本机。位于其他地址的服务器，只有在你确认该确切地址之后才会使用，它会得到与云服务商相同的遮盖处理，而且 IndexOne 只会联系你输入的那个地址。参见 [Local AI server](/docs/local-ai-server/)。

### 连接器

Settings › Connectors 中的网页搜索、Jira、Slack、Notion 和 ClickUp 默认关闭。每一项在发送任何内容之前，都会请你一次性同意；它们只发送你的搜索查询（先经过遮盖），绝不发送你的笔记或转写文本。它们的密钥和令牌保存在你 Mac 的钥匙串中。

### 插件和 Ivy 技能

浏览、安装和开启插件与 Ivy 技能，需要你的 IndexOne 账户。安装之后，即使 Mac 离线，插件也能继续工作。参见 [插件](/docs/plugins/) 和 [Ivy 技能](/docs/ivy-skills/)。

### 反馈

**Send feedback** 会把你的标题和正文发给 IndexOne 团队。你的笔记、录音和转写文本绝不会被附上。窗口截图、你添加的图片和技术信息（应用和系统版本、你所在的界面、语言以及错误代码），只有在你留在报告中时才会发送。截图会显示窗口中的一切内容，所以发送前请先检查。参见 [反馈](/docs/feedback/)。

### 模型下载

Whisper、Ivy、说话人识别、语义搜索和姓名遮盖模型，会在你设置它们时，或在某项功能第一次需要时，从 Hugging Face 下载。下载不会发送任何会议内容。

## 查看发送了什么

Analytics 中有一个 **What leaves this Mac** 面板。它会显示最近 7 天、30 天或 90 天内的云端调用、发送的 token 数量、发送前被去除的内容，以及每次近期调用的目的地和模型。参见 [图谱与分析](/docs/graph-and-analytics/)。
