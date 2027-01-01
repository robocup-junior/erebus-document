---
title: Berkas tersimpan
---

| Folder | Isi |
|---|---|
| `game/worlds` | World (berkas `.wbt`). Buka salah satunya untuk memulai. |
| `game/logs` | Log permainan yang ditulis di akhir setiap permainan |
| `match-results` | Satu folder untuk setiap pertandingan, berisi replay dan hasil petanya |
| `player_controllers` | Contoh controller |

Setiap pertandingan memiliki folder dengan nama sesuai waktu mulai. Simpan seluruh folder rekaman. ZIP hanya berisi tayangan ulang. Arsipkan folder peta secara terpisah.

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

| Berkas | Isi |
| --- | --- |
| `recording/replay.html` | [Tayangan ulang 3D](/docs/match-studio/replay/) |
| `recording/match-result.json` | Skor akhir dan riwayat peristiwa |
| `recording/<start-time>.zip` | Arsip tayangan ulang |
| `map/map-review.html` | [Tinjauan peta](/docs/match-studio/map-review/) |
| `map/map-result.json` | Hasil penilaian peta |
| `map/reported-map.json` | Matriks asli yang dikirim |

[Peristiwa pertandingan dan ekspor CSV](/docs/match-studio/events/) · [Perekaman dan publikasi](/docs/competition/organizers/publishing/)
