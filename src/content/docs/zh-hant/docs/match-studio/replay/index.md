---
title: 3D 重播
---

機器人和 HUD 準備就緒後就會開始錄製。比賽結束時，Erebus 會完成錄影存檔，包括時間用完或按下 **Give up**、**Reset** 的情況。

預設會開啟 **HTML replay recording**。在 `match-results` 下找到該場比賽的資料夾，開啟 `recording/replay.html`。播放器需要網路連線與 WebGL。將時間軸滑桿拖曳到某個事件，再旋轉或縮放畫面以查看機器人的位置。

<img src="/images/erebus/replay-playback.gif" alt="在 3D 重播中快轉、倒轉及切換視角" width="900" height="750" loading="lazy" decoding="async" />

將重播倒轉到受罰前一刻。事件清單會隨播放進度更新。對照場地得分、離場加分和地圖加分，就能核對總分。

如果播放器畫面空白，請檢查 WebGL 和網路連線。也可以透過 HTTP 或 HTTPS 提供整個錄影資料夾。

[比賽事件與 CSV 匯出](/docs/match-studio/events/) · [已儲存的檔案](/docs/match-studio/files/) · [錄製與發布](/docs/competition/organizers/publishing/)
