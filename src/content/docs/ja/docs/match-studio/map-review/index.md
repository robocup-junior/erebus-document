---
title: 提出した地図の確認
---

コントロールウィンドウの **Save map** を押すと、地図がどのように採点されたかを確認できます。Erebus は結果を `match-results` にある試合の `map` フォルダーに保存し、ブラウザーで開きます。**Advanced setup** の **Automatic map result** を使うと、地図が評価されたらすぐに開きます。

地図は **Reset を押す前に**保存してください。後から見直すには、試合フォルダーの `map/map-review.html` を開きます。リプレイの ZIP に地図は含まれないので、共有するときは `map` フォルダーも別に保存してください。

採点済みの地図は、ロボットがフィールドから消えた後も保存できます。何度保存しても保存先は同じです。後から提出した地図が却下されても、受理済みの地図は上書きされません。

![例の地図の確認: すべてのセルが正しい](../../../../docs/programming/map-bonus/map-review.png)

間違ったセルは赤く表示されます。

セルを選ぶと、元の行列の座標で、提出した値と正解の値を比較できます。90°ずつの回転、拡大・縮小、移動、全体表示ができます。両方の地図で空の外周だけが切り取られ、比較対象外のセルは区別して表示されます。

**Save matrix** はロボットが送った地図を保存し、**Save PNG** は画像を保存します。

<img src="/images/erebus/map-review.gif" alt="地図から抜けているシアンのタイルの確認と、地図の回転・拡大" width="900" height="830" loading="lazy" decoding="async" />

[保存ファイル](/docs/match-studio/files/) · [3D リプレイ](/docs/match-studio/replay/)
