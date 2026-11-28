---
title: 録音と文字起こし
description: IndexOneがマイクと（システム音声の取り込みをオンにしてmacOSの許可を与えると）通話の相手側を録音し、ローカルモードではMac上のWhisperで、サーバーモードではIndexOneのサーバーで文字起こしし、ライブ字幕を表示し、失敗した録音を復旧するしくみを説明します。
keywords: 録音, 文字起こし, whisper, ライブ字幕, システム音声, マイク, me others, あとで処理, 録音の復旧, ノートを再生成, 4時間の上限, エコー, 話者
---

IndexOneは、マイクと（システム音声の取り込みをオンにしてmacOSの許可を与えると）通話の相手側を録音し、両方を1つの文字起こしにまとめ、そのあとIvyがノートを書きます。ローカルモードでは、IndexOneがMac上のWhisperで録音を文字起こしします。サーバー処理モード（Ivy on the web）では、文字起こしはIndexOneのサーバーで作成されます。このページでは、録音中に起こること、それを左右する設定、録音がノートにならなかったときの対処法を説明します。

![録音中の画面。ライブ文字起こしの横で、Ivyが質問に答えている](shot:record-ivy "右にライブ文字起こし、ノートの上に Ask Ivy を開いた録音画面")

## 2つのストリームを1つの文字起こしに

IndexOneは、2つの音源を別々に録音します。

- **Me**：マイクです。どれを使うかは Settings › Audio & Capture › Microphone で選びます。「System default」はmacOSの入力に従います。選んだデバイスが外れた場合は、デフォルトに切り替わります。
- **Others**：Mac上の通話の音声で、Zoom、Meet、Teamsなどのアプリのものです。Settings › Audio & Capture の **Capture system audio** でオンとオフを切り替えます。初回は、macOSが Screen & System Audio Recording でIndexOneを許可するよう求めます。

各ストリームはそれぞれ文字起こしされ、時間順に統合されて、Me / Others の1つの文字起こしになります。

> [!TIP]
> システム音声を録音するときは、ヘッドフォンを使ってください。スピーカーでは、ほかの参加者の声もマイクに入ります。スピーカーで録音する場合は、Settings › Audio & Capture の **Remove speaker echo from recordings** を使うと、録音のたびに、Mac上でマイクのトラックから相手の声が打ち消されます。

## 開始と停止

録音は、Record画面、フローティング録音バー、メニューバーのIndexOneアイコンから開始します。バーはメインウィンドウから切り離せるので、通話の上に表示されたままにできます。

開始前に、Record画面の **Saves to** の行には、録音の保存先（On this Mac、Personal、または組織のスペース）、文字起こしとノートがどこで作られるかを示すバッジ、録音できる時間が表示されます。初めて録音するときには、会議の全員に録音していることを伝えるよう、IndexOneがリマインドします。スペースへの録音については、[組織](/docs/organizations/)をご覧ください。

停止すると、次から選べます。

- **Stop and create the note now**：IndexOneが文字起こしを仕上げ、Ivyがノートを書きます。
- **Process later**：録音は、このMacの Processing queue（Browse › Processing queue）で待機します。1つの録音には **Process now**、すべてには **Process all** を使います。処理するまでは、何も書き込まれず、何も送信されません。

長い録音の文字起こし中も、作業を続けられます。

> [!NOTE]
> 「このMac上」（On this Mac）のスペースでは、1回の録音は4時間までです。IndexOneのサーバーで処理する録音は2時間で停止し、組織に保存する録音も既定では2時間で停止します。IndexOneは上限の数分前に警告し、そのあと録音を停止してノートを書きます。アカウントに録音する場合は、残り時間がストレージによって制限されることもあります。

### ハンズフリーで開始

**Voice trigger** をオン（Settings › Audio & Capture）にすると、「start recording」と言うだけでIndexOneが録音を始めます。待機中は、Mac上のWhisperモデルで音声を待ち受けます。

## 文字起こし

ローカルモードでは、IndexOneがMac上のWhisperで録音を文字起こしします。サーバー処理モード（Ivy on the web）では、文字起こしはIndexOneのサーバーで作成されます。Macで文字起こしする場合は、Settings › Transcription で設定します。

