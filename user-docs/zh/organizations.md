---
title: 组织与 Personal
description: 登录后使用 Personal 和组织：创建或加入组织、邀请成员、在空间和文件夹中工作、录音到空间，以及离线工作。
keywords: 组织, personal, 账户, 登录, 邀请, 角色, 空间, 文件夹, 录音到组织, 发送, 尚未发送, 离线, 冲突副本, ai 处理, 共享笔记
---

Personal 和组织是存在于你的 IndexOne 账户中的地方。Personal 只属于你自己；组织则与团队共享。两者与你在网页版 IndexOne 上看到的完全相同，在 Mac 上打开时的界面也与 On this Mac 相同。


关于即将推出的云端服务，参见[套餐与计费](/docs/plans-and-billing/)。标准云端内容存储和处理在运营方可读取的服务器上，没有端到端加密。Mac 本地的锁定不会改变这一边界。模式遮蔽并不等于完全匿名化。

## 登录

On this Mac 不需要账户。要使用 Personal 和组织，请在 Settings › Account 中登录 IndexOne 账户，或在空间切换器中选择 **Sign in to open your workspaces**。任何人都可以用电子邮件地址创建账户。

登录后，Settings › Account 会显示账户和 **Sign out**。退出登录时，你在 On this Mac 中的笔记仍保留在这台 Mac 上。

## Personal 和组织

登录之后，空间切换器会列出 **On this Mac**、**Personal** 以及你所属的每个组织。

- **Personal**（“Just you”）是你账户的个人空间。只有你能看到。
- **组织** 包含 **空间**。每个空间对组织中的所有人开放，或只对你添加的人开放。成员会看到自己能打开的空间，与网页版相同。

