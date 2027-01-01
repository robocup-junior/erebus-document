---
title: 選擇世界
---

按 **Worlds** 切換到另一個世界。用名稱搜尋世界，選取它，然後按 **Load world**。你也可以加入用[世界編輯器](/docs/tools/world-editor/)做的自己的世界。

![控制視窗的 Worlds 面板](../../../../docs/getting-started/worlds.png)

Erebus v27 內附的世界有：

| 世界 | 用途 |
|---|---|
| `2027_d1r1.wbt`、`2027_d1r2.wbt`、`2027_d2r1.wbt`、`2027_d2r2.wbt` | 2027 年規則的範例世界，含有接觸地塊和假受害者 |
| `world1.wbt`、`world2.wbt` | 範例世界。`world2.wbt` 包含區域 4。 |
| `world3.wbt`、`world4.wbt` | 較大的範例世界，也包含**假受害者** |
| `mapping_example_1.wbt` 到 `mapping_example_3.wbt` | 用來測試建圖的世界。請參閱[地圖規則](/docs/rules/mapping/)。 |
| `mapping_example_1_cyan_tiles.wbt` | 加了兩個接觸地塊的 `mapping_example_1.wbt` |
| `NewPassages.wbt` | 區域之間通道的範例 |

若要測試更換電池，請載入 `mapping_example_1_cyan_tiles.wbt`。讓機器人的中心位於青色地磚內，並以模擬時間計算，連續靜止 5 秒。

<img src="/images/erebus/battery-2027.gif" alt="在青色地磚上更換電池" width="900" height="964" loading="lazy" decoding="async" />

## 手動把機器人移到想要的位置 {#manually-move-the-robot-where-you-want-it-to-go}

:::note[僅供練習]
在模擬視窗中點選機器人時，會出現紅、綠、藍三個箭頭。用滑鼠拖曳這些箭頭，就可以把機器人移到任何位置。注意，程式開始之前不會顯示機器人。
:::

![在 Webots 中選取的機器人，以及用來移動它的箭頭](../../../../docs/getting-started/manual.png)

[機器人設定](/docs/match-studio/robot-setup/) · [Match Studio](/docs/match-studio/)
