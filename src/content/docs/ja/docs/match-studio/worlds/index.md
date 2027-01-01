---
title: ワールドの選択
---

**Worlds** を押すと、別のワールドに切り替えられます。名前でワールドを検索して選び、**Load world** を押します。[ワールドエディター](/docs/tools/world-editor/)で作った自分のワールドを追加することもできます。

![コントロールウィンドウの Worlds パネル](../../../../docs/getting-started/worlds.png)

Erebus v27 に含まれるワールドは次のとおりです。

| ワールド | 用途 |
|---|---|
| `2027_d1r1.wbt`、`2027_d1r2.wbt`、`2027_d2r1.wbt`、`2027_d2r2.wbt` | 2027 年ルールの例のワールド。コンタクトタイルと偽物の被災者があります |
| `world1.wbt`、`world2.wbt` | 例のワールド。`world2.wbt` にはエリア 4 があります。 |
| `world3.wbt`、`world4.wbt` | より大きな例のワールドで、**偽物の被災者**もあります |
| `mapping_example_1.wbt` から `mapping_example_3.wbt` | 地図作成をテストするためのワールド。[地図作成](/docs/rules/mapping/)を参照してください。 |
| `mapping_example_1_cyan_tiles.wbt` | `mapping_example_1.wbt` にコンタクトタイルを 2 つ加えたもの |
| `NewPassages.wbt` | エリア間の通路の例 |

バッテリー交換を試すには `mapping_example_1_cyan_tiles.wbt` を開きます。ロボットの中心がシアンのタイル内に入ったら、シミュレーション時間で 5 秒間停止します。

<img src="/images/erebus/battery-2027.gif" alt="シアンのタイル上でのバッテリー交換" width="900" height="964" loading="lazy" decoding="async" />

## ロボットを好きな位置に手動で動かす {#manually-move-the-robot-where-you-want-it-to-go}

:::note[練習時のみ]
シミュレーションウィンドウでロボットをクリックすると、赤、緑、青の矢印が表示されます。この矢印をマウスでドラッグすると、ロボットを好きな位置に動かせます。ロボットはプログラムが開始するまで表示されないことに注意してください。
:::

![Webots で選択したロボットと、移動用の矢印](../../../../docs/getting-started/manual.png)

[ロボットの設定](/docs/match-studio/robot-setup/) · [Match Studio](/docs/match-studio/)
