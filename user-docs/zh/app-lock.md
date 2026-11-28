---
title: 应用锁与 Touch ID
description: 用 Touch ID 或 Mac 密码锁定 IndexOne，设置锁定时机、屏幕共享时自动锁定，并单独保护文件夹、笔记或会议。
keywords: 应用锁, touch id, mac 密码, 自动锁定, 屏幕共享, 保护, 全部锁定, 解锁, 无操作
---

IndexOne 可以在打开前要求验证 Touch ID 或 Mac 密码，并在你离开或共享屏幕时自动锁定。你还可以单独保护某个 Workspace、文件夹、笔记或会议，解锁之前，它们的内容会一直保持加密。

![隐私与安全设置页，顶部是应用锁部分](shot:settings-privacy "Settings › Privacy & Security")

## 锁定整个应用

打开 Settings › Privacy & Security › App lock。

- **Require Touch ID or your Mac password to open IndexOne** 用来开启锁定。保存这项设置前，IndexOne 会先要求验证 Touch ID 或密码，这样你不会把自己锁在打不开的应用之外。
- **Lock after** 设置锁定时机：**Immediately**（立即），或在无操作 **1 minute**、**5 minutes**（默认）、**15 minutes**、**1 hour** 后锁定。选择 **Immediately** 时，一旦你切换到其他应用或隐藏窗口，就会立刻锁定。
- **Lock when screen sharing starts**：当 IndexOne 检测到 Zoom、Teams、Meet、Webex、Slack 或其他屏幕共享应用时自动锁定。默认开启。
- 开启锁定后会出现 **Lock now**，点击即可立即锁定应用。

关闭锁定、选择更长的延迟，或关闭 **Lock when screen sharing starts**，同样需要验证 Touch ID 或密码。

开启锁定后，IndexOne 启动时处于锁定状态。锁定的应用只显示“IndexOne is locked”。选择 **Unlock**，然后使用 Touch ID 或 Mac 密码。

锁定应用时，你之前已解锁的所有受保护文件夹、笔记和会议也会一并锁定。

> [!NOTE]
> IndexOne 锁定期间，录制和已连接的应用仍会继续工作。通过本地 MCP 服务器连接的 AI 应用，仍可读取你允许它访问的 Workspace。如果不想让已连接的应用看到某些内容，请按下文对其进行保护，或在 MCP 设置中关闭它所在的 Workspace。参见 [MCP](/docs/mcp/)。

## 保护 Workspace、文件夹、笔记或会议

在 On this Mac 中，你可以单独保护某个项目：

- Workspace 或文件夹：在侧边栏它的菜单中选择 **Protect…**；
- 笔记或会议：在它的菜单中选择 **Protect…**。

此时会打开 **Protect** 侧边面板。开启 **Require Touch ID or your Mac password**。该项目（或 Workspace、文件夹里的全部内容）随即被加密，并在你解锁之前对搜索、Ivy 和已连接的应用隐藏。

**Lock again after inactivity** 设置已解锁的项目在无操作多久后重新锁定：**Never**、**1 minute**、**5 minutes**、**15 minutes** 或 **1 hour**。**Lock now** 会立即锁定。

几条规则：

- 属于某个会议的笔记，通过该会议进行保护。
- 位于已锁定文件夹内的笔记或会议，已受该文件夹的锁保护。
- 要取消保护，请打开 **Protection…** 并关闭开关。IndexOne 会请你确认，并要求验证 Touch ID 或密码。所有内容随即解密并重新可见。
- 受保护的项目在取消保护之前，不能删除或移动。

保护功能适用于 On this Mac。个人空间和组织空间存放在你的 IndexOne 账户中，改用该账户的访问规则。参见 [组织](/docs/organizations/)。

## 解锁与重新锁定

选中已锁定的项目，选择 **Unlock**，然后使用 Touch ID 或 Mac 密码。项目只在本次使用期间保持解锁。

侧边栏会显示有多少受保护的项目处于解锁状态，并提供 **Lock all**。锁定一个文件夹时，其中的所有内容也会被锁定。

当 IndexOne 检测到屏幕共享开始时，已解锁的文件夹和项目也会自动重新锁定，即使应用锁处于关闭状态。

## 与笔记的 Lock 不是一回事

编辑器中让笔记变为只读的锁是另一回事。它不会加密任何内容。要加密笔记，请按上文的方法保护它。

想了解保护在底层如何运作，请参见 [锁定模型](/docs/lock-model/)。
