---
title: 試合のイベントと CSV 出力
---

ゲーム中は、ウィンドウの下に試合のイベントが表示されます。点が増えたり減ったりした理由が正確にわかるので、プログラムを確認するのにいちばん役立つ道具です。

![ゲーム中のコントロールウィンドウと試合のイベント](../../../../docs/getting-started/control_window_running.png)

**Reset を押す前に**

**Reset** を押すとイベント一覧が消えます。先に **Export CSV** を押して、古い順に並んだイベントを保存しましょう。時刻は試合開始からの経過時間です。ゲーム終了時には `game/logs` にもログが保存されます。

画面には新しい順、UTF-8 の CSV には古い順にイベントが並びます。`Timestamp` を手掛かりにリプレイで同じ時刻に移動し、`Event` で得点の変化を確認しましょう。

![スコア、経過時間、チェックポイント到達を表示する Webots の HUD](../../../../docs/getting-started/webots-hud.png)

HUD には直近 3 件のイベントが表示されます。非表示にしても録画は続きます。競技では **Disable automatic LoP** をオフにしておきます。

[3D リプレイ](/docs/match-studio/replay/) · [保存ファイル](/docs/match-studio/files/)
