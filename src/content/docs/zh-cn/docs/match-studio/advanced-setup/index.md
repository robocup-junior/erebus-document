---
title: 高级设置
---

默认开启 **Show head-up display** 和 **HTML replay recording**。Webots 的 HUD 显示已用时间，Match Studio 显示剩余时间。

| 设置 | 默认值 | 用途 |
| --- | --- | --- |
| Show head-up display | 开 | 在 Webots 窗口中显示分数、时间和最新事件 |
| Automatic camera | 关 | 让视角跟随机器人 |
| HTML replay recording | 开 | 把每场比赛作为可交互的 3D 回放保存在 `match-results` 文件夹中 |
| Automatic map result | 关 | 机器人一提交地图，就保存并打开地图的结果 |
| Disable automatic LoP | 关 | 关闭 20 秒后的自动判定缺乏进展。仅用于调试。 |
| Enable debugging | 关 | 在 Webots 控制台中输出额外信息，例如墙面标识的报告为什么被拒绝 |

![控制窗口的 Advanced setup 面板](../../../../docs/getting-started/settings.png)

HUD 显示最近三条事件。隐藏 HUD 不会中断录制。正式比赛时请保持 **Disable automatic LoP** 关闭。

![Webots 中的得分和已用时间](../../../../docs/getting-started/webots-hud.png)

[比赛事件与 CSV 导出](/docs/match-studio/events/) · [3D 回放](/docs/match-studio/replay/) · [地图核对](/docs/match-studio/map-review/)
