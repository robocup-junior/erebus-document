---
title: 進階設定
---

預設會開啟 **Show head-up display** 和 **HTML replay recording**。Webots 的 HUD 顯示經過時間，Match Studio 顯示剩餘時間。

| 設定 | 預設值 | 用途 |
| --- | --- | --- |
| Show head-up display | 開啟 | 在 Webots 視窗中顯示分數、時間和最新事件 |
| Automatic camera | 關閉 | 讓視角跟著機器人 |
| HTML replay recording | 開啟 | 把每場比賽以可互動的 3D 重播儲存在 `match-results` 資料夾中 |
| Automatic map result | 關閉 | 機器人一提交地圖，就儲存並開啟地圖的結果 |
| Disable automatic LoP | 關閉 | 關閉 20 秒後的自動判定缺乏進展。僅供除錯使用。 |
| Enable debugging | 關閉 | 在 Webots 主控台中輸出額外資訊，例如牆上標記的回報為什麼被拒絕 |

![控制視窗的 Advanced setup 面板](../../../../docs/getting-started/settings.png)

HUD 會顯示最近三筆事件。隱藏 HUD 不會中斷錄製。正式比賽時請讓 **Disable automatic LoP** 保持關閉。

![Webots 中的得分和已用時間](../../../../docs/getting-started/webots-hud.png)

[比賽事件與 CSV 匯出](/docs/match-studio/events/) · [3D 重播](/docs/match-studio/replay/) · [核對地圖](/docs/match-studio/map-review/)
