---
title: 安装与更新
description: 下载并校验 IndexOne 的 DMG 安装包，完成安装，通过应用内更新保持最新，并把资料库完整迁移到新 Mac。
keywords: 安装, 下载, dmg, sha256, 校验和, 更新, 软件更新, intel, apple silicon, 新 mac, 迁移, 恢复, murmur
---

IndexOne 以已签名的 DMG 形式提供，从 3.8 起可在应用内自动更新。本页介绍首次安装、更新，以及迁移到新 Mac。

## 下载

从 [最新版本](https://github.com/monoone-dev/index-one-landing-page/releases/latest) 下载最新的 DMG 和 `SHA256SUMS.txt`。DMG 已由 Apple 签名并公证。

IndexOne 3.31 可在搭载 Apple Silicon（M1 或更新）、系统为 macOS 13.4 或更高版本的 Mac 上运行。

### 校验下载文件

把 DMG 和 `SHA256SUMS.txt` 放在同一个文件夹中，在该文件夹打开“终端”，运行：

```
shasum -a 256 -c SHA256SUMS.txt
```

DMG 对应的那一行必须以 `OK` 结尾。如果不是，请删除该文件并重新下载。

## 安装

1. 打开 DMG，会出现安装窗口。
2. 把 IndexOne 拖到“应用程序”。
3. 从“应用程序”中打开 IndexOne。

首次启动会显示简短的设置。你要选择语音模型和 On this Mac 使用的 AI，还可以开启 Ivy 的设备端模型。[你的第一次录音](/docs/first-recording/) 会带你走一遍。

## 更新

从 3.8 起，IndexOne 在应用内更新。你不必再手动下载每个版本。

- **Settings › About › Software update** 中有 **Check for updates**。有新版本时会提示，并附上发布说明的链接。
- **Download** 会获取更新并校验其签名。看到“Signature verified. Ready to install.”后，选择 **Install update**。
- 更新安装完成后，选择 **Restart now**，或稍后再重启。

当更新被推荐或必须安装时，IndexOne 也会告诉你。

请先完成正在进行的录音或处理。有录音或处理在运行时，IndexOne 不会安装或重启。

IndexOne 还会在启动时向 GitHub 询问一次是否有更新的版本。这个请求不会发送笔记、会议或你写的任何内容，但会带上应用名称和你运行的版本。可以在 Settings › Privacy & Security 中用 **Check for updates on launch** 关闭它。无论是否关闭，Settings › About 中的 **Check for updates** 都可以使用。

> [!NOTE]
> 如果你运行的版本早于 3.8，请手动下载一次当前的 DMG。之后的版本会在应用内提供。

### Intel Mac

从 3.19 起，IndexOne 只能在 Apple Silicon（M1 或更新）上运行。不再支持 Intel Mac。3.18.0 是最后一个能在 Intel Mac 上运行的版本，应用内更新只会向受支持的 Mac 提供新版本。

### 从 Murmur 更新

3.0 之前，IndexOne 名为 Murmur。如果你仍保留着 Murmur.app，IndexOne 会安装在它旁边，并打开同一个资料库：笔记、录音、文件夹、设置和钥匙串中的密钥都保持原样。这两个应用不能同时运行。IndexOne 启动之后，你就可以删除 Murmur.app。

较旧的资料库可能还需要进行一次 **Ivy engine migration**。需要时 IndexOne 会显示提示，这项迁移也可以在 Settings › About 中找到。

## 迁移到新 Mac

迁移哪些内容，取决于你的工作存放在哪里。

- **Personal 和组织** 存放在你的 IndexOne 账户中。在新 Mac 上登录后即可打开，并在那台 Mac 上生成新的副本。
- **On this Mac** 只存在于你之前的那台 Mac 上。请用可恢复的备份迁移它。

迁移 On this Mac：

1. 在之前的 Mac 上打开 Settings › Backups，开启 **Restorable in IndexOne** 创建备份。
2. 把 `index-one.backup` 文件夹复制到新 Mac。
3. 在新 Mac 上打开 Settings › Imports › IndexOne backup，选择该文件夹。可恢复的备份会原样重建你的空间、项目、文件夹、笔记和会议。
4. 在确认所有内容都已到位之前，请保留之前那台 Mac 的资料库。

> [!WARNING]
> 备份不包含已锁定的文件夹、回收站、任务和他人与你共享的项目。如果希望某个文件夹一起迁移，请在备份前先解除它的锁。参见 [备份](/docs/backups/)。

如果 IndexOne 发现一个加密的资料库，但读不出它的密钥（通常发生在把资料库复制到新 Mac 之后），它会拒绝创建新密钥，这样不会有会议变得无法读取。请改用上述方法，从备份中恢复。
