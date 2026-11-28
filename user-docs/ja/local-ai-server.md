---
title: Local AI server
description: Ollama、LM Studio、oMLX、llama.cpp で動かす自分のモデルに、この Mac または自分のネットワーク上で、IndexOne のノートと回答を書かせます。
keywords: local ai server, ollama, lm studio, omlx, llama.cpp, openai 互換, コンテキストの上限, api キー, キーチェーン, 接続テスト, モデルの読み込み, ネットワークサーバー
---

すでに自分のモデルを動かしているなら、IndexOne はそれを使えます。Local AI server のセクションでは、Ollama、LM Studio、oMLX、llama.cpp、またはその他の OpenAI 互換サーバーに、ノートと Ivy の回答を書かせられます。初期設定は Ivy のままです。これは上級者向けのオプションで、設定するまではオフです。

## 設定する

1. Settings › AI Models を開き、下にある **Local AI server (advanced)** を展開します。
2. サーバーの **Address** を入力します。よく使われるものは次のとおりです。

   | サーバー | アドレス |
   | --- | --- |
   | Ollama | `http://localhost:11434` |
   | LM Studio | `http://localhost:1234` |
   | oMLX | `http://localhost:8000` |

3. サーバーが求める場合は、**API key (optional)** を入力します。
4. **Model** の名前を入力するか、**Load models** を選んで、サーバーが提供するモデルから 1 つ選びます。
5. **Context allowance** を設定します。
6. **Test connection** を選び、続けて **Save** を選びます。

保存すると、セクションに **On** と表示され、**AI in this workspace** の選択肢に **Local AI server** が加わります。使いたいワークスペースごとに選んでください。[ワークスペースごとの AI](/docs/ai-models/)を参照してください。使うのをやめるには、**Turn off** を選びます。

文字起こしは、これまでどおり、この Mac 上の Whisper が行います。サーバーが書くのは、ノートと回答です。

## Context allowance

Context allowance は、モデルが一度に読めるテキストの量、つまりコンテキストウィンドウです。Ollama の `num_ctx` と同じ考え方です。最小値は 16K（16,384 トークン）で、ノートのリクエストが必ず収まるようになっています。初期値は 32K です。

- Ollama には、リクエストのたびに、設定した Context allowance が渡されます。
- ほかのサーバーでは、少なくともこの大きさのウィンドウでモデルを読み込んでください。

長いミーティングは、切り捨てられるのではなく、上限に収まるよう部分ごとに要約されます。文字起こしに残された余裕は、あなたが入力したメモや関連ノートも含めて、実際のリクエストから計算されます。サーバーが長さの上限でノートを途中で止めた場合、IndexOne はそのノートを未完了として報告し、保存しません。

## API key

API key 欄は、キーを求めるサーバー向けです。たとえば、API キーを設定した oMLX などです。キーは IndexOne の設定ではなく、Mac のキーチェーンに保管され、入力したアドレスにだけ送られます。アドレスを変えた場合は、キーを入力し直してください。**Remove key** で削除できます。

## Test connection

サーバーが応答すると、Test connection にモデルと応答時間が、たとえば「Connected · your-model answered in 850 ms」のように表示されます。問題があるときは、何が起きたかが表示されます。

| メッセージ | 対処 |
| --- | --- |
| Your local AI server didn't answer. | サーバーが動いていること、アドレスとポートが正しいことを確認してください。 |
| Your local AI server asks for an API key. | API key 欄に入力してください。 |
| Your local AI server refused the API key. | サーバーの設定からキーをコピーし、もう一度入力してください。 |
| Your local AI server doesn't have this model. | Load models を押し、サーバーが提供するモデルから選んでください。 |
| Your local AI server ran out of memory for this model. | Context allowance を下げるか、より小さいモデルを選んでください。 |
| Your local AI server redirected to another address. | リダイレクト先のアドレスを入力してください。 |
| Something answers at this address, but it isn't an Ollama or OpenAI-compatible AI server. | ポートを確認してください。 |
| Your local AI server answered with an error. | サーバー自身のウィンドウかログに、理由が表示されています。 |

## この Mac 上のサーバーとネットワーク上のサーバー

テキストがどこに送られるかは、アドレスだけで決まります。

- **この Mac 上**（`localhost`、`127.0.0.1`、`::1`）：何も Mac の外に出ません。ワークスペースの選択肢には「Nothing goes to an outside AI.」と表示されます。
- **ネットワーク上のそれ以外の場所**：IndexOne は、外部の AI と同じように扱います。このセクションには、ミーティングのテキストがそのホストに送られるという警告が表示され、保存する前に、そのホストの **Send meeting text to** にチェックを入れる必要があります。名前は先にマスキングされます。[マスキング](/docs/redaction/)を参照してください。

IndexOne が接続するのは、あなたが入力して確認したアドレスだけです。リダイレクトには従わず、環境のプロキシも使わないので、ミーティングのテキストや API キーが別のホストに届くことはありません。

> [!NOTE]
> 以前の Ollama プロバイダで書かれた古いノートには、「Ollama on this Mac」と表示されます。Local AI server のセクションは [3.17.1](/changelog/#v3.17.1) で、API キーと詳細なテストメッセージは [3.17.2](/changelog/#v3.17.2) で登場しました。
