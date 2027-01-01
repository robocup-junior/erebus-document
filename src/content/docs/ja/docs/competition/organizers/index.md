---
title: 競技環境の設定
---

すべてのサーバーで Webots のバージョンと描画設定を統一します。競技開始前にリモートコントローラーで試合を行い、カメラ画像、タイマー、イベントの出力を確認してください。

チーム用に RJ-45 ポートを 1 つ用意します。チームは自分たちのコンピューターでコントローラーを実行し、試合用サーバーに接続します。 [Remote Controller](/docs/competition/remote-controller/)

## OpenGL の設定 {#opengl-settings}
運営者から別の発表がない限り、次の設定が使われます。カメラに写るものに影響するので、この設定でテストしてください。設定は Webots の Preferences の OpenGL タブにあります。

| 設定 | 値 |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

指定のワールドとロボットが読み込まれ、LoP の自動判定と録画が有効になっていることを確認します。リセット前に CSV を出力し、採点済みの地図があれば保存します。

[詳細設定](/docs/match-studio/advanced-setup/) · [バッテリーの設定](/docs/competition/organizers/battery/) · [録画と公開](/docs/competition/organizers/publishing/)
