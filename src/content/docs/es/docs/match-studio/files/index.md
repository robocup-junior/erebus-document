---
title: Archivos guardados
---

| Carpeta | Contenido |
|---|---|
| `game/worlds` | Los mundos (archivos `.wbt`). Abre uno de ellos para empezar. |
| `game/logs` | Los registros que se escriben al final de cada partida |
| `match-results` | Una carpeta por cada partida, con su repetición y el resultado de su mapa |
| `player_controllers` | Controladores de ejemplo |

Cada partida tiene una carpeta con la hora de inicio como nombre. Conserva toda la carpeta de grabación. El ZIP solo contiene la repetición. Archiva la carpeta del mapa por separado.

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

| Archivo | Contenido |
| --- | --- |
| `recording/replay.html` | [Repetición en 3D](/docs/match-studio/replay/) |
| `recording/match-result.json` | Puntuación final e historial de eventos |
| `recording/<start-time>.zip` | Archivo de la repetición |
| `map/map-review.html` | [Revisión del mapa](/docs/match-studio/map-review/) |
| `map/map-result.json` | Evaluación del mapa |
| `map/reported-map.json` | Matriz original enviada |

[Eventos de la partida y exportación a CSV](/docs/match-studio/events/) · [Grabación y publicación](/docs/competition/organizers/publishing/)
