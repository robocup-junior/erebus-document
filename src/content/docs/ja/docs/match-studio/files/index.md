---
title: 保存ファイル
---

| フォルダー | 内容 |
|---|---|
| `game/worlds` | ワールド（`.wbt` ファイル）。どれかを開いて始めます。 |
| `game/logs` | 各ゲームの終了時に書き出されるゲームログ |
| `match-results` | 試合ごとのフォルダー。リプレイと地図の結果が入ります |
| `player_controllers` | コントローラーの例 |

試合ごとに開始時刻を名前にしたフォルダーが作られます。録画フォルダーは丸ごと保管してください。ZIP に含まれるのはリプレイだけなので、地図フォルダーは別に保管します。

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

| ファイル | 内容 |
| --- | --- |
| `recording/replay.html` | [3D リプレイ](/docs/match-studio/replay/) |
| `recording/match-result.json` | 最終得点とイベント履歴 |
| `recording/<start-time>.zip` | リプレイのアーカイブ |
| `map/map-review.html` | [提出した地図の確認](/docs/match-studio/map-review/) |
| `map/map-result.json` | 地図の採点結果 |
| `map/reported-map.json` | 提出した元の行列 |

[試合のイベントと CSV 出力](/docs/match-studio/events/) · [録画と公開](/docs/competition/organizers/publishing/)