- **Language**：Auto-detect、または1つの言語に固定します。短いクリップでは自動検出が外れることがあるため、主に1つの言語で話す場合は、固定すると効果的です。
- **Model**：IndexOneがMacに合ったサイズを推奨し、一度だけダウンロードします。**Show every size** で、ほかのサイズも表示されます。大きなモデルほど正確ですが、遅くなります。
- **Custom model file**：代わりに、ご自身のWhisperモデルファイルを指定します。

Settings › Audio & Capture の追加オプションです。

- **Smart speech detection** は、無音をスキップして、よりきれいで速い文字起こしにします。推奨です。
- **Keep high-fidelity masters** は、マイクとシステム音声それぞれに、フル品質のファイルを別に保存します。会議が使うディスク容量は、およそ2倍になります。会議の More メニューの **Export master (mic)…** と **Export master (system)…** で書き出せます。
- **Split "Others" into individual speakers** は、相手側の人を Speaker 1、2、3 と区別して表示します。試験的な機能で、システム音声が必要で、初回に約40 MBのモデルをダウンロードします。
- **Recognise speakers across meetings** は、以降の会議でも同じ話者をMac上で識別します。試験的でオプトイン方式の機能で、リモート参加者の声紋を保存します。**Forget** で1人分、**Forget all** で全員分を削除します。

## ライブ字幕

録音中は、**Live transcript** パネルに、人が話すのに合わせて字幕が表示されます。字幕は、文字起こしモデルと一緒にIndexOneがダウンロードする、小さな端末内の字幕モデルによるものです。Macを熱くしないため、IndexOneは大きなモデルをライブで動かすことはありません。パネルのステータスには、**Me + Others** や **Me only** のように、どの声を追えているかが表示されます。

字幕は、プレビューにすぎません。保存される文字起こしは、停止後に、録音全体から作られます。字幕が止まったり、Macを冷やすために一時停止したり、フォルダがロックされているために非表示になったりしても、録音自体は続きます。**Restart captions** で、もう一度試せます。

パネルは、字幕を受信しながら翻訳することもできます。パネル上部の **Translate** メニューで言語を選びます。[言語と翻訳](/docs/languages/)をご覧ください。

Ivyは、会議中の質問にも答えます。[Ivyを知る](/docs/ivy/#ivy-while-you-record)をご覧ください。

## キャプチャがうまくいかないとき

IndexOneは、黙って続けるのではなく、画面でお知らせします。

- システム音声が予期せず止まった場合、IndexOneはそのことを伝え、マイクの録音は続けます。相手側の音声が欠けている可能性があることがわかります。
- デバイスやストレージの問題で音声が止まった場合、IndexOneは録音済みの部分を保持し、それをもとにノートを書きます。
- 音声がまったく入っていない録音には「Nothing to send — no speech was recorded」と表示され、このMacに残ります。

### ノートにならなかった録音

何かが失敗しても、音声は削除されません。削除されるのは、ノートが作られたあとだけです。

- **Transcribe again**：文字起こしが完了しなかったものの、録音はまだディスク上にあります。もう一度実行すると、文字起こしとノートが作られます。
- **Recover recording**：会議はエラーで終わりましたが、音声は残っています。IndexOneが文字起こしをして、ノートを書きます。もう一度失敗した場合は、理由が表示され、**Copy error** で報告用にコピーできます。
- **Generate note again**：文字起こしはできていますが、ノートが失敗しました。録音を再び文字起こしすることなく、保存済みの文字起こしからノートを書きます。

**Settings › Storage › Recordings to recover** には、会議のない、保持された録音が表示されます。**Recover** を選ぶと、文字起こしとノート付きの会議になります。**Export as WAV** は、ダウンロードフォルダにコピーを保存し、元のファイルは変更しません。このリストは、復旧できるものがあるときだけ表示されます。

## 関連ページ

- [はじめての録音](/docs/first-recording/)
- [Screen recordingプラグイン](/docs/screen-recording/)
- [ストレージ](/docs/storage/)：録音が使える容量の上限。
- [ショートカット](/docs/shortcuts/)
