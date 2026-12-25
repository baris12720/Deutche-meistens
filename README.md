# WSB Hamburg Mescid TV — Android TV / Fire TV (APK)

Hazır web uygulamasını (`app/src/main/assets/www`) tam ekran açar. 7/24 çalışacak şekilde tasarlandı.
APK'yı GitHub üretir (bkz. `../GITHUB-KURULUM.md`); Android Studio ile de derlenebilir
(Open → bu klasör → Build → Build APK).

## Fire TV'ye yükleme
1. Fire TV: Ayarlar → Fire TV'im → Geliştirici Seçenekleri → **Bilinmeyen kaynaklardan uygulama yükle** açık.
   (Görünmüyorsa Hakkında → cihaz adına 7 kez bas.)
2. Fire TV'ye **Downloader** uygulamasını kurun, APK linkini yazıp indirin ve kurun.
3. Uygulamayı **bir kez elle açın**. (Fire TV, hiç açılmamış uygulamaya "açılışta başla" izni vermez.)

## Elektrik kesilince kendiliğinden açılması (bir kez)
Bilgisayardan (aynı Wi-Fi, Fire TV'de ADB hata ayıklama açık):
```
adb connect FIRE_TV_IP:5555
adb shell appops set org.wsb.mescidtv SYSTEM_ALERT_WINDOW allow
```
Bu izin, uygulamanın arka plandan ekranı açabilmesini sağlar. Sonra fişi çekip takarak test edin.

## Nasıl "kapanmaz"?
- Ekran uyumaz (pencere bayrağı + WakeLock).
- Bir **bekçi servisi** her 10 saniyede uygulamanın ekranda olup olmadığına bakar; 30 saniyeden uzun süre
  görünmezse (kapatıldıysa, çöktüyse, başka uygulamaya geçildiyse) ekranı geri getirir.
- WebView çökerse ekran otomatik yeniden kurulur. Her gece 03:00'te sayfa kendini tazeler.
- Elektrik gelince TV/Fire TV açılır, uygulama kendiliğinden başlar. Uygulama güncellenince de yeniden başlar.

## Kendi kendini onarma (yıllarca müdahalesiz çalışma)
- **Saat düzelince yenileme:** Elektrik kesilince Fire Stick yanlış saatle açılabilir; internet saati düzeltince sayfa kendini yeniler (tarih, vakit, kandil bilgisi doğru güne gelir).
- **Donma bekçisi:** Ekran 2 dakika boyunca hiç değişmezse sayfa kendini yeniler (en sık 10 dakikada bir).
- **Gece 03:00 yenilemesi** artık tekrar döngüsüne girmez.
- Duyuruların bitiş tarihi 2099'a çekildi (önceden 2027/2030'da duyuru şeridi boşalacaktı); duyuru tarihleri yerel saate göre kontrol edilir.
- Çökme olursa ekran kendini yeniden kurar, bekçi servisi uygulamayı geri açar.

## Bilerek kapatmak (bakım için)
**Kumandada GERİ (Back) tuşunu 3 saniye basılı tutun.** Uygulama kapanır ve bekçi durur; TV'nin ayarlarına girebilirsiniz.
Uygulamayı yeniden açtığınızda ya da TV yeniden başladığında kendiliğinden yine çalışır.
Alternatif: Fire TV → Ayarlar → Uygulamalar → Yüklü uygulamaları yönet → WSB Mescid TV → **Durmaya zorla**.

## Namaz vakitleri ve internet
- Vakitler **Diyanet'in Hamburg tablosundan** alınır (gün içinde 15 dakikada bir kontrol). Yalnızca bugünün tarihli satırı kullanılır; listede bugün yoksa
  yedek kaynağa geçilir ve sol alttaki yazı hangi kaynağın kullanıldığını gösterir.
