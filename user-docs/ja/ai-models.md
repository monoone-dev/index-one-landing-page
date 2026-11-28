---
title: ワークスペースごとのAI
description: 設定 › AI Models で、ワークスペースごとにAIを1つ選べます。Mac上のIvy、Web版Ivy、Claude Code、Codex、自分のローカルAIサーバーから選択します。
keywords: AIモデル, このワークスペースのAI, Mac上のIvy, Web版Ivy, claude code, codex, ローカルAIサーバー, whisper, 文字起こし, Ivyのダウンロード, 組織のAI処理
---

IndexOneでは、ワークスペースごとにAIの設定が1つあります。この選択によって、そのワークスペース内のすべての文字起こし、ノート、Ivyの回答を誰が作るかが決まります。設定は Settings › AI Models で行います。

## ワークスペースごとに1つ選ぶ

Settings › AI Models の先頭には **AI in this workspace** があります。その下の説明に、設定の対象となるワークスペースが表示されます（たとえば「Applies only to On this Mac.」）。ほかのワークスペースを設定するには、スペース切り替えで切り替えます。On this Mac、Personal、そして各組織が、それぞれ別の選択を持ちます。

この選択は、文字起こし、ノート、Ask Ivy、人物とトピック、事実、翻訳、会議中のアシスタントに使われます。

![On this Mac に Ivy on this Mac が選ばれた AI Models 設定ページ。Ivy on this Mac のダウンロード行と、閉じたLocal AI serverセクションが見える](shot:settings-models "On this Mac の Settings › AI Models")

## 選択肢と、テキストの送り先

各選択肢には、処理が行われる場所を示すバッジが付いています。

| 選択肢 | 利用できる場所 | 動作 |
| --- | --- | --- |
| Ivy on this Mac | すべてのワークスペース | このMac上で処理します。On this Mac では、外部のAIには何も送られません。Personal または組織では、録音、文字起こし、ノートがそのワークスペースに保存されますが、外部のAIは使われません。 |
| Ivy on the web | Personal と組織 | 録音がIndexOneのサーバーに送られ、サーバーが文字起こし、ノート、回答を作ります。 |
| Claude Code | すべてのワークスペース | 文字起こしはこのMac上で行います。ノートと回答はClaude Codeに送られ、その前に秘匿処理されます。 |
| Codex | すべてのワークスペース | 文字起こしはこのMac上で行います。ノートと回答はCodexに送られ、その前に秘匿処理されます。 |
| Local AI server | すべてのワークスペース（設定後） | 文字起こしはこのMac上で行います。ご自分で動かしているモデルがノートと回答を書きます。[ローカルAIサーバー](/docs/local-ai-server/)をご覧ください。 |

デフォルトは Ivy on this Mac です。Personal または組織では、Ivyを動かすのに十分なメモリがないMacは、代わりに Ivy on the web から始まります。

Claude Code と Codex は、Settings › Connectors の **AI connections** で一度設定すれば、どのワークスペースでも選べます。まだ準備ができていない選択肢には **Needs setup** と表示されます。最初のリクエストがこのMacから出る前に、IndexOneが一度だけ許可を求めます。また、すべてのリクエストは事前に秘匿処理されます。詳しくは[秘匿処理](/docs/redaction/)と[Macから出ていくもの](/docs/data-flow/)をご覧ください。

- **Claude Code** は、Macにインストールされた Claude のコマンドラインツールを使います。Connectors で別の Claude バイナリを指定することもできます。新しいプログラムを使う前に、IndexOneが確認を求めます。
- **Codex** は、インストール済みの Codex コマンドラインツールを使います。カードにセットアップが必要と表示されている場合は、ターミナルで `codex login` を実行してください。各リクエストは一時的なもので、Codexのツール、ワークスペースの読み取り、Web検索、コネクタは無効になっています。

> [!NOTE]
> Ollama、Anthropic API、AIゲートウェイ、Parakeetによる文字起こしは、[3.15](/changelog/#v3.15.0)で個別のプロバイダーとしては廃止されました。Ollamaなどのサーバーは、[3.17.1](/changelog/#v3.17.1)でLocal AI serverセクションを通じて復活しました。廃止されたプロバイダーを使っていたワークスペースは、現在は Ivy on this Mac を使っており、その旨がIndexOneから一度だけ通知されます。

## Ivyをダウンロードする

Ivy on this Mac を使うには、Mac上にモデルが必要です。アプリにはモデルが含まれていません。ワークスペースの選択肢の下にある **Ivy on this Mac** の行に、状態が表示されます。

- **Not downloaded**。サイズと **Download** ボタンが表示されます。
- ダウンロード中は進行状況バーが表示されます。
- **Ready**。モデルが配置されると、ディスク上のサイズとともに表示されます。
- 実行できないMacでは「This Mac doesn't have enough memory for Ivy.」と表示されます。

Ivyの準備ができると、同じ行に、ノートと回答に使うモデルの名前、量子化、コンテキストウィンドウも表示されます。ダウンロード後は、ネットワークをオフにしても Ivy on this Mac は動作します。

## Whisperによる文字起こし

ワークスペースがこのMac上で文字起こしを行う場合（Ivy on the web 以外のすべての選択肢）、音声はMac上のWhisperが文字起こしします。文字起こしの言語とモデルは Settings › Transcription で選びます。モデルは一度ダウンロードすれば、すべての録音で使い回されます。**Custom model file** で、ご自身のWhisperモデルファイルを指定することもできます。

Ivy on the web の場合は、代わりにIndexOneのサーバーが文字起こしを行います。

## 組織でのAI処理

組織には、新しいものも含めてすべてのスペースに共通の **AI processing** 設定が1つあります。オーナーと管理者が Settings › Organization › General で変更します。

組織がIndexOneサーバーでの処理をオフにした場合：

- Ivy on the web には「Turned off by your organization」と表示され、選べなくなります。
- Ivy on the web を使っていたワークスペースは Ivy on this Mac に切り替わり、その旨が一度だけ通知されます。
- サーバーで処理されるスペースに保存された録音は、オーナーまたは管理者が処理を再びオンにするまで、文字起こしもノートも作られません。

組織のその他の設定については、[組織](/docs/organizations/)をご覧ください。
