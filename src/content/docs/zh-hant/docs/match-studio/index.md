---
title: Match Studio
---

載入世界後，Match Studio 會在瀏覽器中開啟。如果沒有開啟，請在 Webots 的 Main Supervisor 上按一下滑鼠右鍵，選取 **Show Robot Window**。

[機器人設定](/docs/match-studio/robot-setup/) · [進階設定](/docs/match-studio/advanced-setup/) · [選擇世界](/docs/match-studio/worlds/)

![比賽中的控制視窗，以及比賽事件](../../../docs/getting-started/control_window_running.png)

| 部分 | 用途 |
|---|---|
| 世界和狀態 | 世界的名稱，以及比賽的狀態：Ready、Running、Paused 或 Finished |
| 分數 | 目前的分數 |
| **Robot battery** | 機器人的電池電量。低於 20% 時會顯示「Low battery」。請參閱[電池](/docs/programming/battery/)。 |
| **Simulation remaining** | 剩下的比賽時間。**Real-world allowance** 表示剩下的真實時間比比賽時間多出多少。任何一個用完，比賽就結束。 |
| **Match events** | 比賽紀錄，最新的在最前面。**Export CSV** 可以把它存成檔案。 |

一次只開啟一個設定面板。按一下右上角的按鈕即可開啟精簡視窗。若視窗未出現，請允許瀏覽器顯示彈出式視窗。

## 比賽控制 {#match-controls}

![比賽控制按鈕](../../../docs/getting-started/match-controls.png)

| 按鈕 | 用途 |
|---|---|
| **Run match** | 開始比賽。機器人出現在世界中，你的程式開始執行。 |
| **Pause** | 暫時停止機器人。按 **Run match** 繼續。 |
| **Relocate** | 宣告缺乏進展：機器人回到最後到達的檢查點，你失去 5 分 |
| **Reset** | 重設比賽和世界 |
| **Give up** | 結束比賽 |
| **Save map** | 儲存機器人提交的地圖的結果並開啟它。請參閱[提交地圖](/docs/programming/map-bonus/)。 |

**按下 Reset 前**

[比賽事件與 CSV 匯出](/docs/match-studio/events/) · [3D 重播](/docs/match-studio/replay/) · [核對地圖](/docs/match-studio/map-review/) · [已儲存的檔案](/docs/match-studio/files/)

視窗底部的 **References** 可以開啟更新紀錄、本文件以及製作世界和機器人的工具。要用 2027 年規則製作世界，請使用[世界編輯器](https://world.erebus.rcj.cloud/)。

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
