---
title: 已儲存的檔案
---

| 資料夾 | 內容 |
|---|---|
| `game/worlds` | 各個世界（`.wbt` 檔案）。開啟其中一個即可開始。 |
| `game/logs` | 每場比賽結束時寫入的比賽記錄 |
| `match-results` | 每場比賽一個資料夾，包含重播和地圖結果 |
| `player_controllers` | 範例控制器 |

每場比賽都會建立一個以開始時間命名的資料夾。請完整保留錄影資料夾。ZIP 壓縮檔只包含重播，地圖資料夾需另外封存。

```text
match-results/<start-time>/
├── recording/
│   ├── replay.html
│   ├── replay.w3d, replay.json, replay.css, replay.jpg
│   ├── match-result.json
│   └── <start-time>.zip
└── map/
    ├── map-review.html
    ├── map-result.json
    └── reported-map.json
```

| 檔案 | 內容 |
| --- | --- |
| `recording/replay.html` | [3D 重播](/docs/match-studio/replay/) |
| `recording/match-result.json` | 最終得分和事件紀錄 |
| `recording/<start-time>.zip` | 重播壓縮檔 |
| `map/map-review.html` | [核對地圖](/docs/match-studio/map-review/) |
| `map/map-result.json` | 地圖評分結果 |
| `map/reported-map.json` | 提交的原始矩陣 |

[比賽事件與 CSV 匯出](/docs/match-studio/events/) · [錄製與發布](/docs/competition/organizers/publishing/)
