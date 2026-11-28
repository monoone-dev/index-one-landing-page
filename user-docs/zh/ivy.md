---
title: 认识 Ivy
description: Ivy 是 IndexOne 的 AI 助手。向它询问你的会议和笔记，查看每个回答的来源，并在录音期间使用它。
keywords: ivy, ask ivy, 助手, 提问, 来源, 对话历史, 固定笔记, 范围, 空间, 模型, qwen, 上下文窗口, 实时, 会议期间, 唤醒词, 主动提示
---

Ivy 是 IndexOne 中的 AI 助手。它为你撰写会议笔记，回答关于你所有录音和笔记的问题，还能在笔记编辑器中协助你。每个回答都以你自己的会议和笔记为依据，并标明出处。

![Ask Ivy 的回答、它的 Sources，以及右侧的对话历史](shot:ask "Ask Ivy：回答、来源和你之前的对话并排显示")

## 由哪个 AI 运行 Ivy

每个位置（On this Mac、Personal 或某个组织）在 Settings › AI Models 中都有一项 AI 设置，用于笔记、Ask、翻译，以及 Ivy 在那里做的其他所有事情：

- **Ivy on this Mac**：在你的 Mac 上运行的模型。内容不会离开 Mac。这是默认选项。
- **Ivy on the web**：适用于 Personal 和组织，Ivy 在 IndexOne 服务器上运行。
- **Claude Code** 或 **Codex**：你自己的云端 AI 工具。文本在你的 Mac 上先经过遮盖，再发出。
- **Local AI server**：由你自己运行的模型，例如在 Ollama 或 LM Studio 中。

Settings › AI Models 会准确显示是哪个模型在撰写笔记和回答，例如“Notes and answers: Qwen3 4B Instruct 2507 · Q4_K_M · 32K context”：包括模型、它的量化方式，以及它一次能读取多少文本。如果 Ivy on this Mac 还没有下载，或你的 Mac 内存不足以运行它，IndexOne 会告诉你，并提供其他选择。参见 [AI 模型](/docs/ai-models/) 和 [Local AI server](/docs/local-ai-server/)。

## Ask Ivy

左侧栏中的 **Ask Ivy** 会打开一个覆盖你整个资料库的全页聊天。你可以询问会议和笔记中的决定、负责人、后续事项或其他任何内容。

- **由 AI 回答。** 消息框会说明回答来自 AI 系统，所以重要的内容请对照来源核实。
- **Sources。** 每个回答下方，**Sources** 会列出它用到的会议和笔记及其日期。点击即可打开。
- **历史。** 你的对话按时间从新到旧列在聊天旁边，并有 **New chat** 和搜索框。拖动历史栏的边缘可以调整宽度，宽度会记在这台 Mac 上。
- **范围。** 使用提问框中的 **Sources**（**Scope to a note or meeting…**）可以固定某条笔记或某个会议，这样 Ivy 只依据它回答。
- **空间。** 如果你可以打开多个空间，请选择 **All workspaces** 或某一个空间。当 Ivy 读取 Personal 或组织的内容时，每个回答都会说明它来自哪个空间。

Ask 只读取你能打开的内容。已锁定文件夹中的内容，在你解锁之前不会出现在回答中。

### 固定的笔记为空时

如果你固定的每条笔记都是空的，Ivy 会像处理普通问题一样搜索你的其他笔记，使用同样的锁定文件夹和文件夹选择。如果没有任何匹配，它会说明固定的笔记是空的。如果你在一条为空或你已无权访问的共享笔记中提问，Ivy 会如实说明，而不会用你自己的笔记来回答。

### 询问某个会议或某条笔记

每个会议都有自己的 **Ask Ivy** 按钮。它会回答关于该会议及所有相关内容的问题，并附上来源，还会建议一些问题，例如“What did we decide?”或“Draft a follow-up message”。**Add to note** 会把回答直接放进该会议的笔记。笔记同样有 **Ask about this note**。

### 在组织中提问

在 Personal 和组织中，Ask 会搜索你能打开的空间，对话会被保存，方便你以后回来查看。使用 Ivy on the web 时，Ivy 在云端运行，并会先请你许可云端处理。当 IndexOne 仍在这台 Mac 上准备某个组织时，Ask 会说明这一点并显示进度。参见 [组织](/docs/organizations/)。

## 录音时的 Ivy

录音期间，Ivy 会继续工作：

- **会议中提问。** 录音界面上的 **Ask Ivy** 按钮，可以询问到目前为止的会议及所有相关内容。回答可以添加到你的笔记。
- **一次两个。** 为了让转写文本保持最新，录音期间 Ivy 最多同时处理两个请求。如果你提出第三个，它会请你稍后再试。
- **暂停的工作。** 一些在设备上运行的工作（例如姓名遮盖）会在录音时暂停，以保证转写速度。如果向云端 AI 提问需要用到它，Ivy 会在发送任何内容之前停下来，并为这一个问题提供 **Send without name masking**，或 **Ask after the recording**。未经你的选择，不会发送未遮盖的内容。

Settings › Ivy › Live during meetings 还有两个选项：

- **In-meeting voice assistant**：Ivy 听取你的唤醒词，并实时回答有依据的问题，附上来源。默认关闭，且只适用于 Ivy on this Mac；内容不会离开你的 Mac。
- **Proactive Ivy hints**：录音时，当对话涉及过去的会议、未完成的承诺或已知的事实，Ivy 会显示一张可以关闭的回忆卡片。它完全在你的 Mac 上运行，且最多每两分钟显示一张卡片。

实时转写文本还会标出对方可能提出的问题，让你能在时机过去之前回答。

## 笔记中的 Ivy

在笔记中选中文字，**Ask Ivy**（⌘J）提供十九项操作，从 Refine 到 Draft follow-up。参见 [笔记与编辑器](/docs/notes/#the-ivy-command-menu)。

## 更多关于 Ivy

- [Ivy 能做什么](/docs/ivy-tools/)：会议工具、连接器、记忆、简报和资料库审查。
- [Ivy 技能](/docs/ivy-skills/)：调整 Ivy 撰写笔记和回答的方式。
- [凭证](/docs/receipts/)：笔记中的论断如何链接回录音。
- [遮盖](/docs/redaction/)：文本离开你的 Mac 之前会去除哪些内容。
