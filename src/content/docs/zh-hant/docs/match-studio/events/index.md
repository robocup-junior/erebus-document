---
title: 比賽事件與 CSV 匯出
---

比賽進行時，比賽事件會顯示在視窗底部。它能準確告訴你為什麼得分或扣分，是檢查程式的最佳工具。

![比賽中的控制視窗，以及比賽事件](../../../../docs/getting-started/control_window_running.png)

**按下 Reset 前**

按下 **Reset** 會清空事件清單。請先用 **Export CSV** 依時間順序儲存事件。時間戳記表示從比賽開始算起的經過時間。比賽結束時，Erebus 也會將紀錄寫入 `game/logs`。

面板會先顯示最新的事件，採用 UTF-8 編碼的 CSV 檔則從最早的事件開始。利用 `Timestamp` 在重播中找到對應的時間點，再查看 `Event` 核對分數變化。

![Webots 中的得分和已用時間](../../../../docs/getting-started/webots-hud.png)

HUD 會顯示最近三筆事件。隱藏 HUD 不會中斷錄製。正式比賽時請讓 **Disable automatic LoP** 保持關閉。

[3D 重播](/docs/match-studio/replay/) · [已儲存的檔案](/docs/match-studio/files/)