Personal 和组织中的内容存储在你的 IndexOne 账户中，Mac 上有一份加密副本。那里由谁来生成转录、笔记和回答是另一个选择；参见下面的 [AI 处理](#ai-processing)。

## 创建或加入组织

打开空间切换器：

- **New organization** 创建一个公司组织。你的 Personal 空间保持独立。
- **Join organization** 接受发送到你登录所用地址的邀请。粘贴邀请邮件，或输入其中的组织 ID 和邀请 ID。

## 成员、角色和邀请

所有者和管理员在 Settings › Organization › **Members** 中邀请他人：输入电子邮件，选择角色，并在 **Space access** 下选择此人可以打开的空间，然后点击 **Send invitation**。

| 角色 | 含义 |
| --- | --- |
| Owner | 管理组织、成员和所有者。 |
| Admin | 管理成员和空间。 |
| Member | 可以看到对组织开放的所有空间。 |
| Guest | 只能看到你选择的空间。访客至少需要一个空间。 |

所有者可以授予任何角色；管理员可以邀请成员和访客。在空间内部，每个人是 **Viewer**、**Editor** 或 **Owner**。组织角色不能绕过只对你添加的人开放的空间。有人离开时，组织会保留所有空间和笔记。

## 空间和文件夹

组织的空间会出现在侧边栏的树中。自 3.18 起，空间可以包含文件夹，文件夹里还可以有文件夹，就像这台 Mac 上的文件夹一样：

- 在空间的树中创建、重命名、移动和删除文件夹。
- 直接在文件夹中创建笔记，或把笔记移动到同一空间中的另一个文件夹。
- 如果你只能查看某个空间，就能看到它的文件夹，但不能更改。

所有者和管理员通过侧边栏树旁的 **+**，或在 Settings › Organization › **Spaces & access** 中创建空间。在那里，**Who sees it** 可以让空间对组织中的所有人开放，或只对你添加的人开放。

组织拥有笔记、会议、录音、Ask Ivy、任务、搜索和废纸篓。它没有项目、提醒、Ivy 页面、分析、图谱、人物或处理队列；这些项目仍留在 Browse 菜单中，并会注明这一点。在组织中新建的笔记就创建在那里。

## 录音到组织

在 Record 屏幕上，**Saves to** 一行用来选择目的地：On this Mac、Personal，或你某个组织中的空间。菜单会列出每个组织，每个空间占一行。没有你可以录音的空间的组织会显示为灰色，并说明原因。

转录和笔记在哪里生成，取决于该位置在 Settings › AI Models 中的 AI 选择，Saves to 一行上的处理标记会显示它：

- **Ivy on this Mac**：录音、转录和笔记都在你的 Mac 上生成。然后录音、转录和笔记会发送到该空间；不涉及任何外部 AI。
- **Ivy on the web**：录音发送到空间，由 IndexOne 服务器生成转录、笔记和回答。
- **Claude Code** 或 **Codex**：在你的 Mac 上转录；脱敏后的文字发送给该工具，由它撰写笔记。

### 发送，以及各状态的含义

保存到 Personal 或组织的录音会立即出现在它的空间中：录音期间、Mac 处理期间和发送期间都是如此。你可以在它送达之前就打开它；在空间拿到内容之前，笔记、转录和音频来自你的 Mac。它绝不会被列出两次。

每条录音会显示一种状态：

- **Sending…**：IndexOne 正在发送。无需操作。
- **Not sent yet**：它在等你处理。会议及其页面会说明原因，当重新发送可能有帮助时，会出现 **Send now**。

问题消失后，大多数录音会自动重新发送，例如你重新联网、重新登录或解锁应用时。当存储空间已满时，腾出空间后录音就会发送。切换器会在有录音等你处理的组织旁显示数量。

录音送达后，你 Mac 上的副本会被删除；除了空间中的副本，你的 Mac 上不会留下任何内容。

要把录音从组织中取出，请在会议的菜单中选择 **Move to On this Mac**。之后它只保留在这台 Mac 上。如果某条录音在其组织中无法打开，例如因为你已退出登录，它会连同状态一起保留在 On this Mac 下，因此绝不会消失。

## 离线工作

Personal 和你所属的每个组织都在你的 Mac 上保留一份加密副本，因此无需联网也能打开。切换器会显示副本的新旧程度：“Up to date”“Syncing…”或某个时间点的“Offline, showing your copy from”。

- 你离线时所做的编辑会排队，切换器会显示有多少更改在等待。恢复联网后它们会被发送。
- 如果同一时间有人修改了同一篇笔记，两个版本都会保留：对方的在笔记中，你的在旁边标有“(conflict copy)”的笔记中。
- 如果更改完全无法发送，IndexOne 会把它们保存在 On this Mac 中，每个位置一篇笔记，并告诉你保存在哪里。

你播放过的录音会留在你的 Mac 上。要让某个位置的所有录音都可离线使用，请在选中该位置时，在 Settings › AI Models 中打开 **Keep recordings on this Mac**。

## AI 处理

每个位置在 Settings › AI Models 的 **AI in this workspace** 下都有一个 AI 设置。对于 Personal 和组织，可选项有 Ivy on this Mac、Ivy on the web、Claude Code 和 Codex（如果你设置了，还有 Local AI server）。它用于该位置的转录、笔记、Ask 和其他 AI 功能。参见 [AI 模型](/docs/ai-models/)。

组织还有 **AI processing for this organization**，这是适用于每个空间（包括新建空间）的一个设置。所有者和管理员在 Settings › Organization › General 中更改。关闭后，组织的任何内容都不会在 IndexOne 服务器上处理：使用 Ivy on the web 保存到那里的录音不会生成转录或笔记，标记会显示 **Server processing is off**。在 Mac 上处理的录音仍可正常使用。

## 组织设置

选中某个组织后，Settings › **Organization**（或空间切换器中的 **Settings** 和 **People**）会打开它的设置。各个标签页如下：

| 标签页 | 内容 |
| --- | --- |
| General | 组织名称（所有者和管理员可重命名）、AI processing 和 **Refresh access** |
| Members | 邀请、成员及其角色 |
| Spaces & access | 各个空间以及谁能打开每个空间 |
| Storage | 组织占用了多少存储空间；所有者和管理员还能看到谁上传了什么 |

组织中安装的每个插件都会增加自己的标签页。参见[插件](/docs/plugins/)。

当有人更改了你能看到的内容时，请使用 **Refresh access**。

> [!NOTE]
> 通过本地 MCP 服务器连接的 AI 应用，只有在你于 MCP 服务器设置中打开某个组织之后，才能读取该组织。在你打开之前，组织是关闭的。参见 [MCP 服务器](/docs/mcp/)。

## 旧的共享笔记怎么样了

在 3.15 之前，IndexOne 有与他人的端到端加密共享、共享链接以及自己的加密组织。这些功能已经停用。

- 之前与你共享的所有内容，以及这台 Mac 上每个旧的加密组织，都已移到 **On this Mac › Shared** 中：文件夹、笔记、会议、转录、录音和文件。IndexOne 会告诉你一次它们去了哪里，以及有多少录音无法保留（如果有的话）。
- Settings › Account 在 **Old shared links** 下列出你旧的共享链接。任何拥有这些链接的人都可以打开该笔记，直到你选择 **Stop sharing** 或链接失效。
- 旧组织中的任务仍保留在这台 Mac 上。参见[任务与提醒](/docs/tasks-and-reminders/)。
