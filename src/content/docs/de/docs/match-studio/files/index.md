---
title: Gespeicherte Dateien
---

| Ordner | Inhalt |
|---|---|
| `game/worlds` | Die Welten (`.wbt`-Dateien). Öffne eine davon, um zu beginnen. |
| `game/logs` | Die Spielprotokolle, die am Ende jedes Spiels geschrieben werden |
| `match-results` | Ein Ordner für jedes Spiel, mit seiner Wiederholung und seinem Kartenergebnis |
| `player_controllers` | Beispiel-Controller |

Jedes Spiel erhält einen Ordner mit der Startzeit als Namen. Bewahre den gesamten Aufnahmeordner auf. Die ZIP-Datei enthält nur die Wiedergabe. Archiviere den Kartenordner separat.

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

| Datei | Inhalt |
| --- | --- |
| `recording/replay.html` | [3D-Wiedergabe](/docs/match-studio/replay/) |
| `recording/match-result.json` | Endstand und Ereignisverlauf |
| `recording/<start-time>.zip` | Wiedergabearchiv |
| `map/map-review.html` | [Kartenauswertung](/docs/match-studio/map-review/) |
| `map/map-result.json` | Kartenauswertung |
| `map/reported-map.json` | Ursprünglich eingereichte Matrix |

[Spielereignisse und CSV-Export](/docs/match-studio/events/) · [Aufzeichnen und Veröffentlichen](/docs/competition/organizers/publishing/)
