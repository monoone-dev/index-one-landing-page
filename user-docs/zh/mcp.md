---
title: 本地 MCP 服务器与 AI 应用
description: 让 Claude 和其他 AI 应用读取你的 IndexOne 会议：你 Mac 上的只读 MCP 服务器，以及通过个人令牌访问云端空间的远程服务器。
keywords: mcp, 本地服务器, 远程 mcp, mcp 令牌, claude desktop, claude code, ai 应用, 配置, bearer token, 只读, 工作区, 组织, agent 指南, 技能包, vault skills
---

IndexOne 可以在你的 Mac 上运行一个小型服务器，让 Claude Desktop 和 Claude Code 等 AI 应用读取你的会议和笔记。它使用 MCP，即 Model Context Protocol。该服务器是只读的，只在这台 Mac 上监听，在你打开之前一直处于关闭状态。

## 这个服务器是什么

- **仅限本机。** 它监听 `127.0.0.1:8765`。互联网上无法访问它的任何内容，发往其他主机名的请求都会被拒绝。
- **只读。** AI 应用可以搜索和读取你的会议，但绝不能写入或修改。
- **由密钥保护。** 每个请求都必须带上你配置中的私钥。
- **之后会发生什么，由你连接的应用决定。** 服务器只在这台 Mac 上作答，但读取你会议的 AI 应用可能会把读到的内容发送给它自己的云端模型。只连接你愿意交托这些内容的应用。
- **遵守锁定。** 锁定文件夹中的会议对 AI 应用保持隐藏，除非你已在 IndexOne 中解锁该文件夹；当 IndexOne 本身处于锁定状态时，Personal 和你的组织的副本也无法读取。参见[锁定模型](/docs/lock-model/)。

AI 应用可以按字词或含义搜索会议、转录、笔记和导入的文档；读取会议的笔记、转录和主题；列出未完成的承诺；汇总关于某个人物或项目的一切；以及浏览你的工作区、笔记文件夹、项目和组织任务。

## 打开它

1. 打开 Settings › Connectors，找到 **Local server for Claude**。
2. 打开 **Turn on the local server**。只有它开启时，Claude Desktop 和 Claude Code 才能连接。
3. 在 **Config** 下，点击 **Copy config**。
4. 把它添加到你的 Claude 配置中，然后重启 Claude。

复制出的配置如下所示，其中占位符处会是你自己的密钥：

```json
{
  "mcpServers": {
    "index-one": {
      "type": "http",
      "url": "http://127.0.0.1:8765",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

> [!WARNING]
> 这份配置包含你本地服务器的私钥。任何拥有它的人都能读取你的会议，所以请妥善保管，切勿粘贴到工单或聊天中。

如果卡片提示有另一个应用正在占用该端口，请退出那个应用；IndexOne 会自行连接，无需重启。

## 选择 AI 应用可以读取哪些工作区

在 **Workspaces Claude can read** 下，每个工作区都有自己的开关：On this Mac（存储在这台 Mac 上的笔记和会议）、Personal 以及你的每个组织。

- On this Mac 和 Personal 默认开启，除非你关闭它们。
- **组织默认关闭**，直到你打开。
- AI 应用只有在请求中指明某个组织时，才会读取该组织。

如果某个 AI 应用在 [3.17](/changelog/#v3.17.0) 之前使用过某个组织，请重新打开该组织。

## IndexOne 启动的程序

在 IndexOne 代你启动某个程序之前，例如在 Settings › Connectors 中设置的指向 Claude Code 的新路径，它会弹出对话框，写明程序名称，请你确认。如果你选择否，就不会运行任何内容。

## 云端空间的远程 MCP

Personal 和组织空间位于网页版 IndexOne，它们有自己的只读 MCP 服务器，地址为 `https://api.index-one.io/mcp`。它无需 Mac 应用即可使用。

1. 在网页版 IndexOne 中，打开 Settings › Connectors，创建一个个人 MCP 令牌。选择它可以读取哪些组织，以及何时过期。
2. 复制令牌。它只显示一次。
3. 用该令牌把服务器添加到你的 AI 应用中。例如在 Claude Code 中：

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- 它读取你在这些空间中可以读取的会议、转录、笔记、文档、人物和承诺，从不写入。
- 你无法打开的内容，以及关闭了 AI 处理的空间，对它都不可见。
- 只有在组织的所有者和管理员允许 MCP 访问时，该组织才可读取。新组织默认关闭。
- 在 Settings › Connectors 中删除或重新生成令牌，即可立即切断某个应用的访问。

> [!WARNING]
> 任何持有该令牌的人都可以读取它所允许的内容。请自行妥善保管，切勿把它粘贴到 issue 或聊天中。

## 教你的 agent 使用 IndexOne

如果你在笔记上运行 Claude Code 或其他 agent，请把 IndexOne 仓库中的两份公开指南交给它。它们介绍了 IndexOne 的笔记约定和每个 MCP 工具，这样 agent 就会向服务器查询，而不是在文件里搜索：

- agent 指南：[use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- 技能包：[vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
