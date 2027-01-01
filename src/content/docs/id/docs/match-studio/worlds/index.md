---
title: Dunia simulasi
---

Tekan **Worlds** untuk berpindah ke world lain. Cari world berdasarkan namanya, pilih, lalu tekan **Load world**. Kamu juga bisa menambahkan world-mu sendiri yang dibuat dengan [World Editor](/docs/tools/world-editor/).

![Panel Worlds pada jendela kontrol](../../../../docs/getting-started/worlds.png)

World yang disertakan di Erebus v27 adalah:

| World | Kegunaan |
|---|---|
| `2027_d1r1.wbt`, `2027_d1r2.wbt`, `2027_d2r1.wbt`, `2027_d2r2.wbt` | Contoh world untuk aturan 2027, dengan ubin kontak dan korban palsu |
| `world1.wbt`, `world2.wbt` | Contoh world. `world2.wbt` menyertakan Area 4. |
| `world3.wbt`, `world4.wbt` | Contoh world yang lebih besar, yang juga menyertakan **korban palsu** |
| `mapping_example_1.wbt` sampai `mapping_example_3.wbt` | World untuk menguji pemetaanmu. Lihat [Pemetaan](/docs/rules/mapping/). |
| `mapping_example_1_cyan_tiles.wbt` | `mapping_example_1.wbt` dengan dua ubin kontak |
| `NewPassages.wbt` | Contoh lorong penghubung antar-area |

Untuk menguji penggantian baterai, muat `mapping_example_1_cyan_tiles.wbt`. Hentikan robot selama lima detik waktu simulasi dengan titik pusat robot di dalam petak berwarna sian.

<img src="/images/erebus/battery-2027.gif" alt="Mengganti baterai di petak sian" width="900" height="964" loading="lazy" decoding="async" />

## Memindahkan robot secara manual ke tempat yang kamu mau {#manually-move-the-robot-where-you-want-it-to-go}

:::note[Khusus latihan]
Saat kamu mengklik robot di jendela simulasi, muncul panah merah, hijau, dan biru. Seret panah-panah ini dengan mouse untuk memindahkan robot ke posisi mana pun. Perhatikan bahwa robot tidak ditampilkan sampai program dimulai.
:::

![Robot yang dipilih di Webots, dengan panah untuk memindahkannya](../../../../docs/getting-started/manual.png)

[Pengaturan robot](/docs/match-studio/robot-setup/) · [Match Studio](/docs/match-studio/)
