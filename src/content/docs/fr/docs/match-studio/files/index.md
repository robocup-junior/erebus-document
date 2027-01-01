---
title: Fichiers enregistrés
---

| Dossier | Contenu |
|---|---|
| `game/worlds` | Les mondes (fichiers `.wbt`). Ouvrez-en un pour commencer. |
| `game/logs` | Les journaux écrits à la fin de chaque partie |
| `match-results` | Un dossier par match, avec son replay et le résultat de sa carte |
| `player_controllers` | Des exemples de contrôleurs |

Chaque match dispose d’un dossier nommé d’après son heure de début. Conservez tout le dossier d’enregistrement. Le ZIP contient uniquement la rediffusion. Archivez le dossier de la carte séparément.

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

| Fichier | Contenu |
| --- | --- |
| `recording/replay.html` | [Rediffusion 3D](/docs/match-studio/replay/) |
| `recording/match-result.json` | Score final et historique des événements |
| `recording/<start-time>.zip` | Archive de la rediffusion |
| `map/map-review.html` | [Vérification de la carte](/docs/match-studio/map-review/) |
| `map/map-result.json` | Évaluation de la carte |
| `map/reported-map.json` | Matrice initialement envoyée |

[Événements du match et export CSV](/docs/match-studio/events/) · [Enregistrement et publication](/docs/competition/organizers/publishing/)
