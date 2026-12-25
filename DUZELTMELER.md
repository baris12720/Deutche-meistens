# Bu sürümde yapılan kontrol ve düzeltmeler

## Hadis listesi (200 → 200, 23 hadis değiştirildi)
Kaldırılanlar (zayıf/tartışmalı, mükerrer, ayet olup hadis diye yazılmış ya da kaynağı güvenilmez olanlar):
Cennet annelerin ayakları altındadır (zayıf rivayet) · İlim talep etmek farzdır · "Hasbiyallâhu" duası (Ebû Dâvûd 5081) ·
"Beş şeyden önce beş şey" (kaynağı yanlış) · "Tutumlu davranan darlık çekmez" · "Allah tövbe edenleri sever" (ayet) ·
Âyetel Kürsî sonrası cennet · "Kazayı ancak dua çevirir" · "Doğrularla beraber olun" (ayet, hadis değil) ·
"Sünnetimi seven beni sevmiş olur" · "Kardeşinin musibetine sevinme" · "Abdest sonrası salavat" ·
"Dua kabulü için bolluk günlerinde dua" (kaynak hatalı) · "Sadakanın en faziletlisi su" ·
"Ezanı duyup cemaate gelmeyen" · ve tekrar eden 8 hadis (öfke/güç, merhamet, ilim yolu, evleri kabir yapma, zafer sabırla beraberdir,
ahlak, Allah'a yaklaşma, mümin cana yakındır).
Yerlerine Buhârî ve Müslim'de geçen, sahihliği tartışılmayan hadisler eklendi.
Üç hadisin kaynak numarası düzeltildi.

## Ayet listesi
200 ayet, tekrar yok, Arapça metinler bağımsız bir kontrolle (harf iskeleti) karşılaştırıldı: kelime hatası bulunmadı.
Bir tercüme düzeltildi (Alak 96:1).

## Namaz vakitleri
- İnternet yokken kullanılan "aylık tablo" 30-60 dakika kayıyordu. Yerine astronomik hesap eklendi
  (Diyanet açıları + Diyanet düzeltmeleri). 28.10.2026 Hamburg değerleriyle birebir uyuşuyor.
- Eski gün önbelleği artık başka bir günün vakitlerini göstermiyor.

## Android
- Boş ekran riski giderildi (WebViewAssetLoader).
- Eksik `gradle.properties` ve Gradle sürüm dosyası eklendi (derleme hatası veriyordu).
- Elektrik kesintisinden sonra açılış için izin eklendi; WebView çökerse otomatik toparlanır.
- `www/` içindeki 40'tan fazla eski paket dosyası, iç içe zip'ler ve ekran görüntüleri silindi.
- Servis çalışanı (PWA önbelleği) APK içinde kapatıldı: eski sürümü önbellekten gösterme riski vardı.

## Son eklenenler (7/24 çalışma ve GitHub)
- Bekçi servisi: uygulama kapanırsa/çökerse 30 saniye içinde geri açılır; bilerek kapatma: Geri tuşu 3 sn.
- Elektrik gelince ve güncellemeden sonra otomatik başlama.
- Namaz vakitleri: bulunulan ay + sonraki 2 ay indirilip TV belleğine kaydedilir (internet kesilse de doğru vakit).
  Ayar (yöntem/şehir) değişirse eski kayıtlar silinip yeniden indirilir.
- GitHub Actions ile APK üretimi, sabit imza (güncellemeler eskinin üstüne kurulur), sabit indirme linki.

## Bayram / kandil güncellemesi ve Cuma
- Hicri tarih (bayram, kandil, Ramazan geri sayımı) artık internetten Diyanet takvimiyle güncelleniyor,
  3 ay cihazda saklanıyor. Önceki sürümde tarayıcının Suudi (Ümmü'l-Kurâ) takvimi kullanılıyor ve 1-2 gün fark çıkabiliyordu.
- Cuma bilgisi/saati ekranda gösterilmiyor (varsayılan kapalı).

## Telefonda çökme düzeltmesi
- Açılış adımları güvenli hale getirildi (bir adım hata verirse uygulama kapanmak yerine devam eder ya da hatayı ekranda gösterir).
- Çökme olursa hata metni kaydedilir ve sonraki açılışta ekranda gösterilir.
- Bekçi servisi ve açılışta başlama telefonlarda kapalı, yalnızca TV/Fire TV'de çalışır.

## Namaz vakti uyarısının üst üste binmesi (Fire TV)
- Neden: Fire TV'nin tarayıcısı/WebView'i yeni CSS gradyan sözdizimini (oklab) anlamıyor; uyarı penceresinin arka planı
  şeffaf kalıyor ve altındaki ekran görünüyordu. Tüm gradyanlar eski tarayıcıların anlayacağı biçime çevrildi ve
  tam ekran pencerelere düz arka plan rengi eklendi.

## Diyanet vakitleri
- Vakitler artık Diyanet tablosundan geliyor; liste cihazda saklanıyor, bugünün tarihi yoksa reddediliyor.
- İnternetsiz hesap, Diyanet listesine göre otomatik ayarlanıyor.

## Dini günler uyarısı
- Yeni tasarımda kandil, Ramazan ve bayram uyarısı hiç gösterilmiyordu (kod vardı ama ekrana bağlı değildi). Eklendi:
  geri sayım ekranında kart, alt duyuru şeridinde satır. Regaib, Mîrâc, Berât, Kadir Gecesi, Mevlid, Üç Aylar,
  Ramazan başlangıcı, iki bayram, Arefe, Hicrî Yılbaşı ve Aşûre günleri.
- Tarih satırındaki tekrar eden yazılar düzeltildi ("31 EKİM 2026 31 EKİM 2026", "20 20 CEMAZİYELEVVEL 1448 1448").
- APK içinde "7/24 TV modunu başlat" düğmesi gizlendi (ekranın uyanık kalması zaten uygulama tarafından sağlanıyor).

## Yıllarca müdahalesiz çalışma için
- Duyuruların bitiş tarihi 2030 ve 2027 idi (o yıldan sonra şerit boşalırdı) → 2099.
- Duyuru şeridi tarihi UTC'ye göre kontrol ediyordu (gece 00:00-02:00 arası bir gün kayıyordu) → yerel saat.
- Gece 03:00 yenilemesi, yenileme sonrası aynı dakikada tekrar tekrar yenileyebiliyordu → günde bir kez.
- Saat düzeltmesi ve donma bekçisi eklendi (sayfa kendini yeniler).

## Uygulama simgesi
- Başlatıcı simgesi ve TV ana ekran afişi WSB logosuyla değiştirildi (beyaz zemin üzerinde logo).

## Güvenlik ve eski cihaz uyumu
- Yönetici paneline her zaman giren gizli PIN'ler (1453, 0000) ve ekranda yazan PIN kaldırıldı; PIN değiştirmek artık gerçekten korur.
- Fire OS 5 gibi eski cihazlarda internet sertifikaları tanınmayabiliyordu (vakit verisi gelmeyebilirdi): uygulama bu cihazlarda
  vakit sunucularına kendi sertifika listesiyle bağlanıyor.

## Son istekler
- "Sıradaki özel gün · N gün kaldı" satırı hem geri sayım ekranından hem duyuru şeridinden kaldırıldı. Kandil, Ramazan ve bayram günlerinde uyarı kartı yine çıkıyor.
- Ezan uyarısında "ÖĞLE — VAKİT GİRDİ" başlığı ekranın ortasına alındı ve seçili dilde yazılıyor (önceden "DHUHR" yazıyordu).
- Ezan uyarısında kaynak satırındaki tekrar düzeltildi ("Enfâl Sûresi — Enfâl Sûresi 8:46" → "Enfâl Sûresi 8:46").

## Düzeltme (özel gün satırı) ve büyütme
- Yanlış anlaşılma düzeltildi: geri sayım ekranında "Üç Ayların Başlangıcı · N gün kaldı" satırı geri geldi, yalnızca "SIRADAKİ ÖZEL GÜN" etiketi kaldırıldı. Duyuru şeridindeki satır da geri geldi.
- Soldaki vakit listesi büyütüldü: vakit adları 27→35 px, saatler 42→56 px, satır yüksekliği 84→98 px.

## Yanlış gün saatleri (21 Aralık TV fotoğrafı)
- TV'de vakitler 4-9 dakika geç ve hicri tarih "23 Recep" (doğrusu 12 Recep) gösteriyordu: Diyanet listesinde bugünün tarihi bulunamayınca
  uygulama sessizce listenin ilk satırını (yaklaşık 11 gün sonrasını) alıyordu.
- Artık yalnızca bugünün gerçek tarihli satırı kullanılır (tarih alanı hangi biçimde gelirse gelsin okunur). Bugün listede yoksa sırayla
  AlAdhan (Diyanet yöntemi), kayıtlı vakitler, cihaz hesabı kullanılır; yanlış gün gösterilmez.
- Sol alttaki yazı artık gerçek kaynağı gösterir: "DİYANET RESMİ TAKVİMİ", "DİYANET YÖNTEMİ · YEDEK KAYNAK",
  "KAYITLI VAKİTLER (ÇEVRİMDIŞI)" veya "HESAPLANMIŞ VAKİTLER (ÇEVRİMDIŞI)".
