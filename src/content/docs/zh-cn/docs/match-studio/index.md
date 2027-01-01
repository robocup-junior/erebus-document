---
title: Match Studio
---

加载世界后，Match Studio 会在浏览器中打开。如果没有打开，请在 Webots 中右键点击 Main Supervisor，选择 **Show Robot Window**。

[机器人设置](/docs/match-studio/robot-setup/) · [高级设置](/docs/match-studio/advanced-setup/) · [选择世界](/docs/match-studio/worlds/)

![比赛中的控制窗口，以及比赛事件](../../../docs/getting-started/control_window_running.png)

| 部分 | 用途 |
|---|---|
| 世界和状态 | 世界的名称，以及比赛的状态：Ready、Running、Paused 或 Finished |
| 分数 | 当前分数 |
| **Robot battery** | 机器人的电池电量。低于 20% 时显示“Low battery”。参见[电池](/docs/programming/battery/)。 |
| **Simulation remaining** | 剩余的比赛时间。**Real-world allowance** 表示剩余的真实时间比比赛时间多出多少。任意一个耗尽，比赛就结束。 |
| **Match events** | 比赛记录，最新的在最前面。**Export CSV** 可以把它保存为文件。 |

一次只打开一个设置面板。点击右上角的按钮可以打开小窗口。如果没有出现，请允许浏览器显示弹出式窗口。

## 比赛控制 {#match-controls}

![比赛控制按钮](../../../docs/getting-started/match-controls.png)

| 按钮 | 用途 |
|---|---|
| **Run match** | 开始比赛。机器人出现在世界中，你的程序开始运行。 |
| **Pause** | 暂时停止机器人。按 **Run match** 继续。 |
| **Relocate** | 宣布缺乏进展：机器人回到最后到达的检查点，你失去 5 分 |
| **Reset** | 重置比赛和世界 |
| **Give up** | 结束比赛 |
| **Save map** | 保存机器人提交的地图的结果并打开它。参见[提交地图](/docs/programming/map-bonus/)。 |

**点击 Reset 前**

[比赛事件与 CSV 导出](/docs/match-studio/events/) · [3D 回放](/docs/match-studio/replay/) · [地图核对](/docs/match-studio/map-review/) · [保存的文件](/docs/match-studio/files/)

窗口底部的 **References** 可以打开更新日志、本文档以及制作世界和机器人的工具。要用 2027 年规则制作世界，请使用[世界编辑器](https://world.erebus.rcj.cloud/)。

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
