---
title: 比赛事件与 CSV 导出
---

比赛进行时，比赛事件会显示在窗口底部。它能准确告诉你为什么得分或扣分，是检查程序的最佳工具。

![比赛中的控制窗口，以及比赛事件](../../../../docs/getting-started/control_window_running.png)

**点击 Reset 前**

按 **Reset** 会清空事件列表。请先用 **Export CSV** 按时间顺序保存事件。时间戳表示从比赛开始算起的已用时间。比赛结束时，Erebus 还会将日志写入 `game/logs`。

面板按时间从新到旧显示事件，UTF-8 编码的 CSV 则从最早的事件开始。用 `Timestamp` 在回放中找到对应时刻，再查看 `Event` 核对分数变化。

![Webots 中的得分和已用时间](../../../../docs/getting-started/webots-hud.png)

HUD 显示最近三条事件。隐藏 HUD 不会中断录制。正式比赛时请保持 **Disable automatic LoP** 关闭。

[3D 回放](/docs/match-studio/replay/) · [保存的文件](/docs/match-studio/files/)
