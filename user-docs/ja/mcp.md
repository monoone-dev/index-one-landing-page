---
title: ローカルMCPサーバーとAIアプリ
description: ClaudeなどのAIアプリがIndexOneの会議を読めるようにします。Mac上の読み取り専用MCPサーバーと、個人用トークンで使うクラウドスペース向けのリモートサーバーがあります。
keywords: mcp, ローカルサーバー, リモートmcp, mcpトークン, claude desktop, claude code, aiアプリ, 設定, bearerトークン, 読み取り専用, ワークスペース, 組織, エージェントガイド, スキルパック, vaultスキル
---

IndexOneは、Mac上で小さなサーバーを動かし、Claude DesktopやClaude CodeなどのAIアプリから会議とノートを読めるようにできます。使うのはMCP（Model Context Protocol）です。このサーバーは読み取り専用で、このMacだけで待ち受け、オンにするまでは停止しています。

## サーバーとは

- **ローカル専用。** `127.0.0.1:8765` で待ち受けます。インターネットからは到達できず、ほかのホスト名宛てのリクエストは拒否されます。
- **読み取り専用。** AIアプリは、会議を検索して読むことはできますが、書き込んだり変更したりすることはできません。
- **キーで保護。** すべてのリクエストに、設定内のプライベートキーが必要です。
- **その先は接続したアプリ次第。** サーバーはこのMacの中でだけ応答しますが、会議を読んだAIアプリは、読んだ内容を自分のクラウドのモデルに送ることがあります。その内容を任せられるアプリだけを接続してください。
- **ロックを尊重。** ロックされたフォルダの会議は、IndexOneでそのフォルダのロックを解除しない限り、AIアプリから見えません。また、IndexOne自体がロックされている間は、Personal と組織のコピーも読み取れません。[ロックのしくみ](/docs/lock-model/)をご覧ください。

AIアプリは、会議、文字起こし、ノート、インポートしたドキュメントを、言葉または意味で検索できます。また、会議のノート、文字起こし、トピックを読み、未完了のコミットメントを一覧し、人物やプロジェクトに関するすべての情報をまとめた要約を作り、ワークスペース、ノートフォルダ、プロジェクト、組織のタスクを閲覧できます。

## オンにする

1. Settings › Connectors を開き、**Local server for Claude** を探します。
2. **Turn on the local server** をオンにします。Claude DesktopとClaude Codeは、これがオンの間だけ接続できます。
3. **Config** の下で、**Copy config** を選びます。
4. Claudeの設定に追加して、Claudeを再起動します。

コピーされる設定は次のようになります。プレースホルダーの部分には、あなた自身のキーが入ります。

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
> この設定には、ローカルサーバーのプライベートキーが含まれています。キーを持っている人は誰でも会議を読めるため、他人に教えず、Issueやチャットに貼り付けないでください。

カードに別のアプリがポートを使っていると表示された場合は、そのアプリを終了してください。IndexOneが自動的に接続するので、再起動は不要です。

## AIアプリが読めるワークスペースを選ぶ

**Workspaces Claude can read** の下には、ワークスペースごとにスイッチがあります。On this Mac（このMacに保存されたノートと会議）、Personal、そして所属する各組織です。

- On this Mac と Personal は、オフにしない限りオンです。
- **組織はオフ** で、オンにするまでは読み取れません。
- AIアプリが組織を読めるのは、リクエストでその組織を指定した場合だけです。

[3.17](/changelog/#v3.17.0)より前にAIアプリが組織を使っていた場合は、その組織をもう一度オンにしてください。

## IndexOneが起動するプログラム

IndexOneがあなたの代わりにプログラムを起動する前（たとえば、Settings › Connectors で設定したClaude Codeの新しいパスなど）には、そのプログラム名を示すダイアログで確認を求めます。「いいえ」を選ぶと、何も実行されません。

## クラウドスペース向けのリモートMCP

Personal と組織のスペースはWeb版IndexOne上にあり、`https://api.index-one.io/mcp` に専用の読み取り専用MCPサーバーがあります。Macアプリがなくても使えます。

1. Web版IndexOneで Settings › Connectors を開き、個人用のMCPトークンを作成します。読み取れる組織と有効期限を選びます。
2. トークンをコピーします。トークンは一度しか表示されません。
3. トークンを使って、AIアプリにサーバーを追加します。たとえばClaude Codeでは次のようにします。

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

- それらのスペースであなたが読める会議、文字起こし、ノート、ドキュメント、人物、コミットメントを読み取り、書き込むことはありません。
- あなたが開けないコンテンツと、AIの処理がオフになっているスペースは、サーバーからは見えません。
- 組織を読み取れるのは、その組織のオーナーと管理者がMCPアクセスを許可している間だけです。新しい組織では、オフになっています。
- Settings › Connectors でトークンを削除または再生成すると、そのアプリの接続をすぐに断てます。

> [!WARNING]
> トークンを持っている人は誰でも、そのトークンが許可するコンテンツを読めます。他人に教えず、Issueやチャットに貼り付けないでください。

## エージェントにIndexOneを教える

ノートに対してClaude Codeなどのエージェントを動かす場合は、IndexOneのリポジトリにある2つの公開ガイドをエージェントに渡してください。IndexOneのノートの規約とすべてのMCPツールが説明されているため、エージェントはファイルを探し回る代わりにサーバーに問い合わせます。

- エージェントガイド：[use-with-your-agent.md](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)
- スキルパック：[vault-skills](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)
