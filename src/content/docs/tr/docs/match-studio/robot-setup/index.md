---
title: Robot ayarları
---

Programını ve robotunu yüklemek için **Robot setup** düğmesine bas.

![Bir program ve bir robot yüklenmiş Robot setup paneli](../../../../docs/getting-started/robot-setup.png)

| Bölüm | Kullanım |
|---|---|
| **Controller** | **Load file**, robotunun programını yükler. Python dosyaları olduğu gibi yüklenir. C ve C++ programlarının önce derlenmesi gerekir. |
| **Robot JSON** | **Load file**, robotunu, yani [Robot Customizer](/docs/robot/customizer/) ile yapılan `.json` dosyasını yükler |
| **Keep files after Reset** | Oyun sıfırlandığında programını ve robotunu yüklü tutar. Varsayılan olarak açıktır. |
| **Reload before Run** | Her maçı başlattığında programını **Original controller file** üzerinden yeniden yükler, böylece son değişikliklerin kullanılır. Webots'u çalıştıran bilgisayardaki dosyanın yolunu yaz. |
| **Remote mode** | Webots dışında çalışan bir programın robotu kontrol etmesini sağlar. Bkz. [Uzaktan Denetleyici](/docs/competition/remote-controller/). **Keep on Reset**, oyun sıfırlandığında bunu açık tutar. |
| **Docker project path** | Denetleyicini **Run Docker** ile bir kapsayıcıda çalıştırmak için `Dockerfile` içeren klasör. Bkz. [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) deposu. Bu isteğe bağlıdır. |

**Varsayılan** · Keep files after Reset (Açık) · Reload before Run (Kapalı) · Remote mode → Keep on Reset (Kapalı)

| Keep files after Reset | Reload before Run | Sonraki maç |
| --- | --- | --- |
| Kapalı | Kapalı | İki dosyayı da yeniden yükle. |
| Açık | Kapalı | İki kopya da yeniden kullanılır. Özgün dosyalardaki değişiklikler dikkate alınmaz. |
| Kapalı | Açık | Denetleyici diskten yeniden yüklenir. Robotun JSON dosyasını tekrar seç. |
| Açık | Açık | İki kopya da korunur ve denetleyici diskten güncellenir. |

**Original controller file** alanına Webots’un çalıştığı bilgisayardaki dosya yolunu gir. Göreli yollar Erebus proje klasöründen başlar. Tarayıcıdan dosya seçtiğinde yalnızca bir kopyası yüklenir.

Yeniden yükleme yalnızca yeni bir yerel maç başlatıldığında yapılır. Duraklatılan maça devam ederken ve **Remote mode** kullanırken bu adım atlanır. Dosya bulunamazsa **Robot setup** bölümündeki yolu kontrol et. Program hataları için Webots konsoluna bak.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · uzantısız, derlenmiş çalıştırılabilir dosya

<img src="/images/erebus/setup-walkthrough.gif" alt="Robotu ayarlama, denetleyiciyi yeniden yükleme ve dünya arama" width="900" height="964" loading="lazy" decoding="async" />

[Gelişmiş ayarlar](/docs/match-studio/advanced-setup/) · [Dünyalar](/docs/match-studio/worlds/)
