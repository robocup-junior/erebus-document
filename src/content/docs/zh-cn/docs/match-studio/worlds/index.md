---
title: 选择世界
---

按 **Worlds** 切换到另一个世界。按名称搜索世界，选中它，然后按 **Load world**。你也可以加入用[世界编辑器](/docs/tools/world-editor/)制作的自己的世界。

![控制窗口的 Worlds 面板](../../../../docs/getting-started/worlds.png)

Erebus v27 自带的世界有：

| 世界 | 用途 |
|---|---|
| `2027_d1r1.wbt`、`2027_d1r2.wbt`、`2027_d2r1.wbt`、`2027_d2r2.wbt` | 2027 年规则的示例世界，带有接触地块和假受害者 |
| `world1.wbt`、`world2.wbt` | 示例世界。`world2.wbt` 包含区域 4。 |
| `world3.wbt`、`world4.wbt` | 更大的示例世界，还包含**假受害者** |
| `mapping_example_1.wbt` 到 `mapping_example_3.wbt` | 用来测试建图的世界。参见[地图规则](/docs/rules/mapping/)。 |
| `mapping_example_1_cyan_tiles.wbt` | 加了两个接触地块的 `mapping_example_1.wbt` |
| `NewPassages.wbt` | 区域之间通道的示例 |

要测试电池更换，请加载 `mapping_example_1_cyan_tiles.wbt`。让机器人的中心位于青色地砖内，并按仿真时间连续静止 5 秒。

<img src="/images/erebus/battery-2027.gif" alt="在青色地砖上更换电池" width="900" height="964" loading="lazy" decoding="async" />

## 手动把机器人移到想要的位置 {#manually-move-the-robot-where-you-want-it-to-go}

:::note[仅限练习]
在仿真窗口中点击机器人时，会出现红、绿、蓝三个箭头。用鼠标拖动这些箭头，就可以把机器人移到任意位置。注意，程序开始之前不会显示机器人。
:::

![在 Webots 中选中的机器人，以及用于移动它的箭头](../../../../docs/getting-started/manual.png)

[机器人设置](/docs/match-studio/robot-setup/) · [Match Studio](/docs/match-studio/)
