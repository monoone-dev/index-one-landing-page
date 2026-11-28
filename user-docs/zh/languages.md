---
title: 语言与翻译
description: 选择笔记语言，翻译会议的笔记和转录，翻译实时字幕，并使用 Languages 插件及其术语表。
keywords: 语言, 翻译, 笔记语言, 第二语言, 与原文对照, 实时翻译, 转录翻译, 术语表, languages 插件, 多语言
---

无论会议使用什么语言，IndexOne 都可以用你选择的语言撰写笔记，之后还能翻译会议的笔记和转录。原文永远不会被改动。录音时也可以翻译实时字幕。Languages 插件会为每篇笔记增加第二份副本，在每场会议上增加一个语言按钮，并提供术语表。

## 笔记的语言

Settings › Notes › **Notes language** 设置 Ivy 撰写笔记所用的语言：

- **Auto — match the meeting**：整篇笔记（包括标题）使用会议中所说的语言撰写。
- 指定一种语言：无论会议说的是什么语言，每篇笔记都用该语言撰写。

这个设置无需插件即可使用。转录会保持它检测到的语言，或你在 Settings › Transcription 中设置的语言。

Settings › Notes 中还有一个 **Workspace glossary**：每行一个拼写，等号后面可以加可选的别名，这样名称在每篇笔记中都会写得一致。

## 翻译会议

任何带有笔记或转录的会议，都可以翻译成英语、波兰语、德语、西班牙语、法语、意大利语、葡萄牙语、乌克兰语、荷兰语、中文或日语。

1. 打开会议的笔记或转录。
2. 在翻译栏中选择一种语言，然后点击 **Translate**。
3. 完成后，可以通过开关在 **Original** 和各个译文之间切换。

- 译文是只读的。切换到 Original 才能编辑笔记。
- 在已翻译的转录中，**Show original** 会把原文放在每一行译文下方。
- 原文改动后，对应译文会被标为 **Outdated**。**Re-translate** 可使其更新。
- 每种语言都可以用垃圾桶按钮单独删除。
- 译文随会议一起保存，并随其文件夹一起锁定和解锁。

翻译使用你在 Settings › AI Models 中为该工作区选择的 AI，隐私设置和脱敏与笔记相同。

## 实时翻译

录音时，打开 Live transcript 面板顶部的 **Translate** 菜单并选择一种语言。每行字幕下方都会显示它的译文。选择 **Translate: Off** 可停止。

使用设备端 AI 时，实时翻译无法与实时字幕同时运行。此时 IndexOne 会说明这一点，并改为在你停止录音后翻译最终的转录。

## Languages 插件

免费的 Languages 插件可在 Mac 和网页上使用，既可用于个人，也可用于整个组织。从左侧栏的 **Plugins** 中安装；你需要先登录。参见[插件](/docs/plugins/)。

它的设置位于 Settings 的 Plugins › Languages 下：

| 设置 | 作用 |
| --- | --- |
| Notes language | 与 Settings › Notes 中的设置相同。 |
| Also write every note in | 为每篇笔记同时用另一种语言撰写第二份副本。选择 None 可关闭。 |
| Quick languages | 翻译时排在最前面的语言。 |
| Translate the transcript too | 转录的每一行都有译文，原文就在旁边。 |
| Glossary | Ivy 保持原样或按你的方式翻译的名称和术语。 |

### 针对每次录音

Record 屏幕会多出一行 **Note language**。它设置这一次录音的笔记语言，并显示你通常使用的语言。

### 在会议上

插件会在笔记上增加一个语言按钮：

- **Read in** 列出原文以及该会议拥有的每种语言，包括你的第二份副本。
- **Translate to another language…** 可稍后翻译会议。新语言会添加到该按钮中，你也可以同时翻译转录。
- **Compare with original** 并排显示译文和原文。

已翻译笔记上方的横幅会说明它是从哪种语言翻译而来。译文会跟随原文的编辑，在原文变化时更新。

### 术语表

使用 **Add term** 添加名称或术语。对每一项，可以选择保持原样（**Never translate**），或给出某种语言中要使用的词。使用了术语表的译文会显示“glossary applied”。

### 在组织中

所有者和管理员在组织设置中为整个组织设置语言：

- **Notes language** 在组织内取代成员自己的设置。成员会在自己的设置中看到“Notes in (language) — set by (organization)”。
- **Also write every note in** 为整个组织增加第二份副本。
- **Members can translate for themselves** 决定成员是否可以添加自己的译文。
- 组织可以保留自己的术语表，与你的术语表一同使用。

## 相关页面

- [录音与转录](/docs/recording/)
- [AI 模型](/docs/ai-models/)
- [脱敏](/docs/redaction/)
