---
title: 通过 MCP 连接 AI 应用
description: 通过 Mac 上的本地服务器或云端空间的令牌，让 Claude、Codex 或其他 AI 应用读取 IndexOne 的会议和笔记。
keywords: MCP, 我的代理, 本地 MCP 服务器, 远程 MCP, Claude Desktop, Claude Code, Codex, Cursor, 令牌, bearer, 读取范围, 代理访问
---

Claude、Codex、Cursor 和其他支持 MCP 的应用可以搜索和阅读你在 IndexOne 中的会议和笔记。它们无法做任何修改。Mac 上的内容使用本地服务器，云端的“个人”和组织使用令牌。

## 连接 Mac 上的应用

1. 在 Mac 应用中打开设置 › 我的代理。
2. 在**本地 MCP 服务器**下选择**启动**。新安装时服务器处于关闭状态。
3. 选择**拷贝配置**。
4. 将其粘贴到 AI 应用的 MCP 配置中，然后重新启动该应用。

> [!WARNING]
> 已连接的应用可能会把读到的内容发送给它自己的 AI 提供商。只连接你放心让其接触会议内容的应用。

拷贝的配置中，`<your-token>` 处是你自己的密钥：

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

拥有该密钥的、你 Mac 上的任何程序都能打开你的会议，请妥善保密。服务器只在你的 Mac 上监听，无法从互联网访问。它在 IndexOne 运行时工作。

如果卡片提示另一个应用占用了端口，请退出那个应用。之后 IndexOne 会自动连接。

## 选择应用可以读取什么

同一卡片上的**读取范围**有两个选项：

- **在这台 Mac 上**将应用限制在这台 Mac 上保存的内容。
- **所选位置**为每个位置提供单独的开关。

“在这台 Mac 上”和“个人”默认开启，直到你更改。组织默认关闭，需由你开启；应用只有按名称请求某个组织时才会读取它。

锁定的文件夹、笔记和会议在解锁前对应用隐藏。IndexOne 本身锁定期间，应用无法读取任何内容。参见[锁定应用和文件夹](/docs/app-lock/)。

## 将应用连接到云端位置

此方式无需 Mac 应用。服务器地址是 `https://api.index-one.io/mcp`。

1. 在[网页版](https://app.index-one.io/)中打开设置 › 我的代理，选择**新建令牌**。
2. 为令牌命名，选择它能读取哪些位置以及何时过期，然后选择**创建令牌**。
3. 拷贝 **Claude Code**、**Codex** 或 **Cursor 及其他** 的设置。令牌只显示一次。

Claude Code 的命令如下：

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

应用只能看到你能打开的空间。**更改**编辑令牌的名称和位置，**续期**更换令牌，**撤销**会立即切断所有使用它的应用。

## 在组织中允许代理

所有者和管理员决定令牌能否读取组织。打开设置 › 组织代理，使用**远程 MCP** 旁的**开启**或**关闭**。同一页面上的**最近的读取**显示谁通过代理读取了组织、使用了哪个工具以及何时读取。此设置不会改变任何人 Mac 上的本地服务器。

## 让你的代理了解 IndexOne

[代理指南](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)和[技能包](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)描述了可用工具，让你的代理知道何时向 IndexOne 查询。

如果要让 Ivy 读取其他服务，参见 [Ivy 能使用和记住什么](/docs/ivy-tools/)。
