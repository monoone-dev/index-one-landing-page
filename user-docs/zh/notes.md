---
title: 笔记与编辑器
description: 在 IndexOne 的 Markdown 编辑器中撰写独立笔记和会议笔记，添加文件，使用格式栏和标签，并用 Ivy 编辑任意选中的内容。
keywords: 笔记, 编辑器, markdown, 独立笔记, 会议笔记, 文件, 附件, 格式栏, 工具栏, dock, ivy 菜单, ask ivy, 标签, 链接, 锁定, 预览, wikilinks
---

每个会议都有一条笔记，你也可以写自己的笔记。两者使用同一个 Markdown 编辑器，放在相同的文件夹中，Ivy 读取它们的方式也相同。本页介绍撰写和编辑；Ivy 如何撰写会议笔记，请见 [录音与转写](/docs/recording/)。

![笔记编辑器，在选中的段落上打开了 Ivy 命令菜单](shot:notes-editor-ivy-menu "选中文字，Ask Ivy 就会提供它的各项操作")

## 会议笔记

录音处理完成后，Ivy 会根据转写文本撰写一条有结构的笔记：摘要、决定、待办事项和值得注意的原话。会议的笔记与它的转写文本放在一起，如果有录音，也一并放在旁边。

- **会议中输入。** 你在录音时于笔记中输入的任何内容，都会影响摘要。在 Settings › Notes › Your typed notes 中，**Enhance**（推荐）会把你的笔记当作提纲，并根据转写文本补全；**Append** 则把它们原样保留在末尾。
- **模板。** Settings › Notes 设置默认结构，你也可以添加自己的模板。要为某一个会议选择，请在它的 More 菜单中选择 **Choose note template**。
- **重写。** More 菜单中的 **Re-summarize** 会根据转写文本重新撰写笔记。在 Mac 上，笔记面板会在处理时显示进度，并保持当前笔记可读。如果失败，你会看到原因，并可以重试。
- **缺乏依据的论断。** 在 Settings › Notes 中开启 **Flag potentially unsupported claims** 后，IndexOne 会在笔记写好后对照转写文本检查，并标出可能需要再看一眼的行。检查在你的 Mac 上运行。标记只是提醒你核对，并不证明对错。
- **转为笔记。** More 菜单中的 **Convert to note** 会把会议转为一条互相链接的独立笔记。

## 独立笔记

用 **New note**（⌘T）、侧边栏中的 **Quick note**，或从文件夹中创建笔记。Browse › Notes 会列出它们，其中 **All notes** 显示你在当前位置能打开的全部笔记。你写的笔记会成为 Ivy 可读取内容的一部分，与你的录音放在一起。

### 笔记中的文件

笔记可以包含任何文件：图片、PDF、录音、文档。使用 **Add file**，用 ⌘V 粘贴，或把文件拖到笔记上。图片和文件链接会内嵌显示，图片、PDF、音频、视频和文本都有预览。一条笔记最多可包含 100 个文件，每个最大 2 GB。

## 撰写

编辑器以 Markdown 书写，并在你输入时显示排版后的效果。

- **块。** 输入 `/` 可插入块：标题、列表、清单、引用、代码块、表格、分隔线、提示框、图片和 **Link to note**。
- **粘贴。** 你粘贴的富文本（包括表格和图片）会被转换为 Markdown。
- **Tab** 键缩进列表项，并在表格单元格之间移动。
- **Write / Preview。** 在编辑和只读预览之间切换。
- **链接。** `[[wikilinks]]` 用来链接笔记、会议和人物。网页链接会在你的浏览器中打开；IndexOne 窗口仍停留在 IndexOne。
- **Lock。** 笔记 More 菜单中的 **Lock** 会让它变为只读（“Locked — read-only”），直到你关闭。这与锁定文件夹是两回事；参见 [应用锁](/docs/app-lock/)。
- **Front matter。** 笔记中已有的任何 YAML front matter 都会原样保留。

### 格式栏

格式栏有 **Headings** 菜单（Heading 1 到 Heading 6）、粗体、斜体、删除线、行内代码、链接和 wikilink、无序列表、有序列表和任务列表、引用、代码块、增加和减少缩进，以及新建章节的模板。**Ask Ivy** 在最右边。

在 Settings › Appearance › Formatting toolbar 中选择它的位置：

- **Top bar**：始终固定在笔记上方。
- **Dock**：位于窗口底部的浮动栏。

## Ivy 命令菜单

在任意笔记中选中文字，旁边会出现 **Ask Ivy** 按钮。点击它，或按 ⌘J。菜单有十九项操作，分为五组：

| 分组 | 操作 |
| --- | --- |
| Edit | Refine、Fix grammar、Shorten、Expand、Simplify、Change tone、Translate |
| Structure | Bullet points、Table、Key points |
| From your Ivy | Enhance context、Find related、Link entities、Fact-check、Ask about this |
| Extract | Action items、Decisions |
| Create | Draft follow-up、Spin-off note |

或者在 **Ask Ivy to edit…** 中输入你想要的内容，按 Return，把它当作你自己的指令来运行。Ivy 会先显示结果；你可以 **Accept**、**Insert** 或 **Discard**。“From your Ivy”中的操作使用你自己的会议和笔记，方式与 [Ask Ivy](/docs/ivy/) 相同。

这些操作使用你在 Settings › AI Models 中为该 Workspace 选定的 AI。当该 AI 在云端时，敏感信息会在文本离开你的 Mac 之前被去除。要隐藏你用不到的操作，请打开 Settings › Ivy › Note assistant，关闭单个操作或整个分组；它们仍可在命令框中使用。每项操作的更多说明，请见 [Ivy 能做什么](/docs/ivy-tools/)。

## 标签

用 **+ Add tag** 为会议添加标签。Meetings 列表可以按标签筛选，笔记列表则有 Tags 列。你添加的标签与 IndexOne 建议的标签是分开的。它们会包含在备份和本地 MCP 服务器中。位于已锁定文件夹中的会议，其标签在你解锁之前保持隐藏。

## 组织中的笔记

在组织空间中，笔记来自你的 IndexOne 账户，打开方式相同。如果你只有查看权限，编辑器会说明这一点。如果你编辑时别人修改了笔记，IndexOne 会保留你的文字，并让你选择 **Load the organization's version** 或 **Keep my version**。离线写的笔记会保存在你的 Mac 上，并在你重新联网后发送。参见 [组织](/docs/organizations/)。

## 随身带走笔记

会议的 More 菜单有 **Copy Markdown**、**Save Markdown…** 和 **Save as PDF**。参见 [导入与导出](/docs/imports-and-export/)。
