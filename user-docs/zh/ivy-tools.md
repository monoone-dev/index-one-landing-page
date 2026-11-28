---
title: Ivy 能做什么
description: 会议工具、Ivy 菜单、Ask 能访问的内容、需主动开启的连接器，以及 Ivy 的知识、记忆、定时简报和资料库审查。
keywords: ivy, 会议操作, more 菜单, 重新总结, ivy 菜单, 连接器, 网页搜索, jira, slack, notion, clickup, 日历, 记忆, 事实, 定时简报, 资料库审查, 知识来源
---

Ivy 在多个地方工作：会议、笔记编辑器、Ask，以及它自己的 Ivy 页面。本页列出它在每个地方能做什么、能访问什么，以及哪些需要先经过你同意。基础内容请先看 [认识 Ivy](/docs/ivy/)。

## 在会议中

会议的 **More** 菜单包含 Ivy 的会议工具和该会议的各项操作：

- **Action items**、**Smart reminders** 和 **Live context**：在笔记旁边打开的面板。
- **Re-summarize**：根据转写文本重新撰写笔记。
- **Choose note template**：默认模板、内置结构，或你在 Settings › Notes 中自己的模板。
- **Convert to note**：把会议转为一条互相链接的独立笔记。
- **New reminder**、**Edit**、**Rename**、**Move…**、**Protect…** 和 **Link people & projects**。
- **Copy Markdown**、**Save Markdown…**、**Save as PDF**、**Save audio…**、**Save video…**（有屏幕录制时）以及 **Export master (mic)…** / **Export master (system)…**（保留了高保真母带时）。

