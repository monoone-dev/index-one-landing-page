---
title: 設定ガイド
description: IndexOneの設定の各セクションを、サイドバーに表示される順に紹介します。それぞれの内容と、詳しい説明へのリンクをまとめています。
keywords: 設定, 環境設定, プランと利用状況, 請求と席, アカウントの削除, 外観, ウィンドウの透明度, surface, オーディオ, 文字起こし, ストレージ, ノート, aiモデル, ivy, コネクタ, アカウント, プライバシー, インポート, バックアップ, ヘルスチェック, 開発者, フィードバック, 情報
---

設定はアプリの上に開き、左のサイドバーにセクションが並びます。サイドバー上部の **Search** ボックスで、設定を名前から探せます。このページでは、サイドバーに表示される順にセクションを説明します。

## GeneralとAppearance

- **General**：**Run setup again** で、初回起動時のセットアップをもう一度開きます。現在の設定は保持され、あらかじめ入力された状態になります。
- **Appearance**：**App language**（デフォルトは System。変更するとウィンドウが再読み込みされます）、**Light & dark**（Light、Dark、System）、**Window transparency**、**Accent color**（デフォルトは Blue。Warm orange、Teal、Green、Orange、Pink も選べます）、ノートエディタの **Formatting toolbar** の位置（**Top bar** または **Dock**）です。

IndexOneの外観は、MacでもWebでも、Surface という1つだけです。以前の Studio、Paper、Minimalist の外観は、[3.16](/changelog/#v3.16.0)で廃止されました。Macのウィンドウは、サイドバーの部分が透けて見えます。Window transparency は、すりガラスの向こうにデスクトップがどのくらい透けて見えるかを設定します。0%が最もすりガラスの度合いが強い状態です。macOSで「透明度を下げる」がオンになっている場合、ウィンドウは不透明になります。

## Capture

- **Audio & Capture**：マイク、**Capture system audio**、**Smart speech detection**、**Keep high-fidelity masters**、**Split "Others" into individual speakers**、**Recognise speakers across meetings**、**Remove speaker echo from recordings**、**Voice trigger** です。[録音](/docs/recording/)をご覧ください。
- **Transcription**：文字起こしの言語（Auto-detect または固定の言語）、Whisperモデル（このMac上で動作し、一度だけダウンロードされます）、任意の **Custom model file** です。
- **Storage**：このMacで録音が使っているディスク容量、容量の上限、古い録音の自動削除、**Free up space now**、復旧できる録音です。[ストレージ](/docs/storage/)をご覧ください。

## Notes & AI

- **Notes**：会議ノートの書き方と整理の仕方です。**Summary style** と独自のテンプレート、**Your typed notes** の扱い、ノートの言語、**Workspace glossary**、**Flag potentially unsupported claims**、**Automatic filing** があります。[ノート](/docs/notes/)をご覧ください。
- **AI Models**：各ワークスペースで、誰が文字起こし、ノート、回答を作るか。Ivy on this Mac のダウンロードと、Local AI server。[ワークスペースごとのAI](/docs/ai-models/)と[ローカルAIサーバー](/docs/local-ai-server/)をご覧ください。
- **Ivy**：アシスタントの動作と、記憶する内容です。会議中の音声アシスタントとプロアクティブなヒント、ノートアシスタント、会議をまたぐ記憶、検索インデックス、週次のVault監査、端末内のIvyをメモリに保持する時間があります。[Ivy](/docs/ivy/)をご覧ください。
- **Connectors**：Ivyが使えるツール（Web検索、Jira、Slack、Notion、ClickUp。許可するまですべてオフ）、Claude CodeとCodex用の **AI connections**、そして **Local server for Claude** です。[Ivyにできること](/docs/ivy-tools/)と[ローカルMCPサーバー](/docs/mcp/)をご覧ください。

## Plugins

このグループは、作業中の場所で、設定を持つプラグイン（**Screen recording**、**Languages**、**Study notes** など）がオンになっているときだけ表示されます。各プラグインの設定は、ここのセクションになります。プラグインのインストールと削除は、Plugins画面で行います。[プラグイン](/docs/plugins/)をご覧ください。

## Organization

- **Plan and usage** と **Billing and seats**：プラン、その利用枠をどれだけ使ったか、組織の席数が表示されます。プランの購入と変更はWebアプリで行います。[プランと課金](/docs/plans-and-billing/)をご覧ください。
- **Account**：サインアウト中は、サインインフォームそのものです。サインイン中は、サインインしているアカウントと **Sign out** が表示されます。廃止された共有機能の **Old shared links** もここに一覧され、停止できます。アカウントを削除するには、Web版IndexOneにサインインし、Settings › Account で **Delete account** を選びます。
- **Organization**：スペース切り替えで組織を選んでいるときに表示されます。General（名前、AI processing、アクセス）、Members、Spaces & access、Storage のタブと、組織にインストールした各プラグインのタブがあります。[組織](/docs/organizations/)をご覧ください。

## Privacy & Data

- **Cloud storage**：サインイン中に表示されます。すべてのスペースと組織を通じて、IndexOneアカウントに録音またはアップロードしたすべてのものです。[ストレージ](/docs/storage/)をご覧ください。
- **Privacy & Security**：**App lock**、テキストが外に出る前に削除されるもの（名前のマスクを含む）、クラウド処理への同意、ノート内の画像、ロックされたフォルダ、アップデートの確認、**Send anonymous usage statistics** です。[アプリロック](/docs/app-lock/)、[秘匿処理](/docs/redaction/)、[Macから出ていくもの](/docs/data-flow/)をご覧ください。
- **Imports**：Notion、Obsidian、Markdownファイル、Apple Notesからノートを取り込み、IndexOneのバックアップを復元し、Web版IndexOneとフォルダをやり取りします。[インポートとエクスポート](/docs/imports-and-export/)をご覧ください。
- **Backups**：すべてをプレーンなMarkdownとして保存します。IndexOneで復元できます。[バックアップとヘルスチェック](/docs/backups/)をご覧ください。
- **Health Check**：IndexOneに必要なものがすべて動作しているかを確認します。[バックアップとヘルスチェック](/docs/backups/#health-check)をご覧ください。
- **Developer**：開発者モードとアプリのログです。[開発者モードと診断](/docs/diagnostics/)をご覧ください。

## Help

- **Feedback**：報告したバグや送ったアイデアと、そのステータス、チームからの返信です。[フィードバックを送る](/docs/feedback/)をご覧ください。
- **About**：使用中のバージョン、**Check for updates** とアップデートのインストール、IndexOneが使っているオープンソースのモデルです。[インストールとアップデート](/docs/install-and-updates/)をご覧ください。
