---
title: Match Studio
---

Bir dünya yüklediğinde Match Studio tarayıcıda açılır. Açılmazsa Webots’ta Main Supervisor’a sağ tıkla ve **Show Robot Window** seçeneğini seç.

[Robot ayarları](/docs/match-studio/robot-setup/) · [Gelişmiş ayarlar](/docs/match-studio/advanced-setup/) · [Dünyalar](/docs/match-studio/worlds/)

![Bir oyun sırasında, maç olaylarıyla birlikte kontrol penceresi](../../../docs/getting-started/control_window_running.png)

| Bölüm | Kullanım |
|---|---|
| Dünya ve durum | Dünyanın adı ve maçın durumu: Ready, Running, Paused veya Finished |
| Puan | Güncel puan |
| **Robot battery** | Robotun batarya seviyesi. %20'nin altında "Low battery" gösterir. Bkz. [Batarya](/docs/programming/battery/). |
| **Simulation remaining** | Kalan oyun süresi. **Real-world allowance**, kalan gerçek zamanın oyun süresinden ne kadar fazla olduğunu gösterir. Herhangi biri bittiğinde oyun sona erer. |
| **Match events** | Maçın geçmişi, en yenisi en üstte. **Export CSV** onu bir dosyaya kaydeder. |

Ayar panellerini tek tek aç. Küçük bir pencere açmak için sağ üstteki düğmeyi kullan. Pencere açılmazsa açılır pencerelere izin ver.

## Maç kontrolleri {#match-controls}

![Maç kontrolleri](../../../docs/getting-started/match-controls.png)

| Düğme | Kullanım |
|---|---|
| **Run match** | Oyunu başlatır. Robot dünyada belirir ve programın başlar. |
| **Pause** | Robotu geçici olarak durdurur. Devam etmek için **Run match** düğmesine bas. |
| **Relocate** | İlerleme eksikliği ilan eder: robot ulaştığı son kontrol noktasına geri döner ve 5 puan kaybedersin |
| **Reset** | Oyunu ve dünyayı sıfırlar |
| **Give up** | Oyunu bitirir |
| **Save map** | Robotunun gönderdiği haritanın sonucunu kaydeder ve açar. Bkz. [Haritayı gönderme](/docs/programming/map-bonus/). |

**Reset düğmesine basmadan önce**

[Maç olayları ve CSV dışa aktarımı](/docs/match-studio/events/) · [3B tekrar](/docs/match-studio/replay/) · [Harita incelemesi](/docs/match-studio/map-review/) · [Kaydedilen dosyalar](/docs/match-studio/files/)

Pencerenin altındaki **References**, değişiklik kaydına, bu belgelere ve dünya ile robot yapma araçlarına götürür. 2027 kurallarıyla dünya yapmak için [World Editor](https://world.erebus.rcj.cloud/) kullan.

[Erebus 2027 · PDF](https://github.com/robocup-junior/erebus/blob/master/docs/README-2027.pdf)