- Gelen Diyanet listesi (yaklaşık 30 gün) TV'nin belleğine kaydedilir; internet kesilse de resmi vakitler gösterilir.
- Yedek sıra: Diyanet listesi → AlAdhan (Diyanet yöntemi) → AlAdhan aylık kayıt (3 ay) → cihazın içindeki astronomik hesap.
  Astronomik hesap, internet varken Diyanet listesine göre kendini ayarlar; birkaç dakikadan fazla sapmaz.
- Diyanet listesinin kaynağı `namazvakti.mtopal.dev` adlı **üçüncü kişi** bir servistir (Diyanet'in kendi adresi değil).
  Kapanırsa uygulama otomatik olarak yedek sıraya geçer.
- Ayet ve hadisler (200+200) uygulamanın içindedir; internet gerekmez.

## Bayram, kandil ve Ramazan günleri
- Hicri takvim her gün internetten **Diyanet takvimiyle** (AlAdhan `calendarMethod=DIYANET`) güncellenir:
  bulunulan ay + sonraki 3 ay indirilir ve TV'nin belleğine kaydedilir. İnternet kesilse de kayıtlı resmi tarihler kullanılır.
- Veri alınamazsa ya da şüpheli gelirse (tarihler arası tutarsızlık) reddedilir; bu durumda yönetici panelindeki
  "Hicri tarih ayarı" değeri kullanılır.
- Cuma bilgisi ekrandan kaldırıldı.

## Dini günler (Kandil, Ramazan, Bayram ...)
- Geri sayım ekranında özel gün varsa altın çerçeveli büyük kart (tebrik metni, 4 dilde) çıkar; özel gün yoksa "Üç Ayların Başlangıcı · 36 gün kaldı" gibi bir sonraki özel günün adı ve kalan gün sayısı görünür.
- Alttaki duyuru şeridinde de aynı bilgi döner.
- Kandillerde kart, kandil gecesinin olduğu günün sabahından itibaren "Bu gece: ..." diye görünür. Bayram, Ramazan başlangıcı vb. için bir önceki gün "Yarın: ...", o günü de "Bugün" kartı gösterir.
- Tarihler Diyanet'in hicri takvimiyle hesaplanır (Diyanet listesinden alınan 30 günlük resmi hicri tarih esas alınır).

## Android TV kutuları için isteğe bağlı: "ana ekran" modu
Fire TV'de çalışmaz; Google/Android TV kutularında Home tuşunun da bu uygulamayı açmasını isterseniz:
```
adb shell pm enable org.wsb.mescidtv/.HomeAlias
```
Sonra Home'a basıp "WSB Mescid TV"yi varsayılan seçin. Geri almak için `pm disable` komutu.

## Yönetici paneli
- Kumandada **Menü** tuşu → PIN. Varsayılan PIN `1453`; **hemen değiştirin** (Ayarlar bölümünden). Eskiden her zaman çalışan gizli PIN'ler (1453, 0000) vardı, kaldırıldı;
  artık yalnızca sizin belirlediğiniz PIN açar. PIN unutulursa uygulamayı silip yeniden kurmak varsayılana döndürür.

## Eski Fire TV'ler (Fire OS 5) ve güvenlik sertifikaları
- Eski cihazlar yeni internet sertifikalarını (ör. Let's Encrypt) tanımayabilir. Bu cihazlarda uygulama vakit verisini kendi güncel sertifika
  listesiyle (`res/raw/ca_roots.pem`) kendisi çeker; böylece vakitler Diyanet'ten gelmeye devam eder.

## TV ayarları
Ekran koruyucu kapalı · uyku süresi "hiçbir zaman" · HDMI-CEC kapalı (Fire TV'nin TV'yi kapatmasını önler) ·
tarih/saat otomatik, saat dilimi Berlin · TV'nin kendi "otomatik kapanma/enerji tasarrufu" ayarı kapalı.

## Telefonda deneme
Telefonda yatay açılır; bekçi servisi ve otomatik başlama yalnızca TV/Fire TV'de çalışır, telefonda devre dışıdır.
Uygulama çökerse bir sonraki açılışta hata metni ekranda 60 saniye gösterilir; fotoğrafını çekip gönderin.
