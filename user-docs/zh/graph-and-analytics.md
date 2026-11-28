---
title: 图谱、人物与分析
description: IndexOne 从会议中发现的人物和项目、完整的 Ivy 图谱，以及 Analytics，包括所有离开你 Mac 的内容的记录。
keywords: 图谱, 知识图谱, 人物, 项目, 实体, 档案, 承诺, 事实, 决策记录, 完整 ivy 图谱, analytics, 统计, 主题线索, 每周摘要, 哪些内容会离开这台 mac, 云端调用, token
---

当你录音和写作时，IndexOne 会识别你谈到的人物和项目，并在你的 Mac 上把它们连成一张图谱。Browse › Graph 和 Browse › People 让你浏览它，Ivy 页面把一切画成一张地图，Browse › Analytics 则显示你开了多少会，以及究竟有哪些内容离开过你的 Mac。

## 图谱会自动生成

每篇会议笔记都会列出其中提到的人物和项目。IndexOne 会自动把它们跨会议关联起来，无需任何设置：打开一个人物或项目，就能看到它出现过的每一场会议。会议 More 菜单中的 **Link people & projects** 会关联该笔记中的人物和项目。

图谱只显示你能打开的内容。锁定文件夹中的项目在解锁前是隐藏的，页面会提示有内容被隐藏。On this Mac 只显示不在组织中的会议。

## Graph

Browse › **Graph** 列出你所有会议中的人物和项目，以及各自被提及的次数。

![Graph 页面，显示 People 和 Projects 及各自的提及次数](shot:graph "Browse › Graph")

- **Search people and projects…** 可缩小列表范围。
- **All**、**People** 和 **Projects** 按类型筛选。
- 按 **Most mentioned** 或 **Name** 排序（**Sort**）。

打开其中一项可查看详情：它 **Mentioned in** 的会议、与它同时出现的实体，以及最近 90 天或全部时间内 **Changes** 的决策记录。每一条都链接到来源会议。参见[收据](/docs/receipts/)。

## People

Browse › **People** 列出你所有会议中的每个人：最近一次交谈的时间、未完成的承诺数量和已知事实数量。打开一个人，可查看他的档案：

- **Timeline**：提到他的会议。
- **Who owes what**：未完成的承诺及截止日期。
- **Facts**：IndexOne 目前对他了解的信息，以及随时间推移的 **What changed**。
- **Also appears with**：与他最常一起出现的人物和项目。

## 完整的 Ivy 图谱

在 Ivy 页面（Browse › Ivy）中，**Full Ivy graph** 把会议、笔记、文档、人物和项目全部画成一张地图。

![完整的 Ivy 图谱，显示由会议、笔记、文档和人物组成的簇](shot:ivy-graph "Clusters 布局下的完整 Ivy 图谱")

- **Layers** 或 **Clusters** 决定地图的排列方式。
- **Nodes** 显示或隐藏 People & projects、Meetings、Notes 和 Documents。
- **Links** 显示或隐藏各类连接：Co-occurrence、Mentions、Wikilinks、Companion、Manual 和 Semantic，以及 **Suggested** 链接。
- 大小表示一个项目的关联程度，线条粗细表示链接的强弱。拖动可平移，滚动可缩放，单击可聚焦，双击可打开。**List** 以列表形式显示相同的项目，**Fit** 让地图适应窗口大小。

图谱也可以用键盘操作：方向键移动到最近的项目，Page Up 和 Page Down 逐个浏览所有项目，Enter 打开所选项目，Escape 取消选择。

## Analytics

Browse › **Analytics** 汇总你的会议情况：

- **Total meetings**、**Total time**、**This week** 和 **Avg length**。
- **Activity**：最近 30 天每天的会议数。
- **By status**、**Longest session**、**Notes created** 和 **Recording since**。
- **Topic threads**：在多场会议中反复出现的话题。

### 每周摘要

选择 7 天或 30 天，然后点击 **Generate digest**，即可得到该时间段的文字摘要。它由为该工作区选定的 AI 生成，并照常做脱敏。

### 哪些内容会离开这台 Mac

这是脱敏背后的记录：IndexOne 在 7、30 或 90 天内对云端 AI 发出的每一次调用。

- **Cloud calls** 和 **Tokens sent**（一个 token 大约相当于四分之三个英文单词）。
- 发送前被移除、并在你的笔记中还原的 **Emails, phones and cards removed**，以及开启姓名遮蔽时被遮蔽的姓名数量。
- 按 **By model** 和 **By day** 的明细，以及 **Recent calls**，其中包括发送过的图片。
- 未做姓名遮蔽而发送的调用会标上 **Names not masked**。录音期间发送的调用会注明只应用了模式脱敏，因为设备上的姓名模型已暂停。

如果没有发送过任何内容，页面会说明一切都留在这台 Mac 上。参见[脱敏](/docs/redaction/)和[数据流向](/docs/data-flow/)。
