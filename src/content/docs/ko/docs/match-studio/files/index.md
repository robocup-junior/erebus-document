---
title: 저장된 파일
---

| 폴더 | 내용 |
|---|---|
| `game/worlds` | 월드(`.wbt` 파일). 이 중 하나를 열어서 시작해요. |
| `game/logs` | 각 게임이 끝날 때 기록되는 게임 로그 |
| `match-results` | 경기마다 하나씩 있는 폴더로, 리플레이와 지도 결과가 들어 있어요 |
| `player_controllers` | 컨트롤러 예제 |

경기마다 시작 시각을 이름으로 하는 폴더가 생겨요. 녹화 폴더 전체를 보관하세요. ZIP 파일에는 리플레이만 들어 있으니 지도 폴더는 따로 보관하세요.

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

| 파일 | 내용 |
| --- | --- |
| `recording/replay.html` | [3D 리플레이](/docs/match-studio/replay/) |
| `recording/match-result.json` | 최종 점수와 이벤트 기록 |
| `recording/<start-time>.zip` | 리플레이 압축 파일 |
| `map/map-review.html` | [지도 검토](/docs/match-studio/map-review/) |
| `map/map-result.json` | 지도 채점 결과 |
| `map/reported-map.json` | 제출한 원본 행렬 |

[경기 이벤트와 CSV 내보내기](/docs/match-studio/events/) · [녹화 및 공개](/docs/competition/organizers/publishing/)
