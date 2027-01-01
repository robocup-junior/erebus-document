---
title: ロボットの設定
---

**Robot setup** を押して、プログラムとロボットを読み込みます。

![プログラムとロボットを読み込んだ Robot setup パネル](../../../../docs/getting-started/robot-setup.png)

| 部分 | 用途 |
|---|---|
| **Controller** | **Load file** でロボットのプログラムを読み込みます。Python のファイルはそのまま読み込めます。C や C++ のプログラムは先にコンパイルしておく必要があります。 |
| **Robot JSON** | **Load file** でロボット、つまり[ロボットカスタマイザー](/docs/robot/customizer/)で作った `.json` ファイルを読み込みます |
| **Keep files after Reset** | ゲームをリセットしても、プログラムとロボットを読み込んだままにします。初期設定でオンです。 |
| **Reload before Run** | 試合を実行するたびに **Original controller file** からプログラムを読み込み直し、最新の変更を使います。Webots を実行しているコンピューター上のファイルのパスを書きます。 |
| **Remote mode** | Webots の外で動いているプログラムでロボットを操作できるようにします。[リモートコントローラー](/docs/competition/remote-controller/)を参照してください。**Keep on Reset** を使うと、ゲームをリセットしてもオンのままになります。 |
| **Docker project path** | `Dockerfile` のあるフォルダー。**Run Docker** でコントローラーをコンテナーで実行します。[erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) リポジトリを参照してください。これは任意です。 |

**初期設定** · Keep files after Reset (オン) · Reload before Run (オフ) · Remote mode → Keep on Reset (オフ)

| Keep files after Reset | Reload before Run | 次の試合での動作 |
| --- | --- | --- |
| オフ | オフ | 両方のファイルを再度読み込みます。 |
| オン | オフ | 保存済みのコピーを使います。元ファイルの変更は反映されません。 |
| オフ | オン | コントローラーはディスクから読み込み直します。ロボットの JSON は選び直してください。 |
| オン | オン | 両方のコピーを保持し、コントローラーだけを読み込み直します。 |

**Original controller file** に、Webots を実行しているコンピューター上のパスを入力します。相対パスの起点は Erebus のプロジェクトフォルダーです。ブラウザーでファイルを選ぶだけでは、コピーしか渡されません。

自動で読み込み直すのは、ローカルで新しい試合を開始するときだけです。一時停止からの再開時や **Remote mode** では読み込み直しません。ファイルが見つからない場合は **Robot setup** のパスを、プログラムにエラーがある場合は Webots のコンソールを確認してください。

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · 拡張子のないコンパイル済み実行ファイル

<img src="/images/erebus/setup-walkthrough.gif" alt="ロボットの設定、コントローラーの再読み込み、ワールドの検索" width="900" height="964" loading="lazy" decoding="async" />

[詳細設定](/docs/match-studio/advanced-setup/) · [ワールドの選択](/docs/match-studio/worlds/)
