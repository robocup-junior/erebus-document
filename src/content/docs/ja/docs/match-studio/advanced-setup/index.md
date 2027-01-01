---
title: 詳細設定
---

初期設定では **Show head-up display** と **HTML replay recording** がオンです。Webots の画面上には経過時間が、Match Studio には残り時間が表示されます。

| 設定 | 初期設定 | 用途 |
| --- | --- | --- |
| Show head-up display | オン | Webots のウィンドウにスコア、時間、最新のイベントを表示します |
| Automatic camera | オフ | 視点がロボットを追いかけるようにします |
| HTML replay recording | オン | 試合ごとに、インタラクティブな 3D リプレイを `match-results` フォルダーに保存します |
| Automatic map result | オフ | ロボットが地図を提出したらすぐに、地図の結果を保存して開きます |
| Disable automatic LoP | オフ | 20 秒間進展がない場合の自動判定（LoP）を無効にします。デバッグ専用です。 |
| Enable debugging | オフ | Webots のコンソールに追加の情報を表示します。たとえば、壁のトークンの報告が拒否された理由などです |

![コントロールウィンドウの Advanced setup パネル](../../../../docs/getting-started/settings.png)

HUD には直近 3 件のイベントが表示されます。非表示にしても録画は続きます。競技では **Disable automatic LoP** をオフにしておきます。

![スコア、経過時間、チェックポイント到達を表示する Webots の HUD](../../../../docs/getting-started/webots-hud.png)

[試合のイベントと CSV 出力](/docs/match-studio/events/) · [3D リプレイ](/docs/match-studio/replay/) · [提出した地図の確認](/docs/match-studio/map-review/)
