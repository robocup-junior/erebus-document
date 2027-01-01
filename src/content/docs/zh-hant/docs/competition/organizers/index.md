---
title: 比賽環境設定
---

所有伺服器都應使用相同的 Webots 版本和圖形設定。參賽隊伍入場前，請用遠端控制器試跑一場比賽，確認攝影機畫面、計時器和事件匯出功能都正常。

請為參賽隊伍提供一個 RJ-45 網路埠。隊伍會在自己的電腦上執行控制器並連線至比賽伺服器。 [Remote Controller](/docs/competition/remote-controller/)

## OpenGL 設定 {#opengl-settings}
除非主辦單位另有公告，否則會使用以下設定。這些設定會影響攝影機看到的畫面，所以請用它們進行測試。你可以在 Webots 偏好設定（Preferences）的 OpenGL 分頁中找到它們。

| 設定 | 數值 |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

確認已載入指定的世界和機器人，並已開啟自動 LoP 偵測和錄製功能。重設前請匯出 CSV，若地圖已評分，也請儲存地圖。

[進階設定](/docs/match-studio/advanced-setup/) · [電池設定](/docs/competition/organizers/battery/) · [錄製與發布](/docs/competition/organizers/publishing/)
