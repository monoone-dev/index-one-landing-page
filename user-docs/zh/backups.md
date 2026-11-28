---
title: 备份与健康检查
description: 将这台 Mac 上的全部内容备份为纯 Markdown，在本机或新 Mac 上用 IndexOne 恢复，并检查 IndexOne 的各个部分是否正常。
keywords: 备份, 恢复, 可在 indexone 中恢复, markdown, front matter, index-one.backup, 新 mac, 健康检查, 权限, 模型, 加密数据库
---

Settings › Backups 会把你的数据完整保存为可读的纯 Markdown 文件。Settings › Health Check 让你一眼看出 IndexOne 需要的一切是否正常。

## 备份全部内容

在 Settings › Backups 中选择 **Create backup**，并选好一个文件夹。IndexOne 会在其中保存一个 `index-one.backup` 文件夹。每次备份都是一个新的带日期的文件夹，所以之前的备份不会被覆盖。

备份包含：

- **Meetings**：每条会议笔记及其完整转写文本。
- **Notes**：你的笔记和文档，保持原有的文件夹结构。
- **Images**：所有图片，并链接到使用它们的笔记。

所有内容都写成纯 `.md` 文件，带有笔记的 YAML front matter，笔记之间用 `[[wikilinks]]` 相连，因此可以用任何 Markdown 应用打开。

回收站、任务和他人与你共享的项目不包含在内。已锁定的文件夹始终不会备份，即使你在本次使用期间已将它们解锁。

备份运行时 IndexOne 会显示进度，完成后显示文件数量和保存位置，并提供 **Show in Finder**。**Your backups** 列出你之前的备份。

### 可在 IndexOne 中恢复

保持 **Restorable in IndexOne** 开启，备份就可以恢复。它会增加一个 `index-one-backup.json` 文件，记录你的 Space、项目、文件夹、笔记和会议及其转写文本。不开启时，备份只有 `.md` 文件：可以用任何应用阅读，但导入后只会找回笔记，没有你的 Workspace 结构和会议。

## 恢复备份

打开 Settings › Imports，选择 **Restore an IndexOne backup**。选择 `index-one.backup` 文件夹（会使用其中最新的备份），或其中某个带日期的文件夹。在写入任何内容之前，你会先看到将要发生的操作。

- 开启 **Restorable in IndexOne** 时生成的备份，会原样重建你的 Space、项目、文件夹和会议，每份转写文本都在原位。本机上已有的同名文件夹会被复用，因此不会产生重复。
- 其他备份会恢复到一个新的 **Restored from backup** 文件夹中：笔记放进各自的 Workspace 文件夹，会议笔记和转写文本放进 **Meetings** 文件夹，图片重新关联。你已有的内容不会被覆盖。

其他导入来源请参见 [导入与导出](/docs/imports-and-export/)。

### 迁移到新 Mac

你的资料库用保存在这台 Mac 上的密钥加密。要迁移到新 Mac，请先在旧 Mac 上开启 **Restorable in IndexOne** 创建备份，再在新 Mac 的 Settings › Imports 中恢复。在确认新 Mac 一切正常之前，请保留旧 Mac 的资料库。

如果 IndexOne 发现一个加密的资料库，但读不出它的密钥，它不会创建新密钥，这样不会有会议变得无法读取，并会说明上述步骤。

## 健康检查

Settings › Health Check 在你打开时运行，选择 **Run again** 时会再次运行。顶部的摘要会告诉你：重要的部分是否都已连接，是否有事项需要你关注，或是否有重要部分无法工作。检查结果分为 **Needs attention**、**Working** 和 **Optional**。

它会检查：

- 加密数据库及其完整性
- Ivy 引擎密钥
- 笔记使用的 AI 服务商
- 供其他应用使用的连接（[本地 MCP 服务器](/docs/mcp/)）
- 你的账户登录状态
- 麦克风权限、屏幕与系统音频录制权限，以及日历权限
- 语音转文字模型、设备端 Ivy 模型、语义搜索模型和姓名遮盖模型

已安装的插件可以添加自己的检查项；Screen recording 插件会检查它的权限。

大多数检查项都提供修复方法。缺少权限时有 **Allow** 或 **Open System Settings**，缺少模型或设置时有按钮，可直接打开对应的设置页面。如果数据库检查发现问题，它会先请你创建备份，然后才会做任何改动。
