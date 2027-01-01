---
title: 録画と公開
---

試合前に **HTML replay recording** をオンにします。試合後にリプレイを開き、最終得点とイベントを確認します。公開前に主催者が許可した共有範囲を確認してください。

[試合のイベントと CSV 出力](/docs/match-studio/events/) · [提出した地図の確認](/docs/match-studio/map-review/) · [保存ファイル](/docs/match-studio/files/)

`recording/` フォルダー全体を Web サーバーにアップロードします。次の例の URL を試合に合わせて変更してください。結果ページでは `match-result.json` から得点を読み込んで表示できます。

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

WebGL が使えるブラウザーでインターネットに接続して公開ページを開き、閲覧者と同じアクセス権で再生とシークを試してください。

[3D リプレイ](/docs/match-studio/replay/) · [競技環境の設定](/docs/competition/organizers/)
