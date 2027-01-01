---
title: Saved files
---

| Folder | Contents |
|---|---|
| `game/worlds` | The worlds (`.wbt` files). Open one of them to start. |
| `game/logs` | The game logs written at the end of each game |
| `match-results` | A folder for each match, with its replay and its map result |
| `player_controllers` | Example controllers |

Each run gets a folder named after its start time. Keep the entire recording folder. The ZIP contains the replay only. Archive the map folder separately.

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

| File | Contents |
| --- | --- |
| `recording/replay.html` | [3D replay](/docs/match-studio/replay/) |
| `recording/match-result.json` | Final score and event history |
| `recording/<start-time>.zip` | Replay archive |
| `map/map-review.html` | [Map review](/docs/match-studio/map-review/) |
| `map/map-result.json` | Map evaluation |
| `map/reported-map.json` | Original submitted matrix |

[Match events and CSV](/docs/match-studio/events/) · [Recording and publishing](/docs/competition/organizers/publishing/)