More 菜单旁边的 **Ask Ivy** 按钮用来询问这个会议。参见 [认识 Ivy](/docs/ivy/#asking-about-one-meeting-or-note)。

## 在笔记编辑器中

选中文字，选择 **Ask Ivy**（或按 ⌘J），有十九项操作：

| 分组 | 操作 | 作用 |
| --- | --- | --- |
| Edit | Refine | 让表达更清晰、语法更正确、行文更顺畅，意思不变 |
| | Fix grammar | 只修正拼写和语法 |
| | Shorten | 缩短到约一半长度，保留每个事实 |
| | Expand | 把简略的笔记扩写成完整的文字 |
| | Simplify | 改用平实、不带行话的语言 |
| | Change tone | Professional、Casual、Confident、Friendly 或 Direct |
| | Translate | 翻译成另一种语言 |
| Structure | Bullet points | 把成段文字整理成清晰的列表 |
| | Table | 把各行内容整理成 Markdown 表格 |
| | Key points | 简短的要点摘要 |
| From your Ivy | Enhance context | 补充一段来自你的会议和笔记、有依据的内容 |
| | Find related | 找出相符的笔记、会议和人物 |
| | Link entities | 把已知的名称转为 `[[wikilinks]]` |
| | Fact-check | 标出与你的笔记相冲突的论断 |
| | Ask about this | 就所选内容询问 Ivy |
| Extract | Action items | 把待办事项提取成清单 |
| | Decisions | 提取已做出的决定 |
| Create | Draft follow-up | 一封可直接发送的邮件或消息 |
| | Spin-off note | 根据所选内容新建一条互相链接的笔记 |

你也可以输入自己的指令。在 Settings › Ivy › Note assistant 中可以开启或关闭各项操作。参见 [笔记与编辑器](/docs/notes/#the-ivy-command-menu)。

## Ask 能访问的内容

Ivy 回答问题时，会自行决定使用哪些工具，并以工具返回的内容作为回答依据。它的工具分为三个级别，某个问题可以使用哪些级别，由应用强制执行，而不是交给模型自行判断：

| 级别 | Ivy 能读取什么 |
| --- | --- |
| Current meeting | 只有正在录制的会议 |
| Your library | 你的会议、笔记、文档、项目、未完成的承诺，以及你的图谱中的人物和项目 |
| Connectors | 你已开启的连接器，见下文 |

Ask 页面可以使用全部三个级别。录音期间，Ivy 先从当前会议开始，只有问题需要时才会访问你的资料库和连接器。

Ivy 还可以为你准备一条笔记。草稿只是一个建议：它以草稿形式显示，带有 **Add to note** 和 **Dismiss**，在你接受之前不会写入任何内容。只有在某个界面明确允许的地方，Ivy 才会自行写入笔记或创建提醒。

## 连接器

连接器让 Ivy 能查看你的笔记之外的内容。在 Settings › Connectors 中设置。它们**默认关闭**，每个会把内容发出你 Mac 的连接器，都会先请你明确地一次性同意。

| 连接器 | Ivy 能搜索什么 | 需要什么 |
| --- | --- | --- |
| Web search | 网络，通过 Brave Search | 你自己的 Brave Search API 密钥 |
| Jira | 你的 Jira 问题 | 站点、邮箱和 API 令牌 |
| Slack | 你的 Slack 消息 | 用户令牌 |
| Notion | 你的 Notion 页面和数据库 | 集成令牌 |
| ClickUp | 你最近更新的 ClickUp 任务 | 工作区 ID 和 API 令牌 |

- 回答首先以你的笔记为依据。连接器的结果作为额外来源添加，并加上标注，例如“via web”或“via Jira”。
- 只有搜索查询会离开你的 Mac，绝不包含你的笔记或转写文本，而且会先经过遮盖。
- 密钥和令牌保存在你的 macOS 钥匙串中。
- Notion 和 ClickUp 是只读的：IndexOne 绝不会在那里创建或编辑任何内容。

你的 macOS 日历的工作方式不同。当你允许访问日历后，Ivy 可以在你的 Mac 上查看日历，会议会从中获得标题和参会者。其中的任何内容都不会离开你的 Mac。

Settings › Connectors 还用来连接 Claude Code 和 Codex，并开启让其他 AI 应用读取你会议的本地服务器。参见 [AI 模型](/docs/ai-models/) 和 [MCP](/docs/mcp/)。

## Ivy 页面

Browse › Ivy 会显示 Ivy 能够推理的所有内容，以及它替你完成的工作。

![Ivy 页面，包含 Knowledge sources，以及连接、图谱、记忆、简报和资料库审查几个部分](shot:ivy "Browse › Ivy")

### 知识来源

页面顶部统计 Ivy 可以读取的会议、文档和笔记数量，并链接到 Ask。选择一个文件夹，再用 **Add document**（Markdown 或文本文件）或 **Add note**，给 Ivy 提供更多可用的内容。**Connections** 显示人物和项目在你的资料库中如何相互关联，**Full Ivy graph** 把一切画成一张完整的地图；参见 [图谱、人物与分析](/docs/graph-and-analytics/)。

### Ivy 对你的了解

开启 **Cross-meeting memory**（Settings › Ivy）后，Ivy 会保存它在各次会议中了解到的关于你的简短事实，例如你喜欢怎样工作、你负责什么，让它的回答带有上下文。每条事实都会列出 Ivy 是从哪里了解到的，并有 **Forget**；**Forget all** 会清除全部。这些事实存放在你的 Mac 上，并遵守已锁定文件夹的限制。你还可以导入从其他助手导出的记忆。关闭记忆后，就不会再保存新的内容。

记忆还会保存有用的**观察**，例如决定和承诺，并附上它们来源会议中的原话。你可以审阅它们，并在情况变化时修正或关闭某一条。给人物设置**别名**和关系，Ivy 就知道两个名字是同一个人。当来源变化时，简报可以刷新，而你自己的笔记与 Ivy 生成的文字是分开的。你看到的内容，始终会对照当前的来源和你的隐私设置进行检查。在网页端，Space 同样拥有个人记忆及其来源依据。

### 定时简报

简报是对你近期会议、未完成的待办事项以及 IndexOne 所知内容的定期摘要，提交给你审阅。为它设置 **Name**、**Day**（Daily 或某个工作日）、**Time**、回溯多久 **Look back**（1 到 90 天），以及可选的 **Focus**，然后选择 **Schedule brief**。每个定时计划都可以暂停、恢复或删除。

完成的简报会一直等待，直到你选择 **Save as note** 或 **Dismiss**。简报只读取未锁定的内容。

### 资料库审查

**Audit now** 会检查你的笔记中是否有五类问题：矛盾、过时的笔记、失效的链接、未建立链接的提及，以及孤立的笔记。每一项发现都等待你审阅：

- **Explain (AI)** 会请该 Workspace 的 AI 解释它为什么重要。云端 AI 只会看到遮盖后的文本。
- **Accept** 会应用建议的修复。**Dismiss** 会隐藏这项发现。

在你接受之前，不会有任何改动。想让审查每周在你的 Mac 上运行，请开启 Settings › Ivy 中的 **Weekly vault audit**。
