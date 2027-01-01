---
title: ไฟล์ที่บันทึกไว้
---

| โฟลเดอร์ | เนื้อหา |
|---|---|
| `game/worlds` | โลกต่าง ๆ (ไฟล์ `.wbt`) เปิดไฟล์ใดไฟล์หนึ่งเพื่อเริ่มต้น |
| `game/logs` | บันทึกของเกมที่เขียนเมื่อจบแต่ละเกม |
| `match-results` | โฟลเดอร์ของแต่ละการแข่งขัน พร้อมรีเพลย์และผลของแผนที่ |
| `player_controllers` | คอนโทรลเลอร์ตัวอย่าง |

แต่ละการแข่งขันจะมีโฟลเดอร์ที่ตั้งชื่อตามเวลาเริ่ม ให้เก็บโฟลเดอร์บันทึกไว้ทั้งหมด ไฟล์ ZIP มีเฉพาะรีเพลย์ จึงต้องเก็บโฟลเดอร์แผนที่แยกไว้ด้วย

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

| ไฟล์ | เนื้อหา |
| --- | --- |
| `recording/replay.html` | [รีเพลย์ 3 มิติ](/docs/match-studio/replay/) |
| `recording/match-result.json` | คะแนนสุดท้ายและประวัติเหตุการณ์ |
| `recording/<start-time>.zip` | ไฟล์บีบอัดรีเพลย์ |
| `map/map-review.html` | [การตรวจสอบแผนที่](/docs/match-studio/map-review/) |
| `map/map-result.json` | ผลประเมินแผนที่ |
| `map/reported-map.json` | เมทริกซ์ต้นฉบับที่ส่ง |

[เหตุการณ์ในการแข่งขันและการส่งออก CSV](/docs/match-studio/events/) · [การบันทึกและเผยแพร่](/docs/competition/organizers/publishing/)
