---
title: Match Studio
---

ワールドを開くとブラウザーで Match Studio が起動します。開かない場合は、Webots で Main Supervisor を右クリックし、**Show Robot Window** を選択してください。

[ロボットの設定](/docs/match-studio/robot-setup/) · [詳細設定](/docs/match-studio/advanced-setup/) · [ワールドの選択](/docs/match-studio/worlds/)

![ゲーム中のコントロールウィンドウと試合のイベント](../../../docs/getting-started/control_window_running.png)

| 部分 | 用途 |
|---|---|
| ワールドと状態 | ワールドの名前と、試合の状態: Ready、Running、Paused、Finished |
| スコア | 現在のスコア |
| **Robot battery** | ロボットのバッテリー残量。20% を下回ると「Low battery」と表示されます。[バッテリー](/docs/programming/battery/)を参照してください。 |
| **Simulation remaining** | 残りのゲーム時間。**Real-world allowance** は、実時間の残りがゲーム時間の残りよりどれだけ多いかを表します。どちらかが 0 になるとゲームは終わります。 |
| **Match events** | 試合の履歴（新しい順）。**Export CSV** でファイルに保存できます。 |

設定パネルは一度に 1 つだけ開けます。右上のボタンでコンパクトな別ウィンドウを開けます。表示されない場合は、ブラウザーでポップアップを許可してください。

## 試合の操作 {#match-controls}

![試合の操作ボタン](../../../docs/getting-started/match-controls.png)

| ボタン | 用途 |
|---|---|
| **Run match** | ゲームを開始します。ワールドにロボットが現れ、プログラムが動き始めます。 |
| **Pause** | ロボットを一時的に止めます。続けるには **Run match** を押します。 |
| **Relocate** | 競技進行停止を宣言します。ロボットは最後に到達したチェックポイントに戻り、5 点を失います |
| **Reset** | ゲームとワールドをリセットします |
| **Give up** | ゲームを終了します |
| **Save map** | ロボットが提出した地図の結果を保存して開きます。[地図の提出](/docs/programming/map-bonus/)を参照してください。 |

**Reset を押す前に**

[試合のイベントと CSV 出力](/docs/match-studio/events/) · [3D リプレイ](/docs/match-studio/replay/) · [提出した地図の確認](/docs/match-studio/map-review/) · [保存ファイル](/docs/match-studio/files/)

ウィンドウの下にある **References** から、変更履歴、このドキュメント、ワールドやロボットを作るツールに移動できます。2027 年ルールのワールドを作るには、[ワールドエディター](https://world.erebus.rcj.cloud/)を使います。

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
