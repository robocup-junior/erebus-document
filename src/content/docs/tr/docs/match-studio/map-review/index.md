---
title: Harita incelemesi
---

Haritanın nasıl puanlandığını görmek için kontrol penceresindeki **Save map** düğmesine bas. Erebus sonucu `match-results` içindeki maçın `map` klasörüne kaydeder ve tarayıcında açar. **Advanced setup** içindeki **Automatic map result** ile harita değerlendirilir değerlendirilmez açılır.

Haritayı **Reset düğmesine basmadan önce** kaydet. Tekrar görmek için maç klasöründeki `map/map-review.html` dosyasını aç. Kaydın ZIP dosyası yalnızca maç tekrarını içerir. Paylaşırken `map` klasörünü ayrıca sakla.

Değerlendirmeden sonra robot kaldırılmış olsa bile kabul edilen haritayı kaydedebilirsin. Her kayıtta aynı klasör kullanılır. Reddedilen bir gönderim kabul edilen haritanın üzerine yazılmaz.

![Örneğin harita incelemesi: her hücre doğru](../../../../docs/programming/map-bonus/map-review.png)

Yanlış hücreler kırmızıyla işaretlenir.

Gönderilen değerle beklenen değeri özgün koordinatlarda karşılaştırmak için bir hücre seç. Haritayı 90° adımlarla döndürebilir, yakınlaştırıp uzaklaştırabilir, kaydırabilir veya ekrana sığdırabilirsin. Yalnızca iki haritada da boş olan dış kenarlar kırpılır. Karşılaştırma dışındaki hücreler ayrıca işaretlenir.

**Save matrix** robotunun gönderdiği haritayı, **Save PNG** ise resmi kaydeder.

<img src="/images/erebus/map-review.gif" alt="Eksik camgöbeği kareyi bulma, haritayı döndürme ve yakınlaştırma" width="900" height="830" loading="lazy" decoding="async" />

[Kaydedilen dosyalar](/docs/match-studio/files/) · [3B tekrar](/docs/match-studio/replay/)
