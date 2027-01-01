---
title: 保存的文件
---

| 文件夹 | 内容 |
|---|---|
| `game/worlds` | 各个世界（`.wbt` 文件）。打开其中一个即可开始。 |
| `game/logs` | 每场比赛结束时写入的比赛日志 |
| `match-results` | 每场比赛一个文件夹，包含回放和地图结果 |
| `player_controllers` | 示例控制器 |

每场比赛都有一个以开始时间命名的文件夹。请完整保留录像文件夹。ZIP 压缩包只包含回放，地图文件夹需要单独归档。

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

| 文件 | 内容 |
| --- | --- |
| `recording/replay.html` | [3D 回放](/docs/match-studio/replay/) |
| `recording/match-result.json` | 最终得分和事件记录 |
| `recording/<start-time>.zip` | 回放压缩包 |
| `map/map-review.html` | [地图核对](/docs/match-studio/map-review/) |
| `map/map-result.json` | 地图评分结果 |
| `map/reported-map.json` | 提交的原始矩阵 |

[比赛事件与 CSV 导出](/docs/match-studio/events/) · [录制与发布](/docs/competition/organizers/publishing/)
