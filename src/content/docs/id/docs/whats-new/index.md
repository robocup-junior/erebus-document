---
title: Yang baru di v27
description: Perubahan di Erebus v27 dan aturan 2027 yang memengaruhi robotmu.
---

Erebus v27 mengikuti aturan 2027. Jika sebelumnya kamu memakai v26, perhatikan pengaruh perubahan berikut terhadap robotmu.

| Topik | Sampai 2026 | Mulai 2027 |
|---|---|---|
| Baterai | - | Baru: robot memiliki [baterai](/docs/rules/#the-battery) yang berkurang sesuai kecepatan motornya. Jika habis, permainan berakhir. |
| Ubin kontak | - | Baru: [ubin kontak](/docs/rules/#contact-tiles) berwarna sian. Diam 5 detik di atasnya akan mengganti baterai. Ubin ini dipetakan sebagai `k`. |
| Rawa | Waktu permainan berjalan lebih cepat: x5 saat pertama masuk, hingga x10 | Baterai berkurang lebih cepat. Waktu permainan tidak terpengaruh. |
| Korban | Simbol Φ, Ψ, Ω | [Wajah smiley](/docs/rules/#smiley-victims): sedih (terluka), datar (stabil), dan senang (tidak terluka). Tetap dilaporkan sebagai `H`, `S`, `U`. |
| Korban palsu | Simbol tiga dimensi | Wajah smiley tiga dimensi |
| Informasi permainan | Balasan `G` berukuran 16 byte | Balasan `G` berukuran 20 byte, dan diakhiri dengan level baterai. Lihat [Informasi permainan](/docs/programming/communication/#game-information). |
| Jarak pelaporan | Erebus v26 menerima laporan hingga 9 cm dari penanda | Setengah ubin (6 cm), sesuai aturan |
| Area | Empat area, Area 4 opsional | Hingga empat area: Area 1 selalu ada, dan panitia boleh tidak menyertakan Area 2 sampai 4 |
| Webots | R2023b | **R2025a** |
| Python | 3.9 atau lebih baru | 3.10 atau lebih baru |

Di [Menjalankan pertama kali](/docs/getting-started/), pelajari cara memakai Match Studio untuk memantau baterai, mengekspor peristiwa ke CSV, dan meninjau tayangan ulang 3D.

## Memperbarui programmu {#updating-your-program}

1. Baca balasan `G` sebagai 20 byte. Program yang hanya menerima 16 byte tidak lagi menerima informasi permainan.
1. Pantau level baterai, dan rencanakan rutemu agar robot mencapai ubin kontak sebelum baterai habis. Lihat [Baterai](/docs/programming/battery/).
1. Tambahkan ubin kontak ke petamu, sebagai `k`.
1. Sesuaikan program agar bisa mengenali kondisi korban dari ekspresi wajahnya. Kode huruf yang dikirim tetap sama.
1. Jarak dari penanda ke pusat robot maupun ke posisi yang kamu laporkan masing-masing tidak boleh melebihi setengah lebar ubin (6 cm).
1. Saat merencanakan rute, perhitungkan konsumsi daya yang lebih tinggi di rawa. Waktu permainan kini berjalan dengan kecepatan normal di sana.
1. Instal Webots R2025a dan Python 3.10 atau lebih baru, dan periksa apakah programmu masih berjalan. Lihat [Instalasi](/docs/installation/).
