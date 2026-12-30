---
title: MCPでAIアプリを接続する
description: ClaudeやCodexなどに、Macのサーバーやクラウド用トークンでIndexOneの会議とノートを読ませます。
keywords: mcp, 自分のエージェント, ローカル mcp サーバー, リモート mcp, claude desktop, claude code, codex, cursor, トークン, 読み取り範囲
---

Claude、Codex、CursorなどMCP対応のアプリは、IndexOneの会議とノートを検索して読めます。変更はできません。Macにある内容にはローカルサーバーを、クラウドの個人と組織にはトークンを使います。

## Macのアプリを接続する

1. Macアプリで 設定 › 自分のエージェント を開きます。
2. **ローカル MCP サーバー** の下の **開始** を選びます。新規インストールではサーバーはオフです。
3. **設定をコピー** を選びます。
4. AIアプリのMCP設定に貼り付け、そのアプリを再起動します。

> [!WARNING]
> 接続したアプリは、読んだ内容を自分のAIプロバイダーに送ることがあります。会議を任せられるアプリだけを接続してください。

コピーされる設定には、`<your-token>` の位置にあなたのキーが入ります。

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

このキーがあれば、Mac上のどのプログラムからでも会議を開けるため、秘密にしてください。サーバーはこのMacからの接続だけを受け付け、インターネットからは届きません。IndexOneの実行中に動作します。

カードに「ほかのアプリがポートを使っている」と表示された場合は、そのアプリを終了してください。IndexOneが自動で接続します。

## アプリが読める範囲を選ぶ

同じカードの **読み取り範囲** には、2つの選択肢があります。

- **このMac上** は、アプリをこのMacに保存した内容に限ります。
- **選んだ場所** は、場所ごとにスイッチがあります。

「このMac上」と「個人」は、変えるまでオンです。組織はオンにするまでオフで、アプリは名前を指定して求めたときだけ読みます。

ロックされたフォルダー、ノート、会議は、解除するまでアプリから見えません。IndexOne自体がロックされている間、アプリは何も読めません。[アプリとフォルダーをロックする](/docs/app-lock/)をご覧ください。

## クラウドの場所にアプリを接続する

Macアプリなしで使えます。サーバーのアドレスは `https://api.index-one.io/mcp` です。

1. [Webアプリ](https://app.index-one.io/)で 設定 › 自分のエージェント を開き、**New token** を選びます。
2. 名前を付け、読める場所と有効期限を選んで、**Create token** を選びます。
3. **Claude Code**、**Codex**、**Cursor & others** の設定をコピーします。トークンは一度だけ表示されます。

Claude Codeの場合、コマンドは次のようになります。

```bash
claude mcp add --transport http --scope user index-one https://api.index-one.io/mcp --header "Authorization: Bearer <your-token>"
```

アプリに見えるのは、あなたが開けるスペースだけです。**変更** でトークンの名前と場所を編集し、**Renew** でトークンを置き換え、**取り消す** でそのトークンを使うすべてのアプリをすぐに切断します。

## 組織でエージェントを許可する

オーナーと管理者が、トークンで組織を読めるかどうかを決めます。設定 › 組織のエージェント を開き、**リモート MCP** の横の **オンにする** か **オフにする** を使います。同じページの **最近の読み取り** には、誰がいつ、どのツールでエージェント経由で組織を読んだかが表示されます。この設定は、各メンバーのMacのローカルサーバーには影響しません。

## エージェントにIndexOneを教える

[エージェントガイド](https://github.com/monoone-dev/index-one-landing-page/blob/main/docs/use-with-your-agent.md)と[スキルパック](https://github.com/monoone-dev/index-one-landing-page/tree/main/vault-skills)には、使えるツールの説明があり、エージェントがいつIndexOneに尋ねるべきかがわかります。

逆に、Ivyにほかのサービスを読ませるには、[Ivyが使える情報と記憶](/docs/ivy-tools/)をご覧ください。
