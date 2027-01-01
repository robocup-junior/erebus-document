---
title: Match Studio
---

Match Studio terbuka di peramban saat kamu memuat dunia simulasi. Jika tidak terbuka, klik kanan Main Supervisor di Webots dan pilih **Show Robot Window**.

[Pengaturan robot](/docs/match-studio/robot-setup/) · [Pengaturan lanjutan](/docs/match-studio/advanced-setup/) · [Dunia simulasi](/docs/match-studio/worlds/)

![Jendela kontrol saat permainan, dengan event pertandingan](../../../docs/getting-started/control_window_running.png)

| Bagian | Kegunaan |
|---|---|
| World dan status | Nama world, dan status pertandingan: Ready, Running, Paused, atau Finished |
| Skor | Skor saat ini |
| **Robot battery** | Level baterai robot. Di bawah 20%, ditampilkan "Low battery". Lihat [Baterai](/docs/programming/battery/). |
| **Simulation remaining** | Sisa waktu permainan. **Real-world allowance** menunjukkan berapa banyak sisa waktu nyata dibandingkan sisa waktu permainan. Permainan berakhir saat salah satunya habis. |
| **Match events** | Riwayat pertandingan, yang terbaru di atas. **Export CSV** menyimpannya sebagai berkas. |

Buka satu panel pengaturan saja dalam satu waktu. Gunakan tombol di kanan atas untuk membuka jendela ringkas. Jika tidak muncul, izinkan pop-up di peramban.

## Kontrol pertandingan {#match-controls}

![Kontrol pertandingan](../../../docs/getting-started/match-controls.png)

| Tombol | Kegunaan |
|---|---|
| **Run match** | Memulai permainan. Robot muncul di world, dan programmu mulai berjalan. |
| **Pause** | Menghentikan robot sementara. Tekan **Run match** untuk melanjutkan. |
| **Relocate** | Menyatakan kurangnya kemajuan: robot kembali ke checkpoint terakhir yang dicapainya, dan kamu kehilangan 5 poin |
| **Reset** | Mereset permainan dan world |
| **Give up** | Mengakhiri permainan |
| **Save map** | Menyimpan hasil peta yang dikirim robotmu, lalu membukanya. Lihat [Mengirim peta](/docs/programming/map-bonus/). |

**Sebelum menekan Reset**

[Peristiwa pertandingan dan ekspor CSV](/docs/match-studio/events/) · [Tayangan ulang 3D](/docs/match-studio/replay/) · [Tinjauan peta](/docs/match-studio/map-review/) · [Berkas tersimpan](/docs/match-studio/files/)

**References** di bagian bawah jendela mengarah ke changelog, dokumentasi ini, dan alat untuk membuat world dan robot. Untuk membuat world dengan aturan 2027, gunakan [World Editor](https://world.erebus.rcj.cloud/).

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
