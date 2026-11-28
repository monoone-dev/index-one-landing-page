---
title: インストールとアップデート
description: IndexOne の DMG をダウンロードして検証し、インストールして、アプリ内アップデートで最新に保ち、何も失わずに新しい Mac へ移行します。
keywords: インストール, ダウンロード, dmg, sha256, チェックサム, アップデート, ソフトウェアアップデート, intel, apple silicon, 新しい Mac, 移行, 復元, murmur
---

IndexOne は署名つきの DMG で配布され、3.8 以降はアプリの中から自分でアップデートします。このページでは、最初のインストール、アップデート、新しい Mac への移行を説明します。

## ダウンロード

最新の DMG と `SHA256SUMS.txt` を、[最新リリース](https://github.com/monoone-dev/index-one-landing-page/releases/latest)からダウンロードします。DMG は Apple による署名と公証を受けています。

IndexOne 3.31 は、macOS 13.4 以降を搭載した Apple Silicon Mac（M1 以降）で動作します。

### ダウンロードを検証する

DMG と `SHA256SUMS.txt` を同じフォルダに置き、そのフォルダでターミナルを開いて、次を実行します。

```
shasum -a 256 -c SHA256SUMS.txt
```

DMG の行は `OK` で終わっている必要があります。そうでない場合は、ファイルを削除して、もう一度ダウンロードしてください。

## インストール

1. DMG を開きます。インストーラのウィンドウが開きます。
2. IndexOne を Applications にドラッグします。
3. Applications から IndexOne を開きます。

初回起動時には、簡単なセットアップが表示されます。音声認識モデルと On this Mac 用の AI を選び、Ivy の Mac 上のモデルをオンにすることもできます。手順は[はじめての録音](/docs/first-recording/)で説明しています。

## アップデート

3.8 以降、IndexOne はアプリの中でアップデートします。リリースのたびに手作業でダウンロードする必要はありません。

- **Settings › About › Software update** に **Check for updates** があります。新しいバージョンがあると、その旨とリリースノートへのリンクが表示されます。
- **Download** でアップデートを取得し、署名を確認します。「Signature verified. Ready to install.」と表示されたら、**Install update** を選びます。
- アップデートのインストールが終わったら、**Restart now** を選びます。後で再起動してもかまいません。

アップデートが推奨されるとき、または必須のときも、IndexOne がお知らせします。

録音や処理が終わるまで待ってください。実行中は、IndexOne はインストールも再起動も行いません。

IndexOne は、起動時に 1 回、新しいバージョンがあるかを GitHub に尋ねます。このリクエストには、ノート、ミーティング、書いた内容は一切含まれませんが、アプリの名前と使っているバージョンは含まれます。オフにするには、Settings › Privacy & Security の **Check for updates on launch** を使います。Settings › About の **Check for updates** は、オンでもオフでも使えます。

> [!NOTE]
> 3.8 より古いバージョンを使っている場合は、一度だけ、現在の DMG を手作業でダウンロードしてください。それ以降のバージョンは、アプリの中に届きます。

### Intel Mac

3.19 以降、IndexOne は Apple Silicon（M1 以降）でのみ動作します。Intel Mac はサポート対象外になりました。Intel Mac で動く最後のリリースはバージョン 3.18.0 です。アプリ内アップデートは、サポート対象の Mac にだけ新しいバージョンを提供します。

### Murmur からのアップデート

IndexOne は、3.0 より前は Murmur という名前でした。Murmur.app がまだある場合、IndexOne はその隣にインストールされ、同じライブラリを開きます。ノート、録音、フォルダ、設定、キーチェーンの鍵は、そのままの場所にあります。2 つのアプリを同時に動かすことはできません。IndexOne を起動した後は、Murmur.app を削除してかまいません。

古いライブラリでは、一度だけ **Ivy engine migration** が必要になることがあります。必要なときは IndexOne が通知を表示します。この移行は Settings › About にもあります。

## 新しい Mac への移行

何が移るかは、作業がどこにあるかで変わります。

- **Personal と組織**は、IndexOne アカウント上にあります。新しい Mac でサインインすれば、そこで開け、その Mac に新しいコピーが作られます。
- **On this Mac** は、以前の Mac にだけあります。復元できるバックアップで移します。

On this Mac を移すには、次の手順で行います。

1. 以前の Mac で、Settings › Backups を開き、**Restorable in IndexOne** をオンにしてバックアップを作ります。
2. `index-one.backup` フォルダを新しい Mac にコピーします。
3. 新しい Mac で、Settings › Imports › IndexOne backup を開き、そのフォルダを選びます。復元できるバックアップなら、スペース、プロジェクト、フォルダ、ノート、ミーティングが元のとおりに再構築されます。
4. すべてが届いたことを確認するまで、以前の Mac のライブラリを残しておきます。

> [!WARNING]
> バックアップには、ロックされたフォルダ、ゴミ箱、タスク、共有されたアイテムは含まれません。フォルダを移したい場合は、バックアップの前にそのフォルダのロックを外してください。[バックアップ](/docs/backups/)を参照してください。

IndexOne が、鍵を読み取れない暗号化ライブラリを見つけた場合（ライブラリを新しい Mac にコピーした後によく起こります）、新しい鍵の作成を拒否します。そのため、読めなくなるミーティングはありません。この場合は、上の手順でバックアップから復元してください。
