---
title: 欢迎使用 IndexOne
description: IndexOne 是什么、你的笔记保存在哪里（On this Mac、Personal、组织）、哪些内容留在本地，以及运行它所需的 Mac。
keywords: 欢迎, 概览, 入门, 本地优先, on this mac, personal, 组织, 系统要求, apple silicon
---

IndexOne 会录制你的会议、转录它们，并为每场会议写出一份清晰的笔记。开箱即用时，这一切都在你的 Mac 上完成，你的笔记也可以随时以纯 Markdown 的形式导出。


关于即将推出的云端服务，参见[套餐与计费](/docs/plans-and-billing/)。标准云端内容存储和处理在运营方可读取的服务器上，没有端到端加密。Mac 本地的锁定不会改变这一边界。模式遮蔽并不等于完全匿名化。

## 你的工作所在的三个位置

侧边栏顶部的空间切换器用来选择你在哪里工作。位置有三种，每种都会用一行简短的话说明它的笔记保存在哪里。

| 位置 | 谁能看到 | 存储在哪里 |
| --- | --- | --- |
| **On this Mac** | 只有你 | 在这台 Mac 上的加密资料库中。无需账户。 |
| **Personal** | 只有你 | 在你的 IndexOne 账户中，这台 Mac 上有一份加密副本。 |
| **组织** | 每个空间的成员 | 在你 IndexOne 账户中的该组织里，这台 Mac 上有一份加密副本。 |

On this Mac 是你的起点。它无需账户，也无需联网。登录 IndexOne 账户后，才会出现 Personal 和组织。它们的内容存储在账户中，所以组织中的其他人以及网页版 IndexOne 看到的空间与你相同。Mac 上的副本让它们也能离线打开。参见[组织与 Personal](/docs/organizations/)。

## 本地优先

- **On this Mac 留在这台 Mac 上。** 录音和转录在你的 Mac 上运行。默认情况下，AI 助手 Ivy 也使用你 Mac 上的模型来写笔记和回答（Ivy on this Mac）。
- **云端 AI 由你选择。** 每个位置在 Settings › AI Models 中都有一个 AI 设置。Claude Code、Codex，以及对 Personal 和组织而言的 Ivy on the web，都需要你主动选择。在文字发送给 Claude Code 或 Codex 之前，IndexOne 会移除电子邮件地址、电话号码和银行卡号，还可以遮蔽姓名。参见 [AI 模型](/docs/ai-models/)。
- **只有一个存储。** 在 On this Mac 中，一个加密数据库保存你的资料库。应用和本地 MCP 服务器读取的是同一个存储，所以永远不会出现相互偏离的第二份副本。
- **归你所有。** 会议可以复制，或保存为 Markdown 或 PDF，备份会把你的笔记和转录写成纯 `.md` 文件。

> [!NOTE]
> 有些功能确实会用到网络。IndexOne 在启动时向 GitHub 检查新版本，每天发送一条很小的使用情况消息（不含笔记、录音或姓名；只有在你未登录时才是匿名的），这两项都可以在 Settings › Privacy & Security 中关闭。Personal 和组织的内容存放在你的 IndexOne 账户中。插件和 Ivy 技能需要你登录，你发送的反馈报告会发送给 IndexOne 团队。[数据流向](/docs/data-flow/)列出了所有离开你 Mac 的内容。

## 系统要求

- 搭载 Apple Silicon（M1 或更新）的 Mac。自 3.19 起不再支持 Intel Mac。
- macOS 13.4 或更高版本。
- 用于你所选语音模型和录音的磁盘空间。

## 接下来去哪里

- [你的第一次录音](/docs/first-recording/)：从启动到完成笔记。
- [工作区和文件夹](/docs/workspaces/)：On this Mac 是如何组织的。
- [组织与 Personal](/docs/organizations/)：登录，与团队共享工作。
- [Ivy](/docs/ivy/)：就你的会议和笔记提问。
- [AI 模型](/docs/ai-models/)：选择由谁来撰写你的转录、笔记和回答。
- [数据流向](/docs/data-flow/)：哪些内容留在你的 Mac 上，哪些会离开。
