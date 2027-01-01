---
title: Arquivos salvos
---

| Pasta | Conteúdo |
|---|---|
| `game/worlds` | Os mundos (arquivos `.wbt`). Abra um deles para começar. |
| `game/logs` | Os registros escritos no fim de cada partida |
| `match-results` | Uma pasta para cada partida, com o replay e o resultado do mapa |
| `player_controllers` | Controladores de exemplo |

Cada partida ganha uma pasta com o horário de início como nome. Guarde a pasta de gravação inteira. O ZIP contém apenas o replay. Arquive a pasta do mapa separadamente.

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

| Arquivo | Conteúdo |
| --- | --- |
| `recording/replay.html` | [Replay em 3D](/docs/match-studio/replay/) |
| `recording/match-result.json` | Pontuação final e histórico de eventos |
| `recording/<start-time>.zip` | Arquivo compactado do replay |
| `map/map-review.html` | [Revisão do mapa](/docs/match-studio/map-review/) |
| `map/map-result.json` | Avaliação do mapa |
| `map/reported-map.json` | Matriz original enviada |

[Eventos da partida e exportação em CSV](/docs/match-studio/events/) · [Gravação e publicação](/docs/competition/organizers/publishing/)
