---
title: Kaydedilen dosyalar
---

| Klasör | İçerik |
|---|---|
| `game/worlds` | Dünyalar (`.wbt` dosyaları). Başlamak için birini aç. |
| `game/logs` | Her oyunun sonunda yazılan oyun kayıtları |
| `match-results` | Her maç için, tekrarını ve harita sonucunu içeren bir klasör |
| `player_controllers` | Örnek denetleyiciler |

Her maç için başlangıç saatini taşıyan bir klasör oluşturulur. Kayıt klasörünün tamamını sakla. ZIP dosyasında yalnızca maç tekrarı bulunur. Harita klasörünü ayrıca arşivle.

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

| Dosya | İçerik |
| --- | --- |
| `recording/replay.html` | [3B tekrar](/docs/match-studio/replay/) |
| `recording/match-result.json` | Son puan ve olay geçmişi |
| `recording/<start-time>.zip` | Maç tekrarı arşivi |
| `map/map-review.html` | [Harita incelemesi](/docs/match-studio/map-review/) |
| `map/map-result.json` | Harita değerlendirmesi |
| `map/reported-map.json` | Gönderilen özgün matris |

[Maç olayları ve CSV dışa aktarımı](/docs/match-studio/events/) · [Kayıt ve yayınlama](/docs/competition/organizers/publishing/)
