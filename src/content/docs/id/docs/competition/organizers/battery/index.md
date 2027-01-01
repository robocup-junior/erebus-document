---
title: Pengaturan baterai
---

Edit berkas berikut di server, lalu mulai ulang Main Supervisor. Berikut nilai bawaan v27.0.0. Ikuti peraturan kompetisi dan terapkan pengaturan yang sama di semua lapangan.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` menentukan berapa detik robot harus berhenti.

Pada 6,28 rad/s, dua roda penggerak mengurangi daya baterai sebesar 0,02 poin persentase setiap 16 ms atau 1,25 poin persentase per detik. Roda penggerak tambahan juga menggunakan daya. Secara bawaan, konsumsi daya saat diam dan oleh sensor bernilai nol.

Di rawa, konsumsi daya motor menjadi lima kali lipat. Untuk menguji penggantian baterai, gunakan sedikit daya lalu hentikan robot di petak sian yang sama selama lima detik simulasi tanpa jeda. Jika robot bergerak atau dipindahkan, waktu tunggu dihitung dari awal.

<img src="/images/erebus/battery-2027.gif" alt="Mengganti baterai di petak sian" width="900" height="964" loading="lazy" decoding="async" />

[Dunia simulasi](/docs/match-studio/worlds/) · [Pengaturan kompetisi](/docs/competition/organizers/)
