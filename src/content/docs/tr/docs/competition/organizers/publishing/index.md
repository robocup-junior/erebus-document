---
title: Kayıt ve yayınlama
---

Maçtan önce **HTML replay recording** seçeneğini aç. Maçtan sonra tekrarı açıp son puanı ve olayları kontrol et. Yayınlamadan önce organizatörün hangi paylaşımlara izin verdiğini doğrula.

[Maç olayları ve CSV dışa aktarımı](/docs/match-studio/events/) · [Harita incelemesi](/docs/match-studio/map-review/) · [Kaydedilen dosyalar](/docs/match-studio/files/)

`recording/` klasörünün tamamını bir web sunucusuna yükle. Örnekteki URL’yi maça göre düzenle. Sonuç sayfası puanı göstermek için `match-result.json` dosyasını okuyabilir.

```html
<iframe src="/matches/example/recording/replay.html"
        title="Erebus 3D" loading="lazy" allowfullscreen
        style="width:100%;height:720px;border:0"></iframe>
```

Yayınlanan sayfayı WebGL destekli ve internete bağlı bir tarayıcıda aç. İzleyicilerle aynı erişim haklarını kullanarak oynatmayı ve farklı anlara atlamayı dene.

[3B tekrar](/docs/match-studio/replay/) · [Yarışma ayarları](/docs/competition/organizers/)
