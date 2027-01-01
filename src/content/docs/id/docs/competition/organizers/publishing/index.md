---
title: Perekaman dan publikasi
---

Aktifkan **HTML replay recording** sebelum pertandingan. Setelah selesai, buka tayangan ulang dan periksa skor akhir serta peristiwa. Pastikan penyelenggara mengizinkan pembagian rekaman sebelum kamu memublikasikannya.

[Peristiwa pertandingan dan ekspor CSV](/docs/match-studio/events/) · [Tinjauan peta](/docs/match-studio/map-review/) · [Berkas tersimpan](/docs/match-studio/files/)

Unggah seluruh folder `recording/` ke server web. Sesuaikan URL contoh dengan pertandinganmu. Halaman hasil bisa membaca `match-result.json` untuk menampilkan skor.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Buka halaman yang sudah diterbitkan di peramban dengan WebGL dan koneksi internet. Uji pemutaran dan perpindahan ke waktu lain dengan hak akses yang sama seperti penonton.

[Tayangan ulang 3D](/docs/match-studio/replay/) · [Pengaturan kompetisi](/docs/competition/organizers/)
