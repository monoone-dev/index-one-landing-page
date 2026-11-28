---
title: 遮盖与云端处理
description: 文本发送给 Claude Code、Codex 或网络 AI 服务器之前，IndexOne 会去除哪些内容，姓名遮盖如何运作，以及如何查看发送了什么。
keywords: 遮盖, 云端处理, 同意, 姓名遮盖, 邮箱, 电话号码, 银行卡号, claude code, codex, 离开这台 mac 的内容
---

文本发送给云端 AI 之前，IndexOne 会先去除其中的个人信息，之后再把它们放回你的笔记。在你允许一次云端处理之前，不会有任何内容发给 Claude Code 或 Codex，而且每次调用都会列在 Analytics 中。


关于即将推出的云服务，请参见 [套餐与计费](/docs/plans-and-billing/)。标准云端内容存放和处理在运营方可读取的服务器上，不是端到端加密。Mac 本地的锁不会改变这一边界。模式遮盖不等于完全匿名化。

## 何时进行遮盖

文本发送到以下目的地之前，会在这台 Mac 上进行遮盖：

- **Claude Code**，通过你 Mac 上的 `claude` 程序，由它发送给 Anthropic；
- **Codex**，通过你 Mac 上的 `codex` 程序，由它发送给 OpenAI；
- 位于不在这台 Mac 上的地址的 **Local AI server**。

遮盖涵盖转写文本、笔记、你的问题、词汇表，以及随它们一起发送的上下文。连接器搜索（网页搜索、Jira、Slack、Notion、ClickUp）只发送你的查询，并以同样的方式遮盖。

**Ivy on this Mac** 和这台 Mac 上的 Local AI server 会让一切都留在本机，所以无需去除任何内容。**Ivy on the web** 的工作方式不同：你的录音会发送到 IndexOne 的服务器，由它们生成转写文本和笔记。参见 [哪些内容会离开你的 Mac](/docs/data-flow/)。

## 会去除什么

文本离开之前，IndexOne 会把以下内容替换为占位符：

- 邮箱地址；
- 银行卡号和银行账号；
- 电话号码。

回答或笔记返回时，IndexOne 会把真实的值放回去，所以你的笔记读起来一切正常。

日期和金额会保留，所以笔记仍然会说明某件事何时到期、花费多少。

## 姓名遮盖

默认情况下，人名**不会**被去除。模式匹配无法可靠地找出姓名，所以不开启姓名遮盖时，姓名会随转写文本离开这台 Mac。

要同时遮盖姓名，请打开 Settings › Privacy & Security，选择 **Turn on name masking (download model)**。IndexOne 会一次性下载一个小模型；下载不会发送任何会议内容。该模型在这台 Mac 上运行，并在任何文本离开之前，替换波兰语和英语中的人名。准备就绪后，页面会显示 **Name masking on**。

![隐私与安全设置页，包含文本离开前去除什么和云端处理的部分](shot:settings-privacy "文本离开前去除什么、姓名遮盖和云端处理")

### 录音期间

录音时，姓名遮盖模型无法运行。如果你在录音期间向云端 AI 提问，IndexOne 不会发送这个问题，并会告诉你。你可以在录音结束后再问，或者针对这一个问题选择 **Send without name masking**。这样的调用在 Analytics 中会标记为 **Names not masked**。

## 云端处理许可

在你允许一次云端处理之前，Claude Code 和 Codex 一直处于关闭状态。请在 Settings › Privacy & Security › Cloud processing 中选择 **Allow cloud processing**，或在第一次需要云端 AI 时 IndexOne 显示的提示中选择。之后页面会显示 **Cloud processing allowed**。向 Ivy on the web 提问需要同一项许可。

你可以完全不使用云端，继续使用 Ivy on this Mac。

### 停止云端处理

IndexOne 3.19 没有收回这项许可的开关。要停止向云端 AI 发送文本，请在 Settings › AI Models › AI in this workspace 中，为每个使用 Claude Code、Codex 或 Ivy on the web 的 Workspace 选择 **Ivy on this Mac**。参见 [AI 模型](/docs/ai-models/)。

已经在发送途中的请求仍可能完成。

## 笔记中的图片

IndexOne 在这台 Mac 上读取你笔记图片里的文字。这些文字与笔记的其余文字一样随笔记一起传递，并以同样的方式遮盖。

图片本身会留在这台 Mac 上，除非你在 Settings › Privacy & Security › Images in notes 中开启 **Send note images to the AI model**。它默认关闭。开启后，图片会发送给 Claude Code：

- 在 Ask 中，从你所询问的笔记里最多取四张图片，为不含元数据的较小副本；
- 在会议笔记中，从会议的屏幕录制里最多取 36 帧。

图片中可见的人脸、手写字迹和其他任何内容，无法像文字那样被遮盖。Codex 和 Ivy on this Mac 只会得到在这台 Mac 上识别出的文字。

## 自动归档

当云端 AI 为你归档笔记时，它会收到你的指令、该项的标题、最多三个标签、它的月份和类型，以及你的文件夹名称。它绝不会收到转写文本、完整的笔记或音频。

## 查看发送了什么

Analytics 中有一个 **What leaves this Mac** 面板。它会显示最近 7 天、30 天或 90 天内的：

- **Cloud calls** 和 **Tokens sent**；
- 去除了多少个邮箱、电话号码、银行卡和姓名；
- 按 **By model** 和 **By day** 统计的 token；
- **Recent calls**，包括目的地、Workspace、模型、发送的图片，以及 **Names not masked** 标记。

该面板只记录数量、大小和目的地，绝不记录发送的文本。参见 [图谱与分析](/docs/graph-and-analytics/)。
