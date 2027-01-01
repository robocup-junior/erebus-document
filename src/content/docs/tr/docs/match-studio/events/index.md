---
title: Maç olayları ve CSV dışa aktarımı
---

Oyun sürerken maç olayları pencerenin altında görünür. Neden puan kazandığını veya kaybettiğini tam olarak söyler; bu yüzden programını kontrol etmek için en iyi araçtır.

![Bir oyun sırasında, maç olaylarıyla birlikte kontrol penceresi](../../../../docs/getting-started/control_window_running.png)

**Reset düğmesine basmadan önce**

**Reset** listeyi temizler. Önce **Export CSV** ile olayları zaman sırasına göre kaydet. Zaman damgaları maçın başından beri geçen süreyi gösterir. Erebus maç sonunda `game/logs` klasörüne de bir günlük yazar.

Panelde en yeni olay, UTF-8 kodlu CSV dosyasında ise en eski olay ilk sıradadır. Tekrarda aynı anı bulmak için `Timestamp`, puan değişimini kontrol etmek için `Event` alanını kullan.

![Webots’ta puan ve geçen süre](../../../../docs/getting-started/webots-hud.png)

HUD son üç olayı gösterir. Kaydı durdurmadan HUD’ı gizleyebilirsin. Yarışmada **Disable automatic LoP** seçeneğini kapalı tut.

[3B tekrar](/docs/match-studio/replay/) · [Kaydedilen dosyalar](/docs/match-studio/files/)
