---
title: Batarya ayarları
---

Sunucuda aşağıdaki dosyayı düzenle ve Main Supervisor’ı yeniden başlat. Bunlar v27.0.0 sürümünün varsayılan değerleridir. Yarışma kurallarına uy ve tüm sahalarda aynı ayarları kullan.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` robotun kaç saniye hareketsiz kalması gerektiğini belirler.

6,28 rad/s hızla dönen iki tahrik tekerleği batarya seviyesini her 16 ms’de 0,02 yüzde puan, yani saniyede 1,25 yüzde puan düşürür. Ek tahrik tekerlekleri de enerji tüketir. Bekleme ve sensör tüketimi varsayılan olarak sıfırdır.

Bataklıkta motorların enerji tüketimi beş katına çıkar. Batarya değişimini denemek için önce biraz enerji harca, ardından aynı camgöbeği karede simülasyon süresiyle kesintisiz beş saniye dur. Robot hareket ederse veya yeri değiştirilirse sayaç başa döner.

<img src="/images/erebus/battery-2027.gif" alt="Camgöbeği karede batarya değişimi" width="900" height="964" loading="lazy" decoding="async" />

[Dünyalar](/docs/match-studio/worlds/) · [Yarışma ayarları](/docs/competition/organizers/)
