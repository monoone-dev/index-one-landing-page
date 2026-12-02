---
title: インポートとエクスポート
description: Notion、Obsidian、Apple Notes、Markdownからノートを取り込み、文字起こしや動画をインポートし、Webとフォルダをやり取りし、MarkdownやPDFで書き出せます。
keywords: インポート, 文字起こし, 動画, mp4, mov, teams, zoom, google meet, vtt, srt, notion, obsidian, apple notes, markdown, バックアップ, 復元, web版indexone, indexone.tar, エクスポート, pdf, 移行
---

Settings › Imports では、ほかのアプリからノートを取り込んだり、MacとWeb版IndexOneの間でフォルダを移したりできます。会議は、MarkdownまたはPDFとしてアプリの外に書き出すこともできます。

![IndexOne on the web セクションと Import from another app セクションがあり、Notion が選ばれた Settings › Imports](shot:settings-imports "Settings › Imports")

## ほかのアプリからインポートする

ほかのアプリからのインポートは、すべてMac上で実行されます。何もアップロードされません。左側でソースを選びます。

| ソース | 操作 |
| --- | --- |
| Notion | Notionで Settings › Workspace › General › Export all workspace content を開き、形式は **Markdown & CSV**、**Create folders for subpages** をオンにします。そのあと、Notionからメールで届いたアーカイブには **Choose export .zip…** を、展開済みのフォルダには **Choose unpacked folder…** を選びます。 |
| Obsidian | Vaultのフォルダを選びます。`[[wikilinks]]` とフロントマターは、IndexOneがすでに使っている形式なので、書き換えられません。`.obsidian` の設定と `.trash` はスキップされます。 |
| Apple Notes | **Read my Notes** を選びます。メモアプリにはエクスポート機能がないため、IndexOneがアプリに直接問い合わせます。初回は、macOSが許可を求めます。 |
| Markdown files | `.md` ファイルが入った任意のフォルダを選びます。サブフォルダを含め、中のすべての `.md` ファイルがノートになります。ノートからリンクされているPNGとWebPの画像も一緒に取り込まれます。 |
| Meeting transcript | 以下をご覧ください。 |
| IndexOne backup | Settings › Backups で作成したバックアップを復元します。以下をご覧ください。 |

### インポート前の確認

どのインポートも、何かを書き込む前に計画が立てられます。**What this will do** には、新しく作られるノートの数、**already here — will update** にあたる既存ノートの数、取り込まれる添付ファイルが表示されます。ノートの保存先は **Import into** で選びます。元のフォルダ構造をそのまま保つには **Mirror the source tree** をオンにします。そのあと **Import**（バックアップの場合は **Restore**）を選びます。

インポートをもう一度実行しても、何も重複しません。すでにインポート済みのノートは更新されます。インポートを途中で止めても、それまでに取り込んだ分は残り、もう一度実行すると残りが取り込まれます。IndexOneは、ロックされたフォルダには書き込みません。先にロックを解除してください。

インポートしたノートは通常のノートです。フォルダに整理でき、検索やリンクができ、Ivyが読める対象にもなります。

### 会議の文字起こしをインポートする

録音はないが文字起こしはある場合、IndexOneはそれを会議に変換できます。Teams、Zoom、Google Meetから書き出した文字起こし、字幕ファイル（`.vtt` または `.srt`）、プレーンテキストを読み込めます。

1. Settings › Imports で、文字起こしのインポートを選び、ファイルを指定します。
2. 会議の日付を入力します。入力されていない場合は、IndexOneが欄の下にエラーを表示します。
3. フォルダを選ぶか、会議をどのフォルダにも入れないままにします。

IndexOneは、タイムスタンプと話者付きの新しい会議を開き、そのあとノートを書きます。

### IndexOneのバックアップを復元する

`index-one.backup` フォルダを選ぶか（中にある最新のバックアップが使われます）、その中の日付付きフォルダを1つ選びます。

- **Restorable in IndexOne** をオンにして作成したバックアップは、スペース、プロジェクト、フォルダ、ノート、会議を、元のとおりに再構築します。同じ名前のフォルダがすでにある場合はそれが再利用されるため、重複はしません。
- それ以外のバックアップは、ノートを新しい **Restored from backup** フォルダに戻します。会議ノートと文字起こしは **Meetings** フォルダに入り、画像は再び添付されます。すでにあるものが上書きされることはありません。

On this Mac を新しいMacに移すときにも、この方法を使います。[インストールとアップデート](/docs/install-and-updates/#moving-to-a-new-mac)と[バックアップ](/docs/backups/)をご覧ください。

## 動画をインポートする

MacとWebでは、MP4またはMOVの動画が、文字起こし、要約、動画全体から撮ったスクリーンショットを含むノートになります。スクリーンショットを選ぶと、プレーヤーがその場面に移動します。

- **Macでは**、動画を会議の一覧にドロップします。On this Mac では、IndexOneは動画をMac上で処理します。Claude CodeやCodexに映像を見せるかどうかは、動画ごとに選びます。IndexOneはフレームを2回に分けて読み取り、映像に焼き込まれた字幕は無視して、最大45枚のスクリーンショットをノートに配置します。
- **Webでは**、インポートボタンを使うか、ファイルをドロップするか、開いているノートに取り込みます。動画はあなたのスペースにアップロードされ、IndexOneのサーバーで処理されます。処理が終わるまで、どの画面にも処理状況のドックが表示されます。

[Study notes](/docs/plugins/) プラグインをオンにすると、動画を、章、復習用の質問、図を含む学習ノートにすることもできます。

## Web版IndexOne

**IndexOne on the web** セクションでは、Macと app.index-one.io の間でフォルダを移せます。

### Web版IndexOneにコピーする

1. **Export for the web…** を選び、コピーするフォルダを選びます。
2. **Save file…** を選びます。IndexOneは、それらを1つの `.indexone.tar` ファイルとして保存します。すべてのデータはMacにも残ります。
3. app.index-one.io で Settings › Imports を開き、**Import from IndexOne desktop** を選んで、ファイルを指定します。

このファイルには、履歴付きのノートと、文字起こしとAIノート付きの会議が含まれます。音声と画面録画はMacに残り、タスク、プロジェクト、Ivyの記憶は含まれません。

### Web版IndexOneからインポートする

1. app.index-one.io からエクスポートをダウンロードします。
2. Settings › Imports の **Import from IndexOne on the web** で **Choose file…** を選び、ファイルを開きます。
3. IndexOneはファイル全体をチェックし、各スペースの内容と、そのうちすでに手元にある量を表示します。スペースごとに、新しいフォルダか既存のフォルダを選びます。
4. 各スペースは、Mac上のフォルダになります。すでにインポート済みの項目はスキップされます。

インポートされるのは、ノート、文字起こしとAIノート付きの会議、アップロードしたドキュメントです。Web側に音声が残っている場合は、音声も一緒に取り込まれます。IndexOneは、破損したファイルや改ざんされたファイルを、何かを書き込む前に拒否します。ロックされたフォルダにはインポートできません。

## 会議やノートをエクスポートする

会議は、単独でIndexOneの外に書き出せます。会議の **More** メニューから次を選べます。

- **Copy Markdown**：ノートをクリップボードにコピーします。
- **Save Markdown…**：`.md` ファイルとして保存します。
- **Save as PDF**：PDFとして保存します。

ノートをまとめて書き出すには、バックアップを作成します。バックアップでは、ノート、会議ノート、文字起こしが、指定したフォルダにプレーンな `.md` ファイルとして書き込まれます。[バックアップ](/docs/backups/)をご覧ください。
