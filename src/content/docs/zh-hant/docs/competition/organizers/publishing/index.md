---
title: 錄製與發布
---

賽前開啟 **HTML replay recording**。賽後開啟重播，核對最終得分和事件。發布前請先確認主辦單位允許的分享範圍。

[比賽事件與 CSV 匯出](/docs/match-studio/events/) · [核對地圖](/docs/match-studio/map-review/) · [已儲存的檔案](/docs/match-studio/files/)

將整個 `recording/` 資料夾上傳至網頁伺服器。請依比賽的實際路徑修改範例中的網址。成績頁面可以讀取 `match-result.json` 來顯示分數。

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

使用支援 WebGL 且能連上網際網路的瀏覽器開啟已發布的網頁。以和觀眾相同的存取權限測試播放及跳轉功能。

[3D 重播](/docs/match-studio/replay/) · [比賽環境設定](/docs/competition/organizers/)
