---
title: Pengaturan robot
---

Tekan **Robot setup** untuk memuat program dan robotmu.

![Panel Robot setup, dengan program dan robot yang sudah dimuat](../../../../docs/getting-started/robot-setup.png)

| Bagian | Kegunaan |
|---|---|
| **Controller** | **Load file** memuat program robotmu. Berkas Python dimuat apa adanya. Program C dan C++ harus dikompilasi dulu. |
| **Robot JSON** | **Load file** memuat robotmu, yaitu berkas `.json` yang dibuat dengan [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | Membuat program dan robotmu tetap dimuat saat permainan direset. Aktif secara bawaan. |
| **Reload before Run** | Memuat ulang programmu dari **Original controller file** setiap kali kamu menjalankan pertandingan, agar perubahan terbarumu dipakai. Tulis path berkas di komputer yang menjalankan Webots. |
| **Remote mode** | Membiarkan program yang berjalan di luar Webots mengendalikan robot. Lihat [Remote Controller](/docs/competition/remote-controller/). **Keep on Reset** membuatnya tetap aktif saat permainan direset. |
| **Docker project path** | Folder dengan `Dockerfile`, untuk menjalankan controller-mu di dalam container dengan **Run Docker**. Lihat repositori [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles). Ini opsional. |

**Bawaan** · Keep files after Reset (Aktif) · Reload before Run (Nonaktif) · Remote mode → Keep on Reset (Nonaktif)

| Keep files after Reset | Reload before Run | Pertandingan berikutnya |
| --- | --- | --- |
| Nonaktif | Nonaktif | Muat ulang kedua berkas. |
| Aktif | Nonaktif | Kedua salinan digunakan kembali. Perubahan pada berkas asli diabaikan. |
| Nonaktif | Aktif | Kontroler dimuat ulang dari disk. Pilih kembali berkas JSON robot. |
| Aktif | Aktif | Kedua salinan disimpan dan kontroler diperbarui dari disk. |

Masukkan lokasi berkas di komputer yang menjalankan Webots ke kolom **Original controller file**. Jalur relatif dihitung dari folder proyek Erebus. Memilih berkas di peramban hanya akan mengunggah salinannya.

Kontroler hanya dimuat ulang saat pertandingan lokal baru dimulai. Langkah ini dilewati saat melanjutkan pertandingan setelah jeda atau menggunakan **Remote mode**. Jika berkas tidak ditemukan, periksa jalurnya di **Robot setup**. Periksa kesalahan program di konsol Webots.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · berkas eksekusi hasil kompilasi tanpa ekstensi

<img src="/images/erebus/setup-walkthrough.gif" alt="Mengatur robot, memuat ulang kontroler, dan mencari dunia simulasi" width="900" height="964" loading="lazy" decoding="async" />

[Pengaturan lanjutan](/docs/match-studio/advanced-setup/) · [Dunia simulasi](/docs/match-studio/worlds/)
