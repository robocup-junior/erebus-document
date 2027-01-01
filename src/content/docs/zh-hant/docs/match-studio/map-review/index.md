---
title: 核對地圖
---

在控制視窗中按 **Save map**，就能看到你的地圖是如何計分的。Erebus 會把結果儲存在 `match-results` 中該場比賽的 `map` 資料夾裡，並在瀏覽器中開啟。如果開啟 **Advanced setup** 中的 **Automatic map result**，地圖一被評估就會開啟。

請在**按下 Reset 之前**儲存地圖。若要再次查看，請開啟比賽資料夾中的 `map/map-review.html`。錄影 ZIP 只包含重播，分享時請另行保留 `map` 資料夾。

地圖評分後，即使機器人已移出場地，仍可儲存已受理的地圖。重複儲存時會使用同一個資料夾。後續遭拒的提交內容不會覆寫已受理的地圖。

![範例地圖的檢查結果：每個儲存格都正確](../../../../docs/programming/map-bonus/map-review.png)

錯誤的儲存格會標成紅色。

選取儲存格，即可在原始座標比對提交值和預期值。你可以每次旋轉 90°，也可以縮放、平移或將整張地圖調整到符合視窗大小。只有兩張地圖都空白的外圍區域會被裁掉。未納入比對的儲存格會另外標示。

**Save matrix** 儲存機器人傳送的地圖，**Save PNG** 儲存圖片。

<img src="/images/erebus/map-review.gif" alt="檢查地圖中遺漏的青色地磚，旋轉及縮放地圖" width="900" height="830" loading="lazy" decoding="async" />

[已儲存的檔案](/docs/match-studio/files/) · [3D 重播](/docs/match-studio/replay/)
