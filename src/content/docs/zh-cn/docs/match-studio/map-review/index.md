---
title: 地图核对
---

在控制窗口中按 **Save map**，就能看到你的地图是如何计分的。Erebus 会把结果保存在 `match-results` 中该场比赛的 `map` 文件夹里，并在浏览器中打开。如果开启 **Advanced setup** 中的 **Automatic map result**，地图一被评估就会打开。

请在**按 Reset 之前**保存地图。要再次查看，请打开比赛文件夹中的 `map/map-review.html`。录像 ZIP 只包含回放，分享时请另行保留 `map` 文件夹。

地图评分后，即使机器人已被移除，仍可保存已接受的地图。多次保存使用同一文件夹。后续被拒绝的提交不会覆盖已接受的地图。

![示例地图的查看结果：每个单元格都正确](../../../../docs/programming/map-bonus/map-review.png)

错误的单元格会标成红色。

选择一个单元格，即可在原始坐标处对比提交值和预期值。可以每次旋转 90°，也可以缩放、平移或让地图适应窗口。只有两张地图都为空的外围区域才会被裁掉。不参与比较的单元格会单独标记。

**Save matrix** 保存机器人发送的地图，**Save PNG** 保存图片。

<img src="/images/erebus/map-review.gif" alt="检查地图中遗漏的青色地砖，旋转和缩放地图" width="900" height="830" loading="lazy" decoding="async" />

[保存的文件](/docs/match-studio/files/) · [3D 回放](/docs/match-studio/replay/)
