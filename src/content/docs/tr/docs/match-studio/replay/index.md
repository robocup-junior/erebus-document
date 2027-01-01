---
title: 3B tekrar
---

Robot ve HUD hazır olunca kayıt başlar. Süre dolduğunda ya da **Give up** veya **Reset** düğmesine basıldığında da Erebus maç sonunda kaydı tamamlar.

**HTML replay recording** açıksa (varsayılan ayar) `match-results` altındaki maç klasöründen `recording/replay.html` dosyasını aç. Oynatıcı için internet bağlantısı ve WebGL gerekir. Zaman çizelgesindeki işaretçiyi bir olaya sürükle, ardından robotun konumunu incelemek için görüntüyü döndür veya yakınlaştır.

<img src="/images/erebus/replay-playback.gif" alt="3B tekrarda ileri ve geri sarma, bakış açısını değiştirme" width="900" height="750" loading="lazy" decoding="async" />

Ceza anının hemen öncesine geri sar. Olay listesi oynatma konumuna göre güncellenir. Toplamı kontrol etmek için saha puanını, çıkış bonusunu ve harita bonusunu karşılaştır.

Görüntüleyici boşsa WebGL’i ve internet bağlantısını kontrol et. Kayıt klasörünün tamamını HTTP veya HTTPS üzerinden de sunabilirsin.

[Maç olayları ve CSV dışa aktarımı](/docs/match-studio/events/) · [Kaydedilen dosyalar](/docs/match-studio/files/) · [Kayıt ve yayınlama](/docs/competition/organizers/publishing/)
