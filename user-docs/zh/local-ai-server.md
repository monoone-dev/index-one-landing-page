---
title: Local AI server
description: 让你自己在 Ollama、LM Studio、oMLX 或 llama.cpp 中运行的模型，在这台 Mac 或你的局域网上为 IndexOne 撰写笔记和回答。
keywords: local ai server, ollama, lm studio, omlx, llama.cpp, 兼容 openai, 上下文额度, api 密钥, 钥匙串, 测试连接, 加载模型, 网络服务器
---

如果你已经在运行自己的模型，IndexOne 可以使用它们。通过 Local AI server 部分，Ollama、LM Studio、oMLX、llama.cpp 或其他兼容 OpenAI 的服务器，都可以撰写你的笔记和 Ivy 的回答。默认仍然是 Ivy；这是一个高级选项，在你设置之前保持关闭。

## 设置

1. 打开 Settings › AI Models，展开底部的 **Local AI server (advanced)**。
2. 输入服务器的 **Address**。常见的地址如下：

   | 服务器 | 地址 |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. 如果你的服务器需要，请输入它的 **API key (optional)**。
4. 输入 **Model** 名称，或选择 **Load models**，再从服务器提供的模型中选一个。
5. 设置 **Context allowance**。
6. 选择 **Test connection**，然后选择 **Save**。

保存后，该部分会显示 **On**，**Local AI server** 也会成为 **AI in this workspace** 中的又一个选项。请在你想使用它的每个 Workspace 中选择它；参见 [每个 Workspace 的 AI](/docs/ai-models/)。要停止使用，请选择 **Turn off**。

转写仍然在这台 Mac 上用 Whisper 进行。服务器负责撰写笔记和回答。

## 上下文额度

上下文额度是模型一次能读取的文本量，也就是它的上下文窗口，与 Ollama 的 `num_ctx` 是同一个概念。最小值为 16K（16,384 个 token），这样笔记请求总能放得下；默认值为 32K。

- Ollama 会在每次请求时收到你的上下文额度。
- 对其他服务器，请用至少这么大的窗口加载模型。

较长的会议会分段浓缩以适应这个额度，而不是被截断。留给转写文本的空间，是根据实际请求计算的，其中包括你输入的笔记和相关笔记。如果服务器因达到长度上限而中断了笔记，IndexOne 会把该笔记报告为不完整，并且不保存。

## API 密钥

API key 字段适用于要求密钥的服务器，例如设置了 API 密钥的 oMLX。密钥保存在你 Mac 的钥匙串中，绝不放在 IndexOne 的设置里，并且只发送到你输入的地址。如果你更改了地址，请重新输入密钥。**Remove key** 会删除它。

## 测试连接

服务器有响应时，Test connection 会显示模型和响应时间，例如“Connected · your-model answered in 850 ms”。出现问题时，它会说明发生了什么：

| 消息 | 怎么办 |
| --- | --- |
| Your local AI server didn't answer. | 检查它是否正在运行，以及地址和端口是否正确。 |
| Your local AI server asks for an API key. | 在 API key 字段中输入。 |
| Your local AI server refused the API key. | 从服务器的设置中复制密钥，再重新输入。 |
| Your local AI server doesn't have this model. | 点击 Load models，并选择它提供的模型。 |
| Your local AI server ran out of memory for this model. | 调低上下文额度，或选择较小的模型。 |
| Your local AI server redirected to another address. | 输入它重定向到的地址。 |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | 检查端口。 |
| Your local AI server answered with an error. | 它自己的窗口或日志会说明原因。 |

## 这台 Mac 上的服务器或你网络上的服务器

你的文本发往哪里，只取决于地址。

- **在这台 Mac 上**（`localhost`、`127.0.0.1` 或 `::1`）：任何内容都不会离开你的 Mac。Workspace 的选项会显示“Nothing goes to an outside AI.”
- **网络上的其他任何位置**：IndexOne 会把它当作外部 AI。该部分会警告会议文本将发送到那台主机，你必须勾选 **Send meeting text to** 那台主机，才能保存。姓名会先被遮盖；参见 [遮盖](/docs/redaction/)。

IndexOne 只联系你输入并确认的地址。它不会跟随重定向，也不使用你环境中的代理，所以会议文本和 API 密钥绝不会到达其他主机。

> [!NOTE]
> 用之前的 Ollama 提供方撰写的旧笔记，会标注为“Ollama on this Mac”。Local AI server 部分随 [3.17.1](/changelog/#v3.17.1) 推出；API 密钥和详细的测试消息随 [3.17.2](/changelog/#v3.17.2) 推出。
