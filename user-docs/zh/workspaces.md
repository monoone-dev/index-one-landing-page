---
title: Workspace 与文件夹
description: On this Mac 的组织方式：空间切换器、Inbox、Workspaces 树、Browse 菜单、手动或按规则归档、回收站，以及锁定。
keywords: workspace, 文件夹, 侧边栏, inbox, browse, 空间切换器, smart organize, 自动归档, 回收站, 锁定, 保护
---

On this Mac 把你录制和撰写的一切，放在由 Workspace 和文件夹组成的同一棵树中。本页介绍侧边栏、项目如何归档、回收站，以及如何锁定 Workspace。

![侧边栏：空间切换器设为 On this Mac，Inbox 中有三个会议，Workspaces 树中有 Product、Engineering、Clients 和一个已锁定的 Workspace](shot:hero-spaces "On this Mac 的侧边栏")

## 空间切换器

侧边栏上方的菜单显示你当前工作的位置：**On this Mac**、**Personal** 或你的某个组织。点击它打开面板。面板中显示当前位置及一行简短说明，告诉你它的笔记存放在哪里，还有可以切换到的其他位置，登录后还有 **New organization** 和 **Join organization**。未登录时，它会提供 **Sign in to open your workspaces**。

本页讲的是 On this Mac。Personal 和组织有各自的空间和文件夹：参见 [组织与 Personal](/docs/organizations/)。

## 侧边栏

- **Inbox** 存放你尚未归档的内容，例如新的录音。把项目拖到 Inbox 上即可取消归档。
- **Workspaces** 是你的树。Workspace 包含文件夹，文件夹里还可以有文件夹。文件夹把你的录音、笔记、任务和项目并排存放，所以会议的笔记就放在它所属工作的旁边。用 Workspaces 旁边的 **+** 创建 Workspace 或文件夹。
- 图标按类型着色，因此很容易区分空间、会议和笔记。
- 底部：**Capture** 打开 Record 界面，笔记按钮创建 **Quick note**，**+** 创建新笔记、项目或提醒。当有一些受保护的项目处于解锁状态时，底部会显示数量，并提供 **Lock all**。登录后，那里还有一张卡片显示你的套餐限额；参见 [套餐与计费](/docs/plans-and-billing/)。

最左侧的窄栏顶部有 **Search**（`⌘K`）、**Smart organize** 和 **Browse**，底部有 **Ask Ivy**、**Plugins**、**Send feedback**、**Settings** 和你的账户。折叠侧边栏后，Capture 和 Quick note 会移到窄栏中。

## Browse 菜单

**Browse** 按类型列出所有文件夹中的全部内容：

| 分组 | 项目 |
| --- | --- |
| Work | Meetings、Processing queue、Notes、Tasks、Projects、Reminders |
| Intelligence | Ivy |
| Insights | Analytics、Graph、People |
| Storage | Trash |

## 归档

把项目拖到它应该在的位置，或使用它菜单中的 **Move…**。

**Smart organize**（在窄栏中）会根据你用自己的话写下的指令，重新整理整个资料库。它先规划改动，包括创建、重命名和移动文件夹、Workspace 和项目，并在预览中显示每一步。只有你接受的部分才会应用，**Undo reorganization** 可以恢复原状。计划绝不会删除项目。如果你为 On this Mac 选的 AI 是 Claude Code 或 Codex，Smart organize 会先一次性请求许可，才会把标题、标签和文件夹名称发给它。

应用计划之后，它的文件夹会成为新项目的规则。Settings › Notes 中的 **Automatic filing** 会归档尚无文件夹的新笔记和录音：

- **Filing**：**Off**、**Trial**（显示它本来会怎样归档，但不移动任何内容）或 **On**。
- **When the rules can't place an item**：**Rules only** 把项目留在原处，不会向任何地方发送内容。**Rules, then ask the model** 会询问你的 AI 该项目应归到哪里。

你自己放进文件夹的任何内容，绝不会被移动。

## 回收站

删除的项目会先进入 Browse › **Trash**。**Restore** 可以放回一项，**Delete for good** 会将其删除，**Empty Trash** 会删除全部。项目默认保留 30 天；你可以选择 7、14、30、60 或 90 天。已锁定文件夹中的项目，只有在你解锁后才能查看或恢复。

## 锁定 Workspace

在 Workspace、文件夹、笔记或会议上选择 **Protect…**，用 Touch ID 或 Mac 密码锁定它。其中的所有内容都会被加密，并在你解锁之前对搜索、Ivy 和已连接的应用隐藏。已锁定的 Workspace 在侧边栏中只显示名称，因为解锁时需要这个名称：不显示数量，也不显示项目。已锁定的文件夹始终保留在这台 Mac 上。

已解锁的项目会在一段无操作时间后重新锁定，也可以用 **Lock all** 一次全部锁定。参见 [锁定保护什么](/docs/lock-model/) 和 [应用锁](/docs/app-lock/)。

## 旧的共享笔记

如果你用过早期版本的端到端加密共享，那么与你共享的一切内容，以及这台 Mac 上每个旧的加密组织，都在 **On this Mac › Shared** 中。参见 [组织与 Personal](/docs/organizations/#what-happened-to-old-shared-notes)。
