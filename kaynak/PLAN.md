# İngilizce B1 uygulaması — A1 ve A2 müfredatı, çalışma düzeni

Bu dosya, yeni ders yazan her sohbetin ilk okuyacağı dosyadır. Teknik akış `kaynak/README.txt` içindedir.

## Durum (7 Aralık 2026, Sürüm 5)

- Yayında: Ders 1–100 (Ünite 1–17), **Sürüm 5 · A2 tamam · 100 ders**. A1 ve A2 tamam. Adres: https://ahmet571-es.github.io/ingilizce/
- 11 Aralık 2026: internetsiz kullanım ("Sesleri telefona indir", sesler kalıcı önbellekte) ve ilerleme yedeği (yedek kodu, başka telefonda geri yükleme) eklendi; WhatsApp bağlantı önizlemesi (kapak.jpg) eklendi. Ders verisi, soru sırası, seviye testi ve ses numaraları değişmedi (same.py). Denemeler: swtest.py yedi durum tamam (yayındaki sürümden geçişte ilerleme ve sesler korunuyor), offtest.py tamam (5095 ses indi, internetsiz üç derste ses çaldı, yarıda kesilen indirme kaldığı yerden sürdü, yedek başka tarayıcıda aynı ilerlemeyi getirdi), uitest.py 100 ders hata 0 taşma 0. Sürüm yazısı değişmedi. Gerçek telefonda ve iPhone'da denenmedi.
- 11 Aralık 2026 (öğleden sonra): ana ekran amblemi kullanıcının isteğiyle tek seviye yerine seviye aralığını gösteriyor: “A1 – A2” (B1 dersleri gelince kendiliğinden “A1 – B1” olur; tek seviyeli yedek dosyalarda eski tek seviye amblemi). Çentikler aralıktaki 100 dersin hepsi. Giriş: A1, çizgi, A2 sırayla çizilir; sonra 6 sn'lik döngüde ışık A1'den A2'ye yürür. Hareket azaltma açıksa durağan. Ders verisi değişmedi (same.py), swtest tamam.
- Sayılar: 100 ders, 5191 soru (A1 2079, A2 3112), seviye testinde ayrıca 166 soru (A1 66, A2 100), 5095 ses kaydı (numara 1–5095). A2 derslerinde 73 okuma parçası, 72 uzun dinleme, 477 yazarak boşluk doldurma.
- İkinci A2 birleştirmesi (7 Aralık 2026): `unite-13`, `unite-14`, `unite-15`, `unite-16`, `unite-17` dalları bu sırayla `main`e alındı (`git merge --no-ff`; dallar Sürüm 4'ün `main`inden açılmıştı, yalnız ders dosyası ve ses eklediklerinden çakışma çıkmadı). Dallardan 1694 ses dosyası geldi; 41 ad iki dalda birden vardı ve git çakışma vermediği için bayt bayt aynıydı, yani 1653 yeni kayıt; hiçbirinin adı yayında yoktu. Yeni sesler 3443–5095 numaralarını aldı (deneme derlemesindeki numaralarla son derlemeninkiler aynı). `kaynak/ses/` sesler `a/` altına numarayla taşındıktan sonra silindi. `meta.py`: Ünite 13–17 `"lv": "A2"` ile eklendi (başlık ve alt başlık bu dosyadaki tablolardan), `road` metni ve sürüm yazısı güncellendi, seviye testine 25 konu dersi için 50 A2 sorusu eklendi (Ders 89–93'ün on sorusu Ünite 16 dalının `l89.py` başındaki önerisi; hepsi `tools/plscan.py` ile denetlendi: sorunun dersine kadar öğretilmemiş kelime 0). Ünite 16 dalının Ünite 13 ve 15'e yaptığı iki gönderme doğrulandı: Ders 75 “What does it look like?” öğretiyor, Ders 84 kelime kartında “a monthly pass” var.
- “Excuse me” okunuşu (A1): ses motoru excuse'u isim gibi (“ekskyuus”) okuyor. A2 dalları bunu `PHON` ile düzeltmişti; A1'de yayındaki 24 kayıt (13 kayıt, 11 diyalog: numara 28, 29, 31, 50–55, 348, 453, 455, 477–479, 747, 758, 761, 762, 766, 842–845) yanlıştı. Kanıt: yayındaki “Excuse me.” kaydı (50) düzeltmesiz fonemlerle yeniden üretilince bayt bayt aynı çıktı. 24 kayıt aynı numaralarla, aynı seslerle (af_heart; diyaloglarda af_heart + am_michael) “ekskyuuz” okunuşuyla yeniden üretildi; her biri düzeltilmiş fonemlerle yeniden üretimle bayt bayt aynı (yani düzeltme gerçekten uygulandı) ve konuşma tanıma denetiminden geçti. `PHON` satırları l10, l11, l12, l14, l16, l22, l25, l26, l30 sonunda. Ders 1–40'ın soruları ve sırası değişmedi; yalnız bu 24 ses dosyası değişti.
- Eş yazımlı kelime taraması (yeni betik `tools/phoncheck.py`, 5926 ses metni, 100 ders): excuse, use, read, live, lives, close, separate, permit, refund, transfer, contract, project, subject, discount, address, minute, wind, does, résumé, Mr / Mrs / Ms. Bir yanlış daha bulundu ve düzeltildi: yeni kayıt “Until then, please use the stairs.” (Ders 82, numara 4909) use'u isim gibi (“yuus”) okuyordu; `l82.py` sonuna `PHON` yazıldı, yeniden üretildi. Geçmiş zamandaki read'lerin hepsi “red”, öbürleri doğru.
- Bulunan ve düzeltilen uygulama hatası (Sürüm 4'te de vardı): `app.js` her çalınan ses için bir Audio öğesi saklıyor ve hiç bırakmıyordu. Chrome bir sayfada 1000 ses öğesinden sonrasını engelliyor (“too many WebMediaPlayers”); denemede yayındaki sürümde 1000 farklı sesten sonra yeni sesler çalmadı (telefonda sınır daha düşük olabilir). Artık en son kullanılan 24 ses saklanıyor (`keepA`, `ACN`). Deneme betiği `tools/audiocap.py`: 1100 farklı ses çalındı, saklanan öğe 25, son ses çalıyor, engel 0 (yayındaki sürümde aynı denemede 101 engel, son ses çalmadı).
- Denemelerde düzeltilen: `tools/uitest.py` 100 derste tarayıcının belleğini dolduruyordu (bütün dersleri tek çağrıda çözen ve 360 px'te ölçen bölümler; Chromium süreci 3,9 GB'ta öldü). Ders ders ayrı çağrıya bölündü. `tools/a2test.py` 17 üniteye göre güncellendi, “A2 tamam” (u17) rozeti denetimi eklendi. `tools/same.py` son satırı artık birleştirmedeki ön eki de karşılaştırıyor.
- Denetimler (7 Aralık 2026, son derleme): `build.py` hatasız, eksik ses 0. Ders 1–70, seviye testinin ilk 116 sorusu, Ünite 1–12 ve eski 3442 ses numarası yayındakiyle aynı (`same.py` ön ek). Aynı dosya adına düşen farklı metin (`sameid.py`, 100 ders): 0. Geniş kelime taraması (`scan.py 71`): “YENİ” satırlarının hepsi izinli özel adlar, kabul edilen yazım çeşitleri (okay, post code, user name, neighbor's, toward, enroll, resume, learnt), -er çekimi (taller, louder), kısaltma cevapları ('s, 'm) ya da bilerek yanlış kurulmuş seçenekler (include, allowing, shelfs, teached); düzeltilecek bir şey çıkmadı. `keycheck.py 71`: 23 satır, hepsi Türkçe cevaplı soru (hata değil). Ekran denemesi (`uitest.py`): Ders 71–100 gerçek tıklamalarla GitHub sürümünde (son derleme) ve Claude bağlantısında baştan sona çözüldü, 1543 sorunun hepsi doğru; 100 dersin bütün soruları motorla çözüldü (yanlış sayılan 0), 360 px ekranda 5619 adımda taşma 0, hata 0. Ses yerinde denetimi (`sescheck.py`): GitHub 5095 / 5095, Claude bağlantısı 5095 / 5095, A1 dosyası 1710 / 1710 (A2 sesleri o dosyada bilerek yok). A2 davranışları (`a2test.py`, gerçek 100 ders): 48 / 48. Tam ses denetimi (`audit.py`): 1653 yeni kayıt için çalıştırıldı (yaklaşık 80 dakika, ekran denemeleriyle aynı anda): hepsi metniyle uyuşuyor (uyuşmayan 0). Yeniden üretilen 25 kayıt (A1'deki 24 “Excuse me” kaydı ve Ders 82'deki use kaydı) son derlemenin yayın klasöründen ayrıca dinlendi: 25 / 25. Değişmeyen eski 3418 kayıt yeniden dinlenmedi (7 Aralık 2026 sabahki denetimde hepsi geçmişti). Konuşma tanıma okunuş farkını göremediği için okunuşlar ayrıca `phoncheck.py` ile fonemden denetlendi (yukarıda).
- Yayın (7 Aralık 2026): `main` ve `gh-pages` gönderildi (commit 60274f8 ve bu notun commit'i; sayfa ve sesler ilk commit'te). Claude bağlantısı iki adımda güncellendi: önce değişen 9 eski paket (p/10, 11, 12, 14, 16, 22, 25, 26, 30: düzeltilen “Excuse me” sesleri) ve p/71–85, sonra p/86–100 ve `index.html` (ara sürüm eski sayfayla da tutarlı kaldı); öbür 61 paket ve ikon yayındakiyle aynı olduğu için gönderilmedi (sha256 ile karşılaştırıldı). Bağlantıda artık 102 dosya var; yüklenenlerin sha256'sı yerel derlemeyle aynı. Bağlantı sayfasına artifact sunucusunun istediği arama özeti (`claude:search`) eklendi (`build.py`, yalnız bu sürümde; GitHub sayfası değişmedi). Canlı adres 8 Aralık 2026'da kullanıcının Chrome'unda denetlendi: sayfa “Sürüm 5 · A2 tamam · 100 ders”, 100 ders, 17 ünite, 166 test sorusu, 5095 ses; sunucudaki `index.html` ve `sw.js` yereldekiyle bayt bayt aynı; 5095 sesin hepsi indi (sorunlu 0) ve hepsi yereldekiyle bayt bayt aynı (düzeltilen 24 A1 sesi dahil). Bu tarayıcıda önce Sürüm 4 açıldı (cihazdaki kopya), yeni sürüm arkada kuruldu ve sayfa yenilenince Sürüm 5 geldi; kullanıcının ilerlemesi yerinde kaldı. Denetim için indirilen sesler tarayıcı önbelleğinden silindi.
- Tek dosyalı yedek seviye başına ayrı dosyadır: Sürüm 5 ile `Ingilizce-A1-dersleri.html` (32,0 MB, 40 ders, 1710 ses) ve `Ingilizce-A2-dersleri.html` (79,9 MB, Ders 41–100, 3458 ses: A2 dersleri ve tekrar bölümlerinde geçen A1 sesleri). A2 dosyası telefonda ağır açılır (100 ders ölçümünde 78 MB'lık dosya için 6 saniye ve 116 MB bellek tahmini, “100 derste açılış hızı”); asıl dağıtım bağlantıdan yapılır, dosya yedektir. Dosyalar depoda tutulmaz; `build.py --single` ile üretilir ve kullanıcıya gönderilir.
- Denenmeyenler: gerçek telefon ve iPhone (Safari); ses öğesi sınırının telefondaki değeri; iki seviye dosyasının aynı telefonda ilerlemeyi paylaşıp paylaşmadığı.
- Sıradaki işler: A2 tamam. Sırada B1 var (plan 80 ders, `meta.py` `lvplan`): önce B1 müfredatı bu dosyaya yazılır (A2'de olduğu gibi ders yazmadan), sonra gerekirse motor hazırlığı (180 derste sayfa yaklaşık 3,1 MB olur; “100 derste açılış hızı” 3. maddesine göre yeniden ölçülmeli), sonra dalgalar ve birleştirmeler. Bu sıralama önerisidir; kullanıcı değiştirebilir.

### Önceki durum notları (Sürüm 4 ve öncesi)

- Birinci A2 birleştirmesi (7 Aralık 2026): `unite-8`, `unite-9`, `unite-10`, `unite-11`, `unite-12` dalları bu sırayla `main`e alındı (dallar Motor hazırlığının 1. bölümünden açılmıştı; yalnız ders dosyası ve ses eklediklerinden çakışma çıkmadı, motor dosyaları `main`deki hâliyle kaldı). Dallardan 1787 ses dosyası geldi; 41 ad iki dalda birden vardı ve hepsi bayt bayt aynıydı, yani 1732 yeni kayıt; hiçbirinin adı yayında yoktu. Yeni sesler 1711–3442 numaralarını aldı. Birleştirmede ses üretilmedi. `kaynak/ses/` sesler `a/` altına numarayla taşındıktan sonra silindi. `meta.py`: Ünite 8–12 `"lv": "A2"` ile eklendi (başlık ve alt başlık bu dosyadaki tablolardan), `road` metni güncellendi, seviye testine 25 konu dersi için 50 A2 sorusu eklendi (her biri yalnız o derse kadar öğretilmiş kelimelerle).
- Birinci birleştirmenin denetimleri (7 Aralık 2026): `build.py` hatasız. Ders 1–40, A1 seviye testi ve eski 1710 ses numarası yayındakiyle birebir aynı. Aynı dosya adına düşen farklı metin (`tools/sameid.py`, 70 dersin bütün ses metinleri, “A2 ses notları”ndaki çiftler dahil): yok. Geniş kelime taraması (`scan.py 41`): “YENİ” satırlarının hepsi izinli özel adlar, Ders 53'ten sonra -er / Ders 54'ten sonra -est çekimleri, kabul edilen yazım çeşitleri (cafe, seatbelt, hardworking) ya da bilerek yanlış kurulmuş seçenekler (gooder, famousest, willn't …); düzeltilecek bir şey çıkmadı. `keycheck.py 41`: yalnız Türkçe cevaplı ve iki boşluklu sorular (hata değil). Ekran denemesi (uitest.py): Ders 41–70 gerçek tıklamalarla iki yayında da (GitHub ve Claude bağlantısı) baştan sona çözüldü, hepsi doğru; 70 dersin bütün soruları 360 px ekranda 3946 adımda ölçüldü, taşma yok; Ders 1–40 da bu sohbette GitHub sürümünde gerçek tıklamalarla çözüldü. Ses yerinde denetimi (sescheck.py): GitHub 3442 / 3442, Claude bağlantısı 3442 / 3442, A1 dosyası 1710 / 1710 (A2 sesleri o dosyada bilerek yok). A2 davranışları gerçek A2 dersleriyle (`a2test.py`, A2 test soru sayısı artık sayfadan okunuyor): 46 / 46 (amblem A1→A2, 60 çentik, u1–u12 rozetleri, kapalı üniteler, seviye testinin beş yolu, A1 ve A2 dosyaları). Tam ses denetimi (audit.py) 1732 yeni kayıt için çalıştırıldı: hepsi metniyle uyuşuyor (uyuşmayan 0); eski 1710 kayıt değişmediği için yeniden dinlenmedi (7 Aralık 2026 sabahki denetimde hepsi geçmişti). Konuşma tanımanın göremediği okunuş farkları (read / red, trousers, refund, use, Excuse me, SIM, graduate) dalların kendi `PHON` düzeltmeleriyle üretilmişti; birleştirmede yeniden dinlenmedi.
- Yayın (7 Aralık 2026): `main` ve `gh-pages` gönderildi; Claude bağlantısına `index.html` ve yeni 30 ses paketi (p/41–70) gönderildi, eski 40 paket ve ikon yayındakiyle aynı olduğu için gönderilmedi (sha256 ile karşılaştırıldı). Canlı adres kullanıcının Chrome'undan denetlendi: sürüm yazısı “Sürüm 4 · A2 ilk yarı · 70 ders”, 3442 ses dosyasının hepsi açılıyor, toplam boyut yerel derlemeyle aynı (50.508.570 bayt). Gerçek telefonda ve iPhone'da denenmedi.
- Birleştirmede düzeltilen: `tools/uitest.py` okuma parçası kutuya sığdığında gizli olan “Tamamını göster” düğmesine tıklamaya çalışıp takılıyordu (gerçek A2 parçaları 390 px ekranda kutuya sığıyor; düğme bilerek gizli). Artık düğme görünürse tıklanıyor. Uygulamada ve derslerde hata bulunmadı.
- Birleştirme sohbeti (3 Aralık 2026): `unite-4`, `unite-5`, `unite-6`, `unite-7` dalları bu sırayla `main`e alındı. Dallardan 1035 yeni ses geldi (adı yayında zaten bulunan 11 kayıt alınmadı), bir kayıt (`w_were`) birleştirmede üretildi; yeni sesler 675–1710 numaralarını aldı.
- Birleştirmede bulunan hata: Ders 37'nin kelime kartındaki “were”, dosya adı Ders 4'teki “We're” ile aynı olduğu için o kaydı çalıyordu. Adlı kayıt `w_were` ile düzeltildi (ayrıntı `kaynak/README.txt`, “Adlı kayıtlar”).
- 3 Aralık birleştirmesinde tam ses denetimi (audit.py) kullanıcının isteğiyle çalıştırılmadı; her dersin istediği ses dosyasının yerinde olduğu ve açıldığı doğrulandı (tools/sescheck.py). Dalların sesleri kendi sohbetlerinde tek tek denetlenmişti.
- A2 müfredatı yazıldı (7 Aralık 2026): Ders 41–100, Ünite 8–17; her ders için başlık, dilbilgisi ve yeni kelimeler aşağıda “A2 müfredatı” bölümünde. O sohbette ders yazılmadı, kod yazılmadı, yayındaki uygulamaya dokunulmadı; yalnız bu dosya değişti.
- Motor hazırlığının birinci bölümü yapıldı ve yayınlandı (7 Aralık 2026): yeni soru türleri (okuma parçası, yazarak boşluk doldurma, uzun dinlemede “Yavaş dinle” ve “Dinlediğin metni gör”), ses denetiminin A2'ye hazırlanması, okunuş düzeltmesi (PHON) ve açılışın önbellekten yapılması. Ders 1–40'ın verisi değişmedi (derleme çıktısındaki ders verisi yayındakiyle birebir aynı). 40 dersin 2079 sorusu yeni motorla gerçek tıklamalarla baştan sona çözüldü, 360 px ekranda 2247 adımda taşma ölçüldü: hata yok; ses yerinde denetimi (sescheck.py) iki yayın için de 1710 / 1710. Tam ses denetimi (audit.py) yeniden çalıştırıldı: yayındaki 1710 kaydın hepsi metniyle uyuşuyor (3 tarih kaydı önce “5 June” yazımı yüzünden uyuşmadı görünüyordu; karşılaştırmaya tarih kuralı eklenince geçti). Ayrıntı: “Motor hazırlığı” başlığı ve `kaynak/README.txt`.
- Motor hazırlığının ikinci bölümü yapıldı ve yayınlandı (7 Aralık 2026): amblem seviyeye göre değişiyor (A1, A2, B1; çentikler o seviyenin dersleri), ünite rozetleri ünite listesinden geliyor (Ünite 8–17 rozetleri ve “A2 tamam” hazır), dersleri biten üniteler ana ekranda kapalı geliyor, seviye testi iki aşamalı (önce A1, hepsi doğruysa A2), tek dosyalı yedek seviye başına ayrı dosya. Ders 1–40'ın verisi değişmedi (derleme çıktısındaki dersler, soru sırası, seviye testi ve ses numaraları yayındakiyle birebir aynı). 40 dersin 2079 sorusu iki yayında da (GitHub ve Claude bağlantısı) gerçek tıklamalarla baştan sona çözüldü, 360 px ekranda 2247 adımda taşma ölçüldü: hata yok. Ses yerinde denetimi 1710 / 1710 (GitHub, Claude bağlantısı, A1 dosyası). Service worker denemesi (yayındaki sürümden yeni sürüme geçiş dahil, yedi durum): hepsi tamam. A2 davranışları sahte A2 dersleriyle denendi: 46 / 46. Ses kaydı değişmedi, tam ses denetimi (audit.py) bu yüzden yeniden çalıştırılmadı. Sonuçlar ve ayrıntı: “Motor hazırlığı” başlığı.
- Açılış hızı 100 ders için ölçüldü (7 Aralık 2026): telefonun kendi işi yarım saniye dolayında kalıyor; asıl yavaşlama zayıf bağlantıda indirmede. Ölçüm ve öneri “A2 müfredatı” içinde “100 derste açılış hızı” başlığında.
- Claude bağlantısı (artifact "İngilizce B1") sesleri tek tek dosya olarak değil ders paketleri olarak taşır (bir sürüm en çok 512 dosya tutabiliyor); ayrıntı `kaynak/README.txt` içinde.
- Ana ekran başlığı (3 Aralık 2026, kullanıcının isteğiyle): yazılar kaldırıldı, yerine A1 ödül amblemi kondu (defne dalları, yıldız, çizilerek gelen “A1”; çevredeki 40 çentik 40 derstir, biten dersin çentiği altın yanar). Kod: `app.js` içinde `heroA1()`, stil: `style.css` içinde `.hero.a1`. `meta.py`deki `kick`, `h1`, `sub` alanları ana ekranda artık kullanılmıyor. 7 Aralık 2026'da seviye amblemine çevrildi: ortadaki yazı sıradaki dersin seviyesidir (A1, A2, B1 çizimleri hazır), çentikler o seviyenin plandaki dersleridir (`meta.py` `lvplan`: A1 40, A2 60, B1 80; hazır olmayan dersin çentiği soluk). Kod: `app.js` içinde `emblem()` ve `GLYPH`.

## Kullanıcının yazacağı cümleler

| Kullanıcı ne yazar | Sohbet ne yapar |
|---|---|
| `İngilizce B1 uygulaması` | Sıradaki işi (bu dosyadaki "Durum"a göre) yapar; sonunda "Durum"u günceller. Soru sormadan başlar. |
| `İngilizce B1 uygulaması: motor hazırlığı` | Ders yazmaz. “A2 müfredatı” içindeki “Motor hazırlığı” listesinin kalan maddelerini uygular (birinci bölüm 7 Aralık 2026'da yapıldı), 40 dersi yeniden dener, yayınlar. |
| `İngilizce B1 uygulaması: Ünite N` | Paralel çalışma: yalnız Ünite N'nin derslerini kendi dalında yazar (aşağıdaki kurallar). Yayınlamaz. |
| `İngilizce B1 uygulaması: birleştir` | Paralel dalları sırayla birleştirir, sesleri numaralar, dener, yayınlar. A2'de iki kez yapılır: Ünite 8–12, sonra Ünite 13–17 (“A2 birleştirme notları”). |

## Değişmez kurallar (her ders için)

1. Bir derste yalnız o derse kadar öğretilmiş kelimeler ve o dersin aşağıda yazılı yeni kelimeleri kullanılır. Yeni kelime uydurulmaz; gerekiyorsa önce bu dosyaya eklenir.
2. Ders yapısı Ders 8–11 ile aynıdır: tekrar bölümü (7 soru), dört konu bölümü (her biri bir mini anlatımla başlar), karma tekrar. Ünite sınavı Ders 12 gibidir.
3. Her derste: 45–55 soru, en az 3 "dinle ve yaz", en az 1 "dinle ve cümleyi kur", 1 "dinle ve tekrar et" kartı, 1 sıralanacak diyalog.
4. Açıklamalar Türkçe, kısa, sıfırdan başlayan birine göre. Okunuşlar Türkçe harflerle.
5. Yayımlanmış bir derste soru sırası değişmez; düzeltme yerinde yapılır, ekleme sona yapılır.
6. Her ses kaydı konuşma tanıma denetiminden geçmeden yayına girmez.
7. B1 sözü dürüst kalır: uygulama dilbilgisi, kelime, dinleme ve yazmayı çalıştırır; konuşma pratiği ayrıca gerekir.
8. Harf harf söylenen metinler, numaralar ve şifreler düz metin olarak değil adlı kayıt olarak verilir (`DIALOGS` içinde `sp_<kelime>`, `n_<numara>`; soruda `lau`, `ktyp` ya da `say="@ad"`). Tek harf kayıtları `@h_a` … `@h_z` Ders 15'te yayınlandı; yeniden üretilmez, her derste kullanılabilir.
9. Seçeneklerde ve cevaplarda da yalnız öğretilmiş kelimeler kullanılır (bilerek yanlış kurulmuş biçimler, örneğin “He cans”, serbesttir).

## Paralel çalışma kuralları (`…: Ünite N` sohbetleri)

- Dal adı: `unite-N` (`main`den açılır). `main` ve `gh-pages` dallarına dokunulmaz, hiçbir şey yayınlanmaz.
- Eklenen dosyalar yalnız şunlardır: `kaynak/lNN.py.txt` (ünitenin 6 dersi) ve `kaynak/ses/<ad>.mp3` (o derslerin yeni sesleri, ADLA; numara verilmez).
- Dokunulmayacak dosyalar: `index.html`, `a/`, `kaynak/audiomap.json`, `kaynak/meta.py.txt`, `kaynak/build.py.txt`, bu dosya.
- Sohbet kendi çalışma alanında derslerini geçici olarak derleyip doğrulamayı (build.py) ve ekran denemesini (uitest.py) çalıştırır; hatasız geçmeden dalı göndermez.
- Tekrar bölümlerinde yalnız önceki ünitelerin bu dosyadaki kelimeleri kullanılır (o üniteler henüz yazılmamış olsa bile liste bağlayıcıdır).
- Sohbet sonunda kullanıcıya: dal adı, ders sayısı, soru sayısı, ses sayısı ve varsa takılan sesler bildirilir.
- A2 iki dalgada yazılır: birinci dalga Ünite 8–12, ikinci dalga Ünite 13–17. İkinci dalga, birinci dalga `main`e alındıktan sonra başlar. A2 ünitesi yazan sohbet “A2 için ek kurallar” ve “A2 ses notları”na da uyar; adlı kayıtların adı ders numarasıyla başlar (örnek `d47a`).

## Birleştirme sohbeti

1. `unite-N` dallarını ünite sırasıyla `main`e alır; `meta.py`ye üniteleri, `build.py`deki NEW listesine dersleri ekler.
2. `kaynak/ses/` altındaki sesleri `site/audio/`ya taşır; build yeni numaraları `audiomap.json`a sondan ekler. Adı `audiomap.json`da zaten bulunan bir ses (örneğin Ünite 3'te yayınlanan `yesido`) dallardan alınmaz; yayındaki kayıt ve numarası geçerlidir.
   Paralel dallar Ünite 3 yayınlanmadan açıldı: tekrar bölümlerindeki Ünite 3 kelimeleri yukarıdaki "Şimdiye kadar öğretilenler" listesiyle karşılaştırılır; `dsl.py`, `build.py`, `gen.py`, `audit.py`, `uitest.py` için `main`deki sürüm geçerlidir. `meta.py`deki seviye testine her yeni konu dersi için iki soru eklenir.
3. Öğretilmemiş kelime taramasına, tam ses denetimine (audit.py) ve ekran denemesine bakar; hataları düzeltir.
   Ayrıca: aynı dosya adına düşen farklı metin var mı diye bakar (kesme işareti atıldığı için “were” = “We're”; ayrıntı README.txt; betik: `tools/sameid.py`). Geniş kelime taraması `tools/scan.py` (seçenekler ve cevaplar dahil), cevap anahtarı tutarlılığı `tools/keycheck.py`, seslerin yerinde olması `tools/sescheck.py` ile denetlenir.
4. `main` ve `gh-pages`e gönderir, Claude bağlantısını (artifact "İngilizce B1") günceller, tek dosyalı yedekleri üretir (`build.py --single`, seviye başına bir dosya), "Durum"u günceller.

## Şimdiye kadar öğretilenler (Ders 1–100)

Ders 41–100 (Ünite 8–17): aşağıdaki “A2 müfredatı” bölümündeki ünite tablolarında ders ders yazılıdır; hepsi yayında (Ders 41–70 Sürüm 4, Ders 71–100 Sürüm 5, 7 Aralık 2026). B1 dersleri yazılırken bu tablolar ve yayındaki Ders 1–100 öğretilmiş sayılır; bir kelimenin derste gerçekten nasıl kullanıldığına `kaynak/l41.py.txt` … `l100.py.txt` dosyalarından bakılır.

Ders 19–40 (Ünite 4–7): aşağıdaki ünite tablolarında ders ders yazılıdır; hepsi yayında. A2 dersleri yazılırken bu tablolar ile aşağıdaki iki paragraf birlikte “öğretilmiş” sayılır.

Ders 13–18 (Ünite 3): have, has · don't have, doesn't have · Do you have…? Does he have…? · Yes, I do. No, I don't. Yes, he does. No, he doesn't. · and, but, any, for (for two nights), some, with, without · can, can't · Can you…? Can I…? Can I have…? · Yes, I can. No, I can't. · I'd like…, I would like… · Would you like…? · Yes, please. No, thank you. · otel (reservation, room, key, bed, single room, double room, night, wifi, password) · eşya ve para (money, card, cash, pen, charger, towel) · alfabenin 26 harfi (Z “zii”), spell, first name, surname, number, phone number, room number, zero, email, at, dot, again · ali@mail.com (“ali at mail dot com”), soyadı Kaya · fiiller (speak, help, pay, see, open, come) · English, Turkish, a little, of course, by card, in cash · kafe (coffee, tea, water, milk, sugar, bread, cheese, sandwich, soup, menu, the bill) · kalıplar (I have a reservation. Here is your key. What is the wifi password? How do you spell it? Again, please. Can you help me? Can I pay by card? Anything else? That's all. Can I have the bill, please?).

Ders 1–12: to be (am, is, are; olumsuz; soru; kısa cevap) · I, you, he, she, it, we, they · my, your, his, her, our, their · a, an, the · çoğul -s · sayılar 1–100 · this, that · what, where, how, how old, how much · from, in, on the left, on the right, next to, near here, over there, here · there is, there are, Is there…? · meslekler (student, teacher, doctor, nurse, lawyer, engineer, artist) · ülkeler (Türkiye, Germany, England, Canada) · sıfatlar (happy, tired, ready, busy, good) · yolculuk (passport, ticket, bag, visa, airport, gate, exit, toilet, bus, station, taxi, hotel) · şehir (bank, hospital, pharmacy, supermarket, restaurant, university) · para (dollar, euro) · kalıplar (Hello, Hi, Good morning, Good night, Goodbye, Bye, Yes, No, Please, Thank you, Thanks, Nice to meet you, No problem, Here you are, Welcome to…, Excuse me, Sorry, You're welcome) · book, phone, name.

### Ders 1–12 (Ünite 1–2), ders ders

| Ders | Başlık | Konu |
|---|---|---|
| 1 | Merhaba! | Selamlaşma · I am, You are · My name is |
| 2 | O kim? | He, She, It · meslekler · a / an |
| 3 | Biz, siz, onlar | We, They · çoğul -s · sayılar 1–10 |
| 4 | Değilim | I'm, He's · dört sıfat · not, isn't, aren't |
| 5 | Soru sormak | Are you…? Is he…? · kısa cevaplar · What is your name? |
| 6 | Nerelisin? | Where are you from? · ülkeler · in · this, that |
| 7 | Tanışma sınavı | Altı dersin karması · kendini beş cümleyle tanıt |
| 8 | Pasaport, lütfen | his, her, our, their · pasaport, bilet, çanta · Here you are |
| 9 | Kaç yaşındasın? | sayılar 11–100 · How old are you? · How much is it? |
| 10 | Kapı nerede? | the · Where is…? · on the left, on the right, next to · Excuse me |
| 11 | Var mı? | There is, There are · şehirde altı yer · Is there…? · near here |
| 12 | Yolculuk sınavı | Ders 8–11'in karması · havaalanından şehre |

### A1 kelime dökümü (yayındaki 40 dersin kaynak dosyalarından çıkarıldı, 7 Aralık 2026)

Kelime kartlarında, bilgi kartlarında, ses metinlerinde, cümle kurma ve sıralama sorularında ve yazma cevaplarında geçen bütün İngilizce kelime biçimleri sayıldı: 521 biçim. Harf adları, e-posta parçaları (mail, com), sıra eki parçaları (st, th) ve bilerek yanlış kurulmuş bir biçim (he're) dışındaki 492 biçim aşağıda abece sırasıyla yazılıdır. Yukarıdaki özetlerde adı geçmeyip derslerde kullanılmış biçimler de buradadır (örnek: say, look, watch, cannot, sixth, tenth). A2 dersi yazılırken bir kelimenin öğretilip öğretilmediğine bu listeden bakılır; dilbilgisi konuları için ünite tabloları ve yukarıdaki iki paragraf geçerlidir.

a · account · address · afternoon · again · ago · airport · ali · ali's · all · always · am · an · and · ankara · any · anything · appointment · april · are · aren't · arrive · arrived · artist · at · ate · august · back · bag · bags · bank · banks · bathroom · bed · bedroom · bedrooms · behind · better · between · big · bill · birth · birthday · black · blue · book · books · bought · bread · brother · brother's · bus · busy · but · buy · by · bye · call · called · came · can · can't · canada · cannot · card · cash · chair · chairs · charger · cheap · cheese · chicken · children · close · closes · coat · coffee · cold · come · coming · cook · cooking · cooks · course · date · daughter · day · days · december · did · didn't · do · doctor · doctors · does · doesn't · doing · dollar · dollars · don't · dot · double · drank · drink · drinks · eat · eats · eight · eighteen · eighty · eleven · else · email · emma · emma's · engineer · engineers · england · english · euro · euros · evening · every · excuse · exit · expensive · family · far · father · february · feel · fever · fifteen · fifth · fifty · fill · fine · finish · finished · finishes · first · fish · five · flat · foot · football · for · form · forty · four · fourteen · fourth · free · friday · friend · friend's · from · front · gate · gates · germany · get · give · go · goes · going · good · goodbye · got · green · had · half · happy · has · have · he · he's · head · headache · hello · help · her · here · hi · him · his · home · hospital · hot · hotel · hotels · house · how · hundred · hurt · hurts · husband · i · i'd · i'm · id · in · is · isn't · it · it's · jacket · jackets · january · july · june · kaya · key · keys · kitchen · know · last · lawyer · lawyers · left · lesson · like · likes · listen · listening · little · live · lived · lives · living · look · looking · man · many · march · may · me · meat · medicine · meet · men · menu · message · metro · milk · minute · minutes · moment · monday · money · month · morning · mother · much · music · my · name · near · need · needs · never · next · nice · night · nights · nine · nineteen · ninety · no · not · november · now · number · nurse · nurses · o'clock · october · of · off · office · often · old · on · one · open · opens · our · over · parents · passport · password · past · pay · pen · people · pharmacy · phone · play · playing · please · problem · quarter · rainy · read · reading · ready · red · registration · remember · rent · reservation · restaurant · restaurants · right · room · rooms · said · sandwich · saturday · saw · say · school · second · see · sees · send · sends · september · seven · seventeen · seventy · she · she's · shirt · shoes · short · show · sick · sign · single · sister · sister's · sisters · six · sixteen · sixth · sixty · size · small · some · sometimes · son · sorry · soup · speak · speaks · spell · start · started · starts · station · stomach · stop · straight · street · student · students · studied · studies · study · studying · sugar · sunday · sunny · supermarket · surname · swim · swimming · table · take · tall · taxi · tea · teacher · teachers · tell · ten · tenth · thank · thanks · that · that's · the · their · them · there · these · they · they're · third · thirteen · thirty · this · those · three · throat · thursday · ticket · tickets · time · tired · to · today · toilet · tomorrow · too · took · tooth · towel · towels · train · try · tuesday · turkish · turn · tv · twelve · twenty · twice · two · türkiye · under · understand · university · us · usually · vegetarian · visa · visit · visited · wait · waited · waiting · walk · walking · walks · want · wanted · wants · was · wasn't · watch · watched · watches · water · we · we're · weather · wednesday · week · weekend · welcome · went · were · weren't · what · what's · when · where · white · who · wife · wifi · with · without · woman · women · work · worked · working · works · worry · would · year · years · yes · yesterday · you · you're · young · your · zero

## Ünite 3 · Otelde ve kafede (Ders 13–18)

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 13 | Rezervasyonum var | have / has (olumlu) · and | have, has, reservation, room, key, bed, single room, double room, for two nights, and, wifi, password · I have a reservation. · Here is your key. |
| 14 | Var mı, yok mu? | don't have / doesn't have · Do you have…? Does he have…? · Yes, I do. No, I don't. · but | do, does, don't, doesn't, but, money, card, cash, pen, charger, towel, any |
| 15 | Harf harf | alfabe · harf harf söyleme · telefon numarası ve e-posta | 26 harf, spell, first name, surname, email, at (@), dot, number, zero, again · ali@mail.com (ali at mail dot com), soyadı Kaya · How do you spell it? · Again, please. |
| 16 | Yapabilir miyim? | can / can't (yetenek, rica) · Can I…? Can you…? | can, can't, speak, English, Turkish, a little, help, pay, see, open, come, of course, by card, in cash · Can you help me? · Can I pay by card? · Can I have…? |
| 17 | Kafede | I'd like… · Would you like…? · with / without · some | I'd like, would like, coffee, tea, water, milk, sugar, bread, cheese, sandwich, soup, menu, the bill, with, without, some · Anything else? · That's all. · Yes, please. · No, thank you. |
| 18 | Otel ve kafe sınavı | Ders 13–17 karması | Yeni kelime yok. Final: otele giriş ve kafede sipariş. |

## Ünite 4 · Günlük hayat (Ders 19–24)

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 19 | Her gün | geniş zaman: I, you, we, they + fiil | live, work, study, like, want, go, eat, drink, every day, at home, at work, to (go to work) |
| 20 | O çalışıyor | he, she, it + -s / -es / -ies | lives, works, studies, likes, goes, watches, TV, friend, office, school, every morning, every evening |
| 21 | Yapmam, yapmaz | don't / doesn't + fiil · Do you…? Does she…? | understand, know, need, remember, meat, fish, chicken, vegetarian · I don't understand. · I don't know. · Do you speak English? |
| 22 | Saat kaç? | saat söyleme · at + saat · It opens at nine. | time, o'clock, half past, quarter, in the morning, in the afternoon, in the evening, at night, close, start, finish, today, now · What time is it? |
| 23 | Günler ve randevu | haftanın günleri · on + gün · when | Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, day, week, weekend, when, tomorrow, appointment, lesson · See you on Monday. |
| 24 | Günlük hayat sınavı | Ders 19–23 karması | Yeni kelime yok. Final: bir gününü anlat, randevu al. |

## Ünite 5 · Şehirde yaşam (Ders 25–30)

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 25 | Nasıl giderim? | emir kipi · yol tarifi · by + araç | go straight, turn, take, get off, stop, bus stop, metro, train, by bus, on foot, far, minute, street · How can I get to…? |
| 26 | Alışveriş | these / those · too + sıfat | these, those, red, blue, green, black, white, shirt, jacket, shoes, coat, size, small, big, cheap, expensive, too · Can I try it on? |
| 27 | Ailem | iyelik 's · who · düzensiz çoğullar | family, mother, father, brother, sister, son, daughter, husband, wife, children, parents, who, man, men, woman, women, people, young, tall, short |
| 28 | Ne sıklıkla? | sıklık zarfları · like + -ing | always, usually, often, sometimes, never, free time, read, cook, swim, walk, play, listen to music, football · I like reading. |
| 29 | Beni, onu, bizi | nesne zamirleri · Don't + fiil | me, him, her (nesne), us, them, call, tell, give, show, wait, send, message · Don't worry. |
| 30 | Şehir sınavı | Ders 25–29 karması | Yeni kelime yok. Final: yol tarifi, mağazada alışveriş, aileni tanıt. |

## Ünite 6 · Yerleşmek (Ders 31–36)

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 31 | Kiralık ev | yer edatları · How many…? | flat, house, bedroom, kitchen, bathroom, living room, rent, a month, table, chair, under, behind, in front of, between, how many |
| 32 | Bankada | want to / need to + fiil | want to, need to, account, open an account, form, fill in, sign, address, ID, date of birth, send money · Sign here, please. |
| 33 | Aylar ve tarihler | aylar · sıra sayıları · in + ay / yıl · on + tarih | January … December (12 ay), first, second, third, fourth, fifth (ve -th kuralı), birthday, year, date · What's the date today? |
| 34 | Doktorda | I have a… · My … hurts. · günde iki kez | head, stomach, back, tooth, throat, headache, fever, a cold, hurt, feel, sick, better, medicine, twice a day · What's the problem? |
| 35 | Şu anda | şimdiki zaman: am / is / are + -ing | waiting, working, studying, looking for, coming, going, doing, right now, at the moment, registration, course, student card · What are you doing? |
| 36 | Yerleşme sınavı | Ders 31–35 karması | Yeni kelime yok. Final: ev kiralama, banka, doktor. |

## Ünite 7 · Dün ve A1 finali (Ders 37–40)

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 37 | Dün neredeydin? | was / were · wasn't / weren't · Was…? Were…? | was, were, wasn't, weren't, yesterday, last night, last week, weather, hot, cold, sunny, rainy · How was your day? |
| 38 | Dün ne yaptın? | geçmiş zaman, düzenli fiiller (-ed) · didn't · Did you…? | worked, lived, studied, watched, called, waited, wanted, visited, arrived, started, finished, did, didn't, visit, arrive, ago |
| 39 | Gittim, gördüm, aldım | geçmiş zaman, düzensiz fiiller | went, had, saw, bought, came, ate, drank, took, got, said, buy · What did you do yesterday? |
| 40 | A1 final sınavı | Ünite 1–7 karması | Yeni kelime yok. Final: kendini tanıt, gününü anlat, dün ne yaptığını anlat. |

## A2 müfredatı (Ders 41–100, Ünite 8–17)

Yazıldığı gün: 7 Aralık 2026. Dayanak: yayındaki 40 dersin kaynak dosyalarından çıkarılan kelime ve dilbilgisi dökümü (yukarıdaki “A1 kelime dökümü”). Bu bölüm yazılırken ders yazılmadı, uygulamaya dokunulmadı.

Yapı: 10 ünite, her ünite 6 ders; ilk beşi konu dersi, altıncısı ünite sınavı. 50 konu dersi, 10 sınav. Ders 100 hem Ünite 17'nin sınavı hem A2 final sınavıdır (Ders 40 gibi: bütün A2 ünitelerinden bölüm bölüm sorar).

Konular yurt dışında yaşayacak birinin sırasıyla karşılaşacağı işlere göre seçildi: geldiğini ve geçmişini anlatma, plan ve davet, alışveriş, resmî işler, iş arama, sağlık ve acil durum, ev ve faturalar, ulaşım ve seyahat, sosyal hayat, yazışma ve okul.

| Ünite | Başlık | Dersler | Dilbilgisinin ağırlığı | Dalga |
|---|---|---|---|---|
| 8 | Yeni ülkede ilk hafta | 41–46 | geçmiş zamanın devamı, düzensiz fiiller, because / so, sıralama, could | 1 |
| 9 | Planlar ve davetler | 47–52 | going to, will, şimdiki zamanla plan, davet kalıpları, might | 1 |
| 10 | Karşılaştır ve seç | 53–58 | karşılaştırma, en üstünlük, one / ones, much / many, some / any / no | 1 |
| 11 | Kurallar ve resmî işler | 59–64 | should, must, have to, kibar rica, zarflar | 1 |
| 12 | İş ve kariyer | 65–70 | present perfect (ever, never, just, already, yet, for, since) | 1 |
| 13 | Sağlık ve acil durum | 71–76 | past continuous, when / while, somebody / nobody, iyelik zamirleri | 2 |
| 14 | Ev, faturalar ve komşular | 77–82 | büyük sayılar, birinci koşul (if), zaman cümlecikleri, who / that / which, edilgen çatı (tanıma) | 2 |
| 15 | Yolda | 83–88 | hareket edatları, tarifeler, fiil + to / -ing, too much / too many, -ed / -ing sıfatları | 2 |
| 16 | İnsanlar ve sosyal hayat | 89–94 | görünüş ve kişilik, telefon kalıpları, fikir söyleme, tepki kalıpları, play / go / do | 2 |
| 17 | Yazışma, eğitim ve A2 finali | 95–100 | e-posta dili, zamanların toplu tekrarı, İngiliz–Amerikan farkı, ilan ve duyuru | 2 |

Sayılar: tablolarda 974 yeni kelime ve kalıp öğesi var (konu dersi başına ortalama 19,5; en az 13, en çok 24). A2 sonunda toplam yaklaşık 1.450 kelime biçimi öğretilmiş olur (A1: 521). Bu sayım çekimli biçimleri (went, gone, bigger) ayrı sayar; başlık kelime sayısı daha azdır.

Tablolar bir betikle denetlendi: aynı kelime iki derste yeni diye yazılmış mı, A1'de zaten var mı, kalıp cümlelerde o derse kadar öğretilmemiş kelime var mı. Sonuçta kalıp cümlelerde öğretilmemiş kelime kalmadı (betik düzenli çekimleri kök kelimeyle eşler). Denetimin göremediği şey: dilbilgisi sütunundaki açıklamalar ve dersin kendisi; ders yazılırken `build.py` ve `tools/scan.py` taraması yine çalıştırılır.

### A2 için ek kurallar

“Değişmez kurallar” aynen geçerlidir; A2 derslerinde bunlar eklenir.

1. Ders yapısı A1'deki gibidir (tekrar 7 soru, dört konu bölümü, karma tekrar). Soru sayısı 45–55 kalır; süre 15–20 dakikadır (`minutes=20`).
2. Tekrar bölümündeki 7 sorunun en az 3'ü A1 konularından, kalanı önceki A2 ünitelerinden seçilir; A1 unutulmasın.
3. Her konu dersinde bir okuma parçası (3 soru) ve bir uzun dinleme (3 soru) bulunur; ünite sınavlarında ikişer tane. Yerleri 4. bölüm ya da karma tekrardır. Okuma parçasının uzunluğu: Ünite 8–10'da 50–70 kelime, Ünite 11–14'te 70–90, Ünite 15–17'de 90–110. Ders 98'de dört okuma, üç uzun dinleme vardır.
4. Her konu dersinde en az 4 soru, biçimi hatırlayıp yazdırır (düzensiz fiil, karşılaştırma, 3. hâl). Bunun için “yazarak boşluk doldurma” (`fill`) kullanılır (aşağıda “Yeni alıştırma türleri”).
5. Çekim: düzenli çekimler serbesttir (-s, -es, -ing, -ed, 's; Ders 53'ten sonra -er, Ders 54'ten sonra -est; Ders 65'ten sonra düzenli fiilin 3. hâli). Düzensiz biçim yalnız tabloda yazılıysa kullanılır (held, threw, drew, meant, lay yazılı değildir; kullanılmaz). -ly ile biten zarf da yalnız tabloda yazılıysa kullanılır.
6. Bilinen bir kelime yeni anlamıyla ilk kez geçiyorsa (book: ayırtmak, fine: para cezası, park: park etmek, light: ışık, change: aktarma, pass, break, kind) o dersin kelime kartına yeni anlamıyla eklenir ve mini anlatımda söylenir.
7. Yazım ve kelime seçimi A1'deki gibi İngiliz ağırlıklıdır (flat, lift, autumn, holiday, queue; centre, favourite, neighbour, programme, organised, apologise, practise, licence, grey, theatre, kilometre, travelling, cancelled, enrol). “Dinle ve yaz” ve yazarak boşluk doldurma sorularında Amerikan yazımı da kabul edilir (`ans` listesine eklenir). Amerikan kelime karşılıkları Ders 97'de tanıtılır; ondan önce kullanılmaz.
8. Özel adlar kelime sayılmaz; aşağıdakiler her derste kullanılabilir. Kişi ve şehir adları kart gerektirmez; ülke, dil ve milliyet adları ilk geçtiği dersin kelime kartına eklenir. Kişi: Ali, Emma (A1), Tom, Anna, David, Lisa; soyadı Kaya, Brown, Smith. Şehir: Ankara, Istanbul, London, Berlin, Amsterdam, Paris, Toronto, New York. Ülke: Türkiye, Germany, England, Canada (A1), the Netherlands, the USA, the UK, France, Spain, Italy. Dil ve milliyet: English, Turkish (A1), German, Dutch, French, Spanish, Italian, American, Canadian, British. Listede olmayan özel ad kullanılmaz; her yeni ad için ses denetimine eş yazımlar eklenir (Ali için yapıldığı gibi).
9. “ill” kelimesi öğretilmez (ses adı “I'll” ile aynıdır); “hasta” için A1'deki “sick” kullanılır.

### Ünite 8 · Yeni ülkede ilk hafta (Ders 41–46)

Ana ekrandaki alt başlık: Yolculuğunu anlat, neden geldin, önce ve sonra, geçmişte sorular, hayat hikâyen.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 41 | Yolculuk nasıldı? | geçmiş zaman tekrarı · There was / There were · düzensiz fiiller 2 (fly, leave, meet, find, lose, sleep, feel) · very / really + sıfat | fly → flew, leave → left, meet → met, find → found, lose → lost, sleep → slept, feel → felt, flight, plane, trip, suitcase, long, late, early, very, really, great, bad · How was your flight? · It was very long. · I lost my suitcase. · The plane was late. · There were many people at the airport. |
| 42 | Neden? Çünkü… | why · because · so · or · also · only | why, because, so, or, also, only, job, country, city, life, language, new, learn, move, stay, difficult, easy, different, miss, abroad, alone · Why did you come here? · Because I found a job. · I was tired, so I stayed at home. · I miss my family. |
| 43 | Önce, sonra | sıralama: first, then, after that, finally · before / after + isim · when + geçmiş cümle · düzensiz: wake up → woke up, put → put | then, after, before, finally, later, breakfast, lunch, dinner, shower, get up, wake up → woke up, go to bed, put, clean, wash, clothes, shopping · First I had breakfast, then I went to the bank. · After lunch I cleaned the flat. · When I arrived, it was cold. · I woke up early. |
| 44 | Kim, ne zaman, nasıl? | geçmişte soru kelimeleriyle soru (What / Where / When / Who / How / How long did…?) · özne sorusu (Who called you?) · düzensiz fiiller 3 (make, give, tell, send, pay, speak, write, read, know, think) | make → made, gave, told, sent, paid, spoke, write → wrote, read (geçmişi de read yazılır, “red” okunur), knew, think → thought, how long, hour, about, question, answer, ask, talk, letter · Who did you meet? · How long did you stay? · I stayed for two hours. · What did you say? · I thought about it. |
| 45 | Hayat hikâyem | was born · could / couldn't (geçmişte yetenek) · geçmiş zaman ifadeleri: in 2019, for three years, from … to …, until, during · düzensiz: grow up → grew up, become → became | was born, grow up → grew up, child, boy, girl, male, female, could, couldn't, until, during, graduate, get married, married, become → became, high school, company, town, village · Where were you born? · I was born in Ankara in 1995. · I grew up in a small town. · I couldn't speak English two years ago. · I worked there for three years. · I lived there until 2020. |
| 46 | İlk hafta sınavı | Ders 41–45 karması | Yeni kelime yok. Final: yolculuğunu ve hayat hikâyeni anlat. |

### Ünite 9 · Planlar ve davetler (Ders 47–52)

Ana ekrandaki alt başlık: Ne yapacaksın, restoranda sipariş ve söz, kesinleşmiş plan, davet, hava tahmini.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 47 | Ne yapacaksın? | be going to (olumlu, olumsuz, soru) · gelecek zaman ifadeleri (tomorrow, tonight, soon, next week, next month, next year, this weekend) | going to, plan, tonight, soon, next week, holiday, travel, apply, save, invite, party, cinema, film, relax, future, idea, sure · What are you going to do tomorrow? · I'm going to look for a job. · I'm not going to stay at home. · Are you going to come? · I'm going to save money. |
| 48 | Sipariş ve söz | will / won't · I'll… (anlık karar, sipariş, söz, yardım teklifi) · Will you…? · I think … will … | will, won't, I'll, promise, forget → forgot, bring → brought, carry, hope, be back, book a table, starter, main course, dessert, salad, beef, pork, order, tip, delicious, hungry, thirsty · I'll have the soup, please. · Are you ready to order? · I'd like to book a table for two. · I don't eat pork. · I'll help you. · I won't be late. · I'll be back in ten minutes. · I think it will be cold tomorrow. |
| 49 | Cumartesi ne yapıyorsun? | şimdiki zamanla kesinleşmiş plan (I'm meeting Emma on Saturday.) · going to ile farkı · zaman edatları toplu tekrar (at, on, in) · this / next / last | meeting, concert, match, theatre, museum, guest, go out, pick up, noon, midnight, a.m., p.m., calendar, cancel, change, another, instead · What are you doing on Saturday? · I'm meeting a friend at six. · Are you free tomorrow evening? · Can we change the time? · I need to cancel our meeting. |
| 50 | Gelir misin? | davet ve öneri: Let's + fiil · Shall we…? · How about + -ing? · Why don't we…? · Would you like to + fiil? · kabul ve ret kalıpları | let's, shall, how about, why don't we, OK, love, sound, afraid, join, café, picnic, park, beach, go for a walk, fun, enjoy, together, perfect · Let's go to the cinema. · Shall we meet at seven? · How about going to the park? · Why don't we have a picnic? · Would you like to join us? · I'd love to. · I'm afraid I can't. · That sounds good. · OK, see you then. |
| 51 | Belki yağar | might / may (olasılık) · maybe / probably · will ile tahmin (tekrar) · I think / I don't think / I'm sure · hava tahmini ve mevsimler | might, may, maybe, probably, rain, snow, wind, windy, cloudy, degree, above, below, forecast, umbrella, warm, dry, wet, season, spring, summer, autumn, winter · What's the weather like? · It might rain tomorrow. · I think it will be cold tonight. · I don't think it will snow. · Maybe it will rain. · Take an umbrella. · It's five degrees below zero. |
| 52 | Planlar sınavı | Ders 47–51 karması | Yeni kelime yok. Final: hafta sonu planı yap, arkadaşını davet et, restoranda sipariş ver. |

### Ünite 10 · Karşılaştır ve seç (Ders 53–58)

Ana ekrandaki alt başlık: Daha ucuz ve en iyi, hangisi, ne kadar ve kaç tane, markette, iade.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 53 | Daha ucuz, daha iyi | karşılaştırma: sıfat + -er / more + sıfat + than · düzensiz: good → better, bad → worse · yazım (big → bigger, easy → easier) | than, more, worse, which, price, quality, cost, laptop, screen, battery, fast, slow, heavy, light, useful, comfortable, important, beautiful, high, low · This phone is cheaper than that phone. · This laptop is more expensive. · Which is better? · The battery is worse. · How much does it cost? |
| 54 | En iyisi hangisi? | en üstünlük: the + sıfat + -est / the most + sıfat · düzensiz: the best, the worst · in the city, in the world | most, best, worst, world, shop, shopping centre, market, city centre, area, place, building, local, famous, popular, safe, dangerous, quiet, noisy, dirty, crowded, favourite · What is the best area in the city? · It's the cheapest shop near here. · This is the most beautiful place in the city. · It's the worst hotel in the world. |
| 55 | Hangisi? Şu mavi olan | Which one? · one / ones (this one, the blue one) · as … as, not as … as · sıfat + enough · too + sıfat (tekrar) | one / ones (zamir), as … as, enough, same, other, choose → chose, put on, trousers, dress, skirt, sweater, T-shirt, jeans, yellow, brown, grey, medium, large, fit · Which one do you like? · I like the blue one. · This one is not as expensive as that one. · It's not big enough. · Do you have the same one in black? · It doesn't fit. |
| 56 | Ne kadar, kaç tane? | sayılabilen ve sayılamayan isimler · How much…? / How many…? · much, many, a lot of, a few, a little | a lot of, a few, food, fruit, vegetable, apple, orange, tomato, potato, onion, egg, rice, pasta, salt, oil, juice, kilo, bakery, empty, full · How much rice do we have? · How many eggs do you need? · We don't have much milk. · There are a few apples. · I eat a lot of fruit. · The bag is full. |
| 57 | Biraz, hiç | some / any / no (ayrıntı) · something / anything / nothing · kap ve ölçü (a bottle of, a box of, a piece of) · each | something, nothing, thing, each, bottle, box, packet, piece, slice, glass, cup, basket, checkout, receipt, discount, special offer, return, refund, exchange, queue · Is there any bread? · There is no milk. · I'd like a bottle of water. · I'd like to return this. · Can I have a refund? · Do you need anything else? · They are two euros each. |
| 58 | Alışveriş sınavı | Ders 53–57 karması | Yeni kelime yok. Final: iki telefonu karşılaştır, markette alışveriş yap, bir ürünü iade et. |

### Ünite 11 · Kurallar ve resmî işler (Ders 59–64)

Ana ekrandaki alt başlık: Tavsiye, yasak ve zorunluluk, belgeler, kibar rica, daha yavaş lütfen.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 59 | Ne yapmalıyım? | should / shouldn't · Should I…? · What should I do? · I think you should… | should, shouldn't, advice, health, healthy, insurance, register, town hall, SIM card, bicycle, public transport, practise, careful, rest, exercise, smoke, stress, habit · What should I do? · You should register at the town hall. · You shouldn't smoke here. · I think you should see a doctor. · Should I buy health insurance? |
| 60 | Yasak, zorunlu | must / mustn't · kural ve tabela dili (No smoking. No entry. Push. Pull.) · is / are (not) allowed (kalıp) | must, mustn't, rule, a fine (para cezası), allowed, car, park (fiil), parking, entry, entrance, door, push, pull, keep → kept, wear, seat belt, speed limit, traffic lights, cross, drive, driving licence · You must wear a seat belt. · You mustn't park here. · No smoking. · No entry. · Smoking is not allowed. · You must stop at the traffic lights. |
| 61 | Zorunda mıyım? | have to / has to · don't have to / doesn't have to · Do I have to…? · mustn't ile don't have to farkı · had to (geçmiş) | have to, had to, document, permit, residence permit, application, photo, copy, original, fee, deadline, renew, valid, consulate, immigration office, foreign, translate, translation, certificate, nationality, occupation · Do I have to bring my passport? · You have to fill in this form. · You don't have to pay today. · I had to wait for two hours. · You must renew your permit before the deadline. |
| 62 | Rica etsem? | kibar rica ve izin: Could you…? · Could I…? · May I…? · Can you … for me? · cevaplar (Sure. Certainly. Of course. I'm sorry, but…) · resmî hitap (sir, madam, Mr, Mrs, Ms) | certainly, sir, madam, Mr, Mrs, Ms, desk, seat, window, explain, repeat, check, borrow, use, information, manager, just a moment, possible, kind · Could you help me, please? · Could I ask a question? · May I come in? · Could you repeat that, please? · Just a moment, please. · Is it possible to pay by card? · Take a seat, please, sir. · Good morning, Mrs Kaya. · That's very kind of you. |
| 63 | Daha yavaş, lütfen | zarflar: sıfat + -ly (slowly, quickly, carefully, clearly, easily) · düzensiz: good → well, fast, hard, early, late · anlaşamadığında kullanılan kalıplar | slowly, quick, quickly, carefully, clear, clearly, easily, well, hard, loud, loudly, quietly, badly, polite, politely, mean, understand → understood, word, sentence, mistake, correct, wrong, for example, a bit · Could you speak more slowly, please? · What does this word mean? · How do you say this in English? · Sorry, I didn't understand. · Is this correct? · You speak English very well. |
| 64 | Kurallar sınavı | Ders 59–63 karması | Yeni kelime yok. Final: göçmenlik bürosunda başvuru yap, tavsiye iste, kibarca rica et. |

### Ünite 12 · İş ve kariyer (Ders 65–70)

Ana ekrandaki alt başlık: Hiç yaptın mı, düzensiz 3. hâller, az önce ve henüz, ne zamandır, mülakat.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 65 | Hiç yaptın mı? | present perfect 1: have / has + fiilin 3. hâli (düzenli fiiller: -ed) · I've, he's, haven't, hasn't · Have you ever…? · never | ever, I've, haven't, hasn't, experience, CV, waiter, cleaner, shop assistant, receptionist, part-time, full-time, skill, computer, team, customer, position · Have you ever worked in a restaurant? · Yes, I have. · No, I haven't. · I have worked as a waiter. · I've never used a computer at work. · She has lived abroad. |
| 66 | Gördüm, gittim, yaptım | present perfect 2: düzensiz 3. hâller · been to / gone to farkı · 3. hâli 2. hâliyle aynı olan fiiller (had, made, met, bought, found, lost, sent, paid, told, said, thought, left, slept, got) | been, done, seen, gone, eaten, taken, written, spoken, given, drunk, flown, known, forgotten, interview, boss, colleague, project, report, training · Have you ever been to England? · I have never seen snow. · She has gone to work. · I haven't done it. · Have you written your CV? |
| 67 | Az önce, çoktan, henüz | just · already · yet · still · present perfect ile yakın geçmiş | just (az önce), already, yet, still, reply, receive, accept, job offer, contract, salary, decide, advert, employer, employee, vacancy, reference, hear → heard, news · I've just sent my CV. · Have you finished yet? · I haven't heard from them yet. · I've already applied. · They have accepted my application. · I'm still waiting. |
| 68 | Ne zamandır? | for / since · How long have you…? · present perfect ile süren durum (lived, worked, known, been, had) | since, almost, department, factory, shift, night shift, break (mola), lunch break, day off, overtime, per hour, staff, safety, responsible, duty, permanent, temporary, trial period · How long have you lived here? · I've lived here for two years. · I've worked here since January. · I've known him for a long time. · How long have you had this job? · I've been here for almost a year. |
| 69 | Mülakat | present perfect mı, geçmiş zaman mı? (zaman belliyse geçmiş zaman: yesterday, in 2022, last year, ago) · be good at / be interested in + -ing · mülakat kalıpları | good at, interested in, person, hard-working, friendly, organised, reliable, on time, improve, goal, yourself, strong, solve, qualification, diploma, level, basic, fluent · Tell me about yourself. · I'm good at working with people. · I'm interested in this job. · I worked in a hotel in 2022. · I have worked with customers for three years. · When can you start? · I'm a hard-working person. |
| 70 | İş sınavı | Ders 65–69 karması | Yeni kelime yok. Final: iş deneyimini anlat, iş başvurusu yap, mülakat sorularını cevapla. |

### Ünite 13 · Sağlık ve acil durum (Ders 71–76)

Ana ekrandaki alt başlık: O sırada ne yapıyordun, kaza anlatma, doktorda ayrıntı, acil arama, kayıp ve çalıntı.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 71 | O sırada ne yapıyordun? | past continuous: was / were + -ing (olumlu, olumsuz, soru) · at + saat, all day | run, sit, stand, ride, laugh, cry, shout, hold, climb, stairs, road, corner, pavement, motorbike, lorry, all day · What were you doing at eight o'clock? · I was cooking dinner. · It was raining. · They weren't working. · Were you sleeping? |
| 72 | Yürürken düştüm | past continuous + geçmiş zaman: when / while · düzensiz fiiller 4 (fall, break, cut, hit, run, sit, stand) | while, suddenly, happen, fall → fell, break → broke, cut, hit, burn, ran, sat, stood, slip, accident, arm, leg, hand, finger, knee, eye, shoulder · What happened? · I was walking when I fell. · While I was cooking, I cut my finger. · I broke my arm. · Suddenly, a car stopped. |
| 73 | Doktorda, ayrıntısıyla | present perfect ile şikâyet anlatma (I've had a cough for three days.) · How long have you had…? · ilaç talimatları: once / twice / three times a day, before / after meals, every six hours · should (tekrar) | once, three times, meal, tablet, prescription, pain, cough, sore, flu, allergy, allergic, dizzy, cream, injection, blood test, result, X-ray, breathe, lie down, serious, dentist, clinic · How long have you had this pain? · I've had a cough for three days. · Take one tablet three times a day after meals. · I'm allergic to this medicine. · You should rest. · I have a sore throat. |
| 74 | Acil durum | somebody / anybody / nobody / everybody (someone, anyone, no one, everyone) · somewhere / anywhere / nowhere / everywhere · acil durumda emir kipi | somebody, someone, anybody, anyone, nobody, everybody, everyone, somewhere, anywhere, nowhere, everywhere, emergency, ambulance, police, fire, injured, calm, floor, outside, inside, alarm, danger, immediately · I need an ambulance. · There is a fire in the building. · Is anybody hurt? · Nobody is injured. · Stay calm. · Somebody help me, please! · Don't move. · We are on the third floor. |
| 75 | Kayıp ve çalıntı | iyelik zamirleri: mine, yours, his, hers, ours, theirs · Whose…? · What does it look like? · It's made of… · sıfat sırası (a small black bag) | mine, yours, hers, ours, theirs, whose, steal → stole → stolen, wallet, backpack, glasses, leather, plastic, metal, made of, look like, describe, lost property, thief · Whose bag is this? · It's mine. · Is this yours? · Somebody stole my wallet. · I've lost my keys. · What does it look like? · It's a small black bag. · It's made of leather. |
| 76 | Sağlık ve acil durum sınavı | Ders 71–75 karması | Yeni kelime yok. Final: bir kazayı anlat, acil numarayı ara, kayıp eşyanı tarif et. |

### Ünite 14 · Ev, faturalar ve komşular (Ders 77–82)

Ana ekrandaki alt başlık: Faturalar ve büyük sayılar, arıza, geldiğinde ararım, komşular, ev kuralları.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 77 | Faturalar ve büyük sayılar | büyük sayılar: hundred, thousand, million · ondalıklı fiyat (12.50) · per cent · It costs… · per month | thousand, million, per cent, electricity, gas, heating, internet, tax, deposit, landlord, tenant, agency, monthly, total, transfer, amount, extra, included, meter · The rent is one thousand two hundred euros a month. · How much is the deposit? · Are the bills included? · It costs fifty euros per month. · You have to pay by bank transfer. |
| 78 | Bir şey bozuldu | birinci koşul: If + geniş zaman, … will … · arıza anlatma (doesn't work, is broken, is leaking) | if, broken, fix, repair, leak, tap, sink, washing machine, fridge, oven, light (ışık), switch, turn on, turn off, lock, plumber, electrician, noise, smell, urgent · The heating doesn't work. · The tap is leaking. · The washing machine is broken. · If it doesn't work, I'll call the landlord. · If you turn it off, it will stop. · Can you send someone to fix it? · It's urgent. |
| 79 | Geldiğinde ararım | zaman cümlecikleri: when / before / after / until / as soon as + geniş zaman, ana cümlede will · How long does it take? · It takes… | as soon as, it takes, delivery, deliver, parcel, post office, postcode, move in, move out, furniture, sofa, wardrobe, shelf, cupboard, mirror, carpet, curtain, blanket, pillow · I'll call you when I arrive. · Wait here until I come back. · As soon as the plumber comes, I'll tell you. · How long does it take? · It takes two days. · I'll pay the deposit before I move in. |
| 80 | Üst kattaki komşu | ilgi cümlecikleri: who / that / which (the woman who lives upstairs, the key that opens the door) | neighbour, upstairs, downstairs, next door, opposite, lift, garden, balcony, wall, letterbox, animal, pet, dog, cat, complain, apologise, share, flatmate, owner · The woman who lives upstairs is a nurse. · This is the key that opens the door. · The flat which I rented is small. · My neighbour's dog is very loud. · I'm sorry about the noise. |
| 81 | Ev kuralları | edilgen çatı, tanıma düzeyinde: is / are + 3. hâl (Bills are included. Pets are not allowed.) · was built in… (kalıp) | rubbish, bin, collect, throw away, recycle, recycling, paper, separate, build → built, sell → sold, serve, require, notice, laundry, basement, resident · Bills are included in the rent. · Pets are not allowed. · The rubbish is collected on Mondays. · The door is locked at ten. · English is spoken here. · This building was built in 1990. · A deposit is required. |
| 82 | Ev sınavı | Ders 77–81 karması | Yeni kelime yok. Final: kira ilanını oku, ev sahibini ara, arızayı bildir. |

### Ünite 15 · Yolda (Ders 83–88)

Ana ekrandaki alt başlık: Ayrıntılı yol tarifi, bilet ve tarife, havaalanı, şikâyet, tatilini anlat.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 83 | Köprüden geç | hareket edatları: into, out of, across, along, through, past, up, down, over, towards, around · ayrıntılı yol tarifi | into, out of, across, along, through, past (yanından), up, down, over (üzerinden), towards, around, bridge, river, square, crossroads, roundabout, end, hill, map, way, follow, continue, direction · Go across the bridge. · Walk along the river. · Go past the bank. · Go through the park. · It's at the end of the street. · Excuse me, I'm lost. · You can't miss it. · Is this the right way to the station? |
| 84 | Bilet ve tarife | tarifeler için geniş zaman (The train leaves at 9.15.) · saat söylemenin sayısal biçimi (nine fifteen) · How far…? · How long does it take? (tekrar) | timetable, platform, return ticket, direct, delay, delayed, departure, arrival, journey, coach, tram, underground, line, pass (abonman), top up, machine, catch → caught, get on, how far, kilometre, hurry up · What time does the next train leave? · The train leaves from platform three. · It takes two hours. · Is it a direct train? · Do I have to change? · The train is delayed. · A return ticket, please. · I missed my train. · How far is it? |
| 85 | Havaalanında | fiil + to (want, need, would like, plan, decide, hope, forget) · fiil + -ing (like, love, enjoy, hate, don't mind, finish) · amaç bildiren to (I came here to study.) | hate, mind, check in, boarding pass, boarding, luggage, hand luggage, security, customs, passenger, aisle, land, take off, terminal, connecting flight, announcement, passport control, pack, weigh · I'd like to check in. · Would you like a window seat or an aisle seat? · I enjoy travelling. · I don't mind waiting. · I forgot to bring my charger. · I came here to study. · Boarding starts at ten. |
| 86 | Bir sorunum var | too + sıfat / sıfat + enough (genişletme) · too much / too many · kibarca şikâyet: I'm afraid… · There's a problem with… | too much, too many, complaint, air conditioning, sheet, lamp, missing, reception, view, sea, mountain, swimming pool, service, charge, disappointed, satisfied, replace, right away · I'm afraid there's a problem with my room. · The room is too noisy. · It isn't clean enough. · There is too much noise. · There are too many people. · The air conditioning doesn't work. · Could I change rooms, please? · There's a mistake in the bill. |
| 87 | Tatil nasıldı? | -ed / -ing sıfatları (bored / boring, tired / tiring, interested / interesting…) · What was it like? · düzensiz fiiller 5 (swim, ride, drive, wear, spend) | bored, boring, tiring, interesting, excited, exciting, surprised, surprising, relaxed, relaxing, amazing, awful, swam, rode, drove, wore, spend → spent, tour, guide, tourist, sightseeing, island · What was your holiday like? · It was amazing. · The trip was tiring, so I was tired. · We spent three days there. · I was bored because the film was boring. · I'm interested in this tour. |
| 88 | Yolculuk sınavı | Ders 83–87 karması | Yeni kelime yok. Final: yol tarifi al, bilet al, havaalanında işlemlerini yap, otelde şikâyetini anlat. |

### Ünite 16 · İnsanlar ve sosyal hayat (Ders 89–94)

Ana ekrandaki alt başlık: Nasıl biri, telefonda, fikrini söyle, iyi ve kötü haber, boş zaman ve spor.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 89 | Nasıl biri? | What does she look like? (görünüş) · What is he like? (kişilik) · have / has ile görünüş (She has long dark hair.) · quite / very / really + sıfat | hair, dark, blond, beard, slim, pretty, funny, shy, rude, honest, lazy, clever, patient, helpful, quite, grandmother, grandfather, uncle, aunt, cousin · What does she look like? · She is tall and she has long dark hair. · What is he like? · He is very kind and funny. · She looks like her grandmother. · He is quite shy. |
| 90 | Telefonda | telefon kalıpları · will ile anlık karar (tekrar) · tell / ask + kişi + to + fiil (Can you ask her to call me?) | speaking, hold on, call back, leave a message, take a message, voicemail, text, missed call, wrong number, hang up, signal, mobile, contact, available, video call, app, online, website, link, log in, username · Hello, can I speak to Emma, please? · Speaking. · Hold on, please. · She isn't available at the moment. · Can I leave a message? · Can you ask her to call me back? · I'll call back later. · Sorry, wrong number. · I can't hear you. |
| 91 | Bence, bana göre | fikir söyleme: I think (that)… · In my opinion… · I agree. / I don't agree. · Me too. / Me neither. · What do you think about…? · prefer … to … · both | opinion, agree, disagree, both, neither, true, it depends, prefer, sport, win → won, game, programme, series, song, band, newspaper, social media, what kind of, fan · What do you think about this city? · I think it's a great place. · In my opinion, it's too expensive. · I agree with you. · I don't agree. · Me too. · Me neither. · It depends. · I prefer tea to coffee. · What kind of music do you like? |
| 92 | İyi haber, kötü haber | tepki kalıpları: sıfat + to + fiil (I'm happy to hear that. It's nice to see you.) · What a…! · How…! · so + sıfat · tebrik, geçmiş olsun, özür | congratulations, good luck, well done, glad, pleased, sad, upset, angry, worried, nervous, proud, lucky, wedding, baby, exam, pass (geçmek), fail, get well soon, wish, gift, celebrate, never mind, it doesn't matter · Congratulations! · I'm so happy for you. · I'm sorry to hear that. · What a great idea! · How nice! · It's nice to see you again. · Thank you for coming. · Never mind. · It doesn't matter. · Good luck with your exam! |
| 93 | Boş zaman ve spor | play / go / do + etkinlik (play tennis, go running, do yoga) · sıklık ifadeleri (once a week, twice a month) · be good at + -ing (tekrar) · prefer + -ing | tennis, basketball, volleyball, cycling, gym, yoga, hobby, club, member, membership, guitar, piano, instrument, draw, dance, sing → sang, chess, hiking, camping, nature, library · I play tennis twice a week. · I go running every morning. · I do yoga. · I'd like to join the gym. · How much is the membership? · I'm good at dancing. · I can play the guitar. · I prefer cycling to running. |
| 94 | Sosyal hayat sınavı | Ders 89–93 karması | Yeni kelime yok. Final: birini tarif et, telefonda mesaj bırak, fikrini söyle, tebrik et. |

### Ünite 17 · Yazışma, eğitim ve A2 finali (Ders 95–100)

Ana ekrandaki alt başlık: E-posta yazmak, okul ve kurs, İngiliz ve Amerikan İngilizcesi, duyurular, bütün zamanlar, A2 final sınavı.

| Ders | Başlık | Dilbilgisi | Yeni kelime ve kalıplar |
|---|---|---|---|
| 95 | E-posta yazmak | resmî ve samimi e-posta kalıpları · bağlaçlar toplu: and, but, or, so, because, also, too, however · for example · e-posta adresi ve şifre söylerken noktalama adları | dear, regards, sincerely, subject, attach, attachment, request, confirm, confirmation, inform, however, look forward to, take care, signature, formal, informal, capital letter, comma, full stop, dash, underscore · Dear Sir or Madam, · I am writing to ask about the course. · Please find attached my CV. · I look forward to hearing from you. · Best regards, · Thank you for your email. · Could you confirm my appointment? |
| 96 | Okul ve kurs | geleceği anlatmanın üç yolu toplu: going to / will / şimdiki zaman · zorunluluk toplu: must, have to, should · düzensiz: begin → began → begun, teach → taught | education, history, science, maths, class, homework, grade, term, lecture, professor, tuition fee, scholarship, requirement, beginner, advanced, international, dormitory, enrol, begin → began → begun, teach → taught · I'm going to apply to a university. · What are the requirements? · When is the deadline? · I have to pass an English exam. · I'd like to enrol on this course. · The course begins in September. · How much is the tuition fee? |
| 97 | İngiliz mi, Amerikan mı? | İngiliz ve Amerikan İngilizcesi: kelime farkları (tanıma düzeyinde) · have got = have (tanıma) · kat sayma farkı (ground floor / first floor) · yeni anlamlar: check (hesap), line (kuyruk), gas (benzin), fall (sonbahar) | have got, apartment, elevator, vacation, restroom, store, drugstore, cell phone, garbage, zip code, petrol, subway, pants, truck, sidewalk, movie, mail, soccer, résumé, fries, chips, ground floor · I've got a question. · Have you got a pen? · Where is the restroom? · Can I have the check, please? · I live in an apartment on the second floor. |
| 98 | Duyurular ve ilanlar | yeni dilbilgisi yok: ilan, tabela, duyuru ve anons anlama · edilgen çatı ve emir kipi (tekrar) · due to / because of · okuma ve uzun dinleme ağırlıklı ders | for rent, for sale, sale, opening hours, out of order, warning, attention, due to, because of, temporarily, public holiday, except, including, further, adult, group, daily, weekly · Out of order. · For rent: two-bedroom flat near the city centre. · The shop is closed on public holidays. · Open daily except Sunday. · Due to bad weather, all flights are cancelled. · For further information, please contact reception. |
| 99 | Bütün zamanlar bir arada | A2 zamanlarının toplu tekrarı: geniş zaman, şimdiki zaman, geçmiş zaman, past continuous, present perfect, going to, will · zaman ifadesine göre doğru zamanı seçme | dream, success, successful, give up, step by step, believe, achieve, challenge, so far, one day, at first, since then, nowadays · I came here two years ago. · At first, I couldn't speak English. · Since then, I have learned a lot. · Now I'm working in a hotel. · Next year I'm going to apply to a university. · I believe I will pass the exam. · Don't give up. |
| 100 | A2 final sınavı | Ünite 8–17 karması | Yeni kelime yok. Final: hayat hikâyeni anlat, bir sorunu çöz, planlarını anlat. |

### Yeni alıştırma türleri (7 Aralık 2026'da motora eklendi)

Eski türler aynen durur: çoktan seçmeli, doğru–yanlış, dinle ve seç, eşleştirme, cümle kurma, sıralama, dinle ve yaz, dinle ve tekrar et. A2 için üç ekleme yapıldı; hepsi isteğe bağlı alan ya da yeni tür olduğu için yayındaki 40 dersin verisi değişmedi. Yazım kuralları ve örnekler `kaynak/README.txt` içinde “A2 soru türleri” başlığında ve `dsl.py` içindeki açıklamalardadır.

1. **Okuma parçası.** 50–110 kelimelik metin (ilan, mesaj, e-posta, form, tabela, kısa hikâye) ve ona bağlı 3–4 soru. Ders dosyasında `READS` sözlüğü ve `lesson(..., reads=READS)`; soru `read("r41", mc(...))` ile bağlanır. Metin sorular çözülürken sorunun üstünde bir kutuda kalır; sığmayan metin kutunun içinde kayar ya da “Tamamını göster” ile açılır. “A2'ye bırakılanlar”daki “uzun okuma parçaları” bu türle karşılanır.
2. **Uzun dinleme.** 4–8 satırlık iki sesli konuşma ya da 40–70 kelimelik anons (`DIALOGS` içinde adlı kayıt); aynı kayda bağlı 3–4 soru `lau(..., ll=True)` ile yazılır: “Dinle”nin yanında “Yavaş dinle” (0,8 hız) çıkar. Kayda bağlı son soruya `tr=True` verilir: cevaptan sonra “Dinlediğin metni gör” düğmesi çıkar.
3. **Yazarak boşluk doldurma.** `fill(bölüm, "Boşluğu doldur: <b>Yesterday I ___ (go) to the bank.</b>", ["went"], açıklama, "Yesterday I went to the bank.")`. Sessiz soru; cevap klavyeyle yazılır, birden çok cevap kabul edilebilir, cevaptan sonra tam cümle dinlenir.
4. Yapılmadı, isteğe bağlı, öncelik düşük: **konuşma zinciri** (4–6 adımlı durum konuşması, baloncuk görünümü). Ardışık `lau` sorularıyla yaklaşık yapılabilir.

Yapılamayan, dürüstçe: serbest yazma (örneğin baştan bir e-posta yazmak) ve konuşma, uygulamada kendiliğinden puanlanamaz. Ders 95'te e-posta; sıralama, cümle kurma ve boşluk doldurma ile çalıştırılır. Değişmez kural 7 geçerlidir.

### A2 ses notları (ünite sohbetleri için)

- Aynı dosya adına düşen metinler (ad, metinden harf ve rakam dışındaki her şey atılarak türetilir): `a.m.` ile `am` · `We'll` ile `well` · `I'll` ile `ill` (bu yüzden ill öğretilmez). Bu kelimeler tek başına kayıt olacaksa adlı kayıt verilir (Ders 37'deki `w_were` gibi).
- `read` şimdiki zamanda “riid”, geçmişte “red” okunur ama yazımı aynıdır. Denendi: ses motoru geçmiş zaman cümlesinde de “riid” okuyor ve konuşma tanıma bunu yakalayamıyor. Geçmiş zamandaki her `read` kaydına ders dosyasında okunuş düzeltmesi yazılır: `PHON = {"I read the letter yesterday.": [("ɹˈiːd", "ɹˈɛd")]}` (ayrıntı README.txt, “Okunuş düzeltmesi”). Tek başına geçmiş hâli adlı kayıttır.
- `gen.py` içindeki düzeltme satırı (lˈaɪv → lˈɪv) `life` kelimesinin çoğulu `lives` (“layvz”) için yanlış okutur. Ders 42'den sonra isim olan `lives` gerekiyorsa o kayıtta `PHON` ile geri alınır: `[("lˈɪv", "lˈaɪv")]`; gerekmiyorsa kullanılmaz.
- Vurgusu isimde ve fiilde değişen kelimeler: permit, refund, transfer, contract, present, record. Konuşma tanıma vurgu farkını yakalamaz. Denendi, doğru okunuyor: “a work permit”, “a refund”, `wind` (rüzgâr). Öbürleri için fonemlere `python3 tools/gen.py --phon "metin"` ile bakılır, yanlışsa `PHON` ile düzeltilir.
- `Ms` harf harf okunuyordu; `gen.py` içinde düzeltildi (“miz”). `Mr` ve `Mrs` doğru okunuyor.
- Eş sesliler `gen.py` içindeki `HOMO` listesine eklendi (yenisi gerekirse oraya eklenir): flew / flu · knew / new · wear / where · piece / peace · whose / who's · theirs / there's · rode / road · through / threw · sent / cent · made / maid · plane / plain · allowed / aloud · break / brake · steal / steel · way / weigh · sale / sail · mail / male · sell / cell · meet / meat · fare / fair · would / wood · wait / weight · past / passed · bored / board · guest / guessed · heard / herd.
- Konuşma tanımanın rakamla ya da başka yazımla yazdıkları artık doğru sayılıyor (7 Aralık 2026; README.txt'deki eski açık iş kapandı; 50 gerçek cümle seslendirilip tanıtılarak denendi): yıllar (1995), tarihler ve sıra sayıları (3rd floor), saatler (9.15), fiyatlar (12.50), büyük sayılar (1,200), yüzde (50%), a.m. / p.m., Mr / Mrs / Ms, kısaltmalar (CV, ID, TV, OK, SIM, X-ray), per cent / percent ve Amerikan yazımı (center, favorite, neighbor, program, organized, apologize, practice, license, gray, theater, kilometer, traveling, canceled, enroll). Ses metinlerinde sayılar yazıyla yazılır (“nineteen ninety-five”, “nine fifteen”, “twelve euros fifty”).
- Uzun dinleme kayıtları `DIALOGS` içinde iki sesle yazılır, her satır ayrı denetlenir. Ders başına ses boyu yaklaşık 0,2 MB artar (tahmin).

### 100 derste açılış hızı (ölçüm, 7 Aralık 2026)

Yöntem: yayındaki sayfanın ders verisi 100 derse çoğaltıldı (5.256 soru, 4.275 ses numarası), bilgisayardaki Chromium'da telefon ekranı ve yavaşlatılmış işlemciyle ölçüldü. Gerçek telefonda ve iPhone'da (Safari) ölçülmedi; sayılar yaklaşık değerdir.

| Durum | 40 ders | 100 ders |
|---|---|---|
| Sayfanın boyutu (sıkıştırılmış hâli) | 735 KB (177 KB) | 1,74 MB (407 KB); okuma parçalarıyla 2,04 MB (418 KB) |
| Orta telefon (işlemci 4 kat yavaş), sayfa cihazda hazırken açılış | 0,27 sn | 0,46–0,50 sn |
| Zayıf telefon (işlemci 6 kat yavaş), sayfa cihazda hazırken açılış | 0,37 sn | 0,65 sn |
| İlk açılış ya da yeni sürüm, yavaş 4G (1,6 Mbit) | 1,2 sn | 2,5 sn |
| İlk açılış ya da yeni sürüm, 3G (400 kbit) | 4,2 sn | 9,2 sn |
| Çok yavaş bağlantı (100 kbit), sayfanın eski kopyası cihazda dururken yeni sürümün açılması | 15,6 sn | 34,6 sn |
| Aynı durumda ağ hiç yokken açılış | 0,1 sn | 0,2 sn |
| Ana ekranın çizimi (orta telefon) | 11 ms | 25 ms |
| Tek dosyalı HTML yedeği | 30,7 MB; açılış 2,5 sn; bellek 64 MB | 78 MB (uzun dinlemelerle daha fazla); açılış 6 sn; bellek 116 MB |

Sonuç:

- Telefonun kendi işi (veriyi okuma, ana ekranı çizme) 100 derste yaklaşık iki katına çıkar ama yarım saniye dolayında kalır; kullanıcı fark etmez. Bunun için A2'de kod değişikliği şart değildir.
- Asıl yavaşlama indirmededir: sayfa tek parça olduğu için ilk açılışta ve her yeni sürümden sonra tamamı yeniden iner. Zayıf bağlantıda 100 derste 9 saniyeyi bulur.
- Bugünkü service worker her açılışta önce ağa sorar (`sw.js`: önce `fetch`, yalnız ağ hata verirse önbellek). Denemede görüldü: sayfanın kopyası cihazda dururken bile, bağlantı çok yavaşsa uygulama yeni sürümün tamamı inene kadar boş ekranda bekliyor; ağ hiç yokken ise hemen açılıyor. Bu sorun bugün de vardır; sayfa büyüdükçe büyür. Deneme sunucusu tarayıcı önbelleğini kapalı tutuyordu (en kötü durum); canlı sitede sürüm değişmediyse bekleme daha kısa olabilir.
- Tek dosyalı HTML yedeği 100 derste telefonda kullanışlı olmaz (78 MB dosya, açılış 6 saniye).

Çözüm:

1. Yapıldı (7 Aralık 2026): service worker sayfayı önce cihazdaki kopyadan açıyor; yeni sürüm arkada iniyor ve bir sonraki açılışta geçerli oluyor (“Yeni sürüm indi” bildirimiyle). Denemede çok yavaş ağda açılış 0,1 saniyeye indi (önce 100 derslik sayfada 34,6 saniye). İnen sayfa sürümle uyuşmuyorsa kurulum yapılmıyor. Sesler bilerek eskisi gibi bırakıldı (önce ağ): iPhone'da ses dosyalarının önbellekten verilmesi sorun çıkarabilir ve iPhone'da deneme yapılamadı. Ayrıntı README.txt, “Service worker”.
2. Yapıldı (7 Aralık 2026): tek dosyalı HTML yedeği seviye başına ayrı üretilir (A1 dosyası, A2 dosyası); ayrıntı “Motor hazırlığı”, 7. madde.
3. Ders verisini parçalara bölmek (ana sayfada yalnız ders başlıkları, soruların ünite dosyalarından gerektiğinde gelmesi) 100 ders için gerekli değildir. B1 ile 180 derse çıkıldığında sayfa yaklaşık 3,1 MB (sıkıştırılmış 0,7 MB) olur; o aşamada yeniden ölçülmeli, gerekirse veri seviye başına üç dosyaya bölünmelidir. Bu, oyunları, “yanlışlarım” listesini ve seviye testini etkileyen büyük bir değişikliktir; şimdiden yapılması önerilmez.
4. Ana ekranda 100 satır çizim hızını etkilemez ama kaydırmayı uzatır. Yapıldı (7 Aralık 2026): dersleri biten üniteler kapalı gelir.

Doğrulanamayanlar: canlı sitenin önbellek başlıklarına bu sohbetten bakılamadı (ağ izni yok). Claude bağlantısında bir yayın çağrısı en çok 64 MiB taşıyabiliyor (araç tanımına göre); 100 dersin ses paketleri yaklaşık 85–110 MB tutar, bu yüzden birleştirmede yalnız değişen dosyalar gönderilmelidir. Bağlantının toplam boyut sınırı bilinmiyor.

### Motor hazırlığı

Ders yazmaz; motoru A2'ye hazırlar. Yayındaki 40 dersin soruları ve sırası değişmez.

Birinci bölüm, yapıldı ve yayınlandı (7 Aralık 2026):

1. Yeni türler: okuma parçası, yazarak boşluk doldurma, uzun dinlemede “Yavaş dinle” ve “Dinlediğin metni gör” (`app.js`, `style.css`, `dsl.py`). `build.py` doğrulaması ve kelime taraması, `scan.py`, `keycheck.py`, `uitest.py` yeni alanları tanıyor. `build.py` ders dosyalarını kendiliğinden buluyor; ünitesi olmayan ders, bağlanmamış okuma parçası, tutarsız boşluk doldurma, iki derste farklı metinle geçen adlı kayıt hata veriyor.
2. Ses denetimi: sayılar, yıllar, saatler, fiyatlar, yüzde, İngiliz–Amerikan yazımı ve A2 eş seslileri (`gen.py`, `asr.py`); okunuş düzeltmesi (`PHON`).
3. Açılış: service worker sayfayı önce önbellekten açıyor.
4. Denemeler: yeni türler geçici bir deneme dersiyle gerçek tıklamalarla çözüldü (yayına girmedi); service worker altı durumda denendi; 40 dersin ekran denemesi ve tam ses denetimi yeniden çalıştırıldı (sonuçlar “Durum”da).

İkinci bölüm, yapıldı ve yayınlandı (7 Aralık 2026). Ders yazılmadı; Ders 1–40'ın verisi değişmedi. Bugün yayında yalnız A1 olduğu için öğrencinin gördüğü fark küçüktür (A1 amblemi aynı görünür, rozetler aynıdır); yeni davranışlar A2 dersleri gelince devreye girer.

5. Ana ekran.
   - Amblem: ortadaki çizim sıradaki dersin seviyesidir (bütün dersler bittiyse son seviye; seviye dosyasında o dosyanın seviyesi). A1, A2 ve B1 çizimleri `app.js` `GLYPH` içinde. Çentikler o seviyenin plandaki dersleridir (`meta.py` `META["lvplan"]`); hazır olmayan dersin çentiği soluk, kesik çizgidir. A1'in son dersi bitince amblem A2'ye geçer ve giriş hareketi yeniden oynar.
   - Rozetler: ünite rozetleri ünite listesinden kurulur. Simge, ad ve açıklama `meta.py` `BD` tablosundadır (Ünite 1–17 hazır; B1 üniteleri eklenirken oraya da eklenir, eksikse `build.py` hata verir). Kimlik `u<ünite numarası>` (u1 … u17); kazanılmış rozetler bu kimlikle saklandığı için değişmez. Ünite 7 “A1 tamam”, Ünite 17 “A2 tamam”. Ünite 8–16: Yeni gelen ✈️, Planlı 📅, Akıllı alışveriş 🛒, Evrak tamam 📋, İşe hazır 💼, Hazırlıklı 🚑, İyi komşu 🔑, Yol bilir 🧭, Sosyal 🤝; Ünite 17 A2 tamam 🌟.
   - İsteğe bağlı madde de yapıldı: dersleri biten (ya da seviye testiyle bilinen) ünite ana ekranda kapalı gelir (başlık, “✓ tamam” ve “N dersi göster”); başlığa dokununca açılır. Açık kalması yalnız o oturum için hatırlanır.
   - Birleştirme sohbetinin yapacağı: yeni üniteleri `meta.py`ye `"lv": "A2"` ile eklemek. Amblem, rozet ve seviye dosyası bundan kendiliğinden çıkar. `build.py` denetler: her ünitenin rozeti var mı, seviye `lvplan` içinde mi, bir seviyenin üniteleri art arda mı, hazır ders sayısı plandakini aşıyor mu.
6. Seviye testi iki aşamalı: test önce yalnız A1 sorularını sorar (sorunun dersinin ünitesi A1 olanlar). A1 sorularının hepsi doğruysa ara ekran çıkar: “A2 sorularına geç” ya da “Burada bitir, Ders 41 ile başla”. A1'de yanlış varsa test bugünkü gibi biter, A2 sorusu hiç sorulmaz. Ara ekranda soru sayısı ve yaklaşık süre yazar (13 soru ≈ 1 dakika hesabıyla). Hepsi doğruysa başlangıç, sorulan son seviyenin son hazır dersinden sonrasıdır. `meta.py` `PL` listesine A2 soruları birleştirmede, ders sırasıyla eklenir (sıra bozuksa `build.py` hata verir).
7. Tek dosyalı yedek seviye başına ayrı dosya: `build.py --single` → `dist/Ingilizce-A1-dersleri.html`, `dist/Ingilizce-A2-dersleri.html` (eski adı `Ingilizce-B1.html`). Her dosyada bütün derslerin metni durur (ders numaraları ve soru kimlikleri her dosyada aynı) ama `COURSE.lvf` yalnız o seviyenin derslerini gösterir; dosyaya yalnız o seviyenin derslerinin istediği sesler gömülür (tekrar bölümlerinde geçen önceki seviye sesleri dahil). Seviye dosyasında yanlışlar listesi, oyunlar, kelime kartları, rozetler ve seviye testi o seviyeyle sınırlıdır; son derste “Sıradaki ders” düğmesi çıkmaz, “sonraki seviye ayrı dosyada” yazar.

Denemeler (7 Aralık 2026):
- 40 ders: derleme çıktısındaki ders verisi yayındakiyle birebir aynı (`tools/same.py`). 40 dersin bütün soruları gerçek tıklamalarla baştan sona çözüldü (uitest.py; sonuçlar “Durum”da). Ses yerinde denetimi (sescheck.py) üç sürümde de 1710 / 1710: GitHub, Claude bağlantısı, A1 dosyası. Claude bağlantısının 40 ses paketi ve ikonu yayındakiyle aynı çıktı (sha256); yalnız `index.html` gönderildi.
- A2 davranışları geçici “sahte A2 dersleri”yle denendi (Ders 41–70 = Ders 11–40'ın kopyası, Ünite 8–12, 48 A2 test sorusu; yayına girmedi): `tools/a2sahte.py` çalışma alanını kurar, `tools/a2test.py` gerçek tıklamalarla dener. 46 denetimin hepsi geçti: amblem A1→A2 geçişi, 60 çentik (10 yanık, 30 soluk), u1–u12 rozetleri, ünitelerin kapanıp açılması, seviye testinin beş yolu (A1'de iki yanlış; A1'de tek yanlış; A1 tam → ara ekran → burada bitir; A1 tam → A2'de yanlış; hepsi doğru), A1 ve A2 dosyaları (görünen derslerin bütün sesleri dosyada, A2 dosyası 30 derste 26,8 MB), 360 px ekranda taşma yok.
- Denenmeyenler: iPhone (Safari) ve gerçek telefon; iki seviye dosyasının aynı telefonda ilerlemeyi paylaşıp paylaşmadığı (dosyadan açılan sayfaların tarayıcı deposu telefona ve tarayıcıya göre değişir; paylaşmazsa her dosyada ilerleme ayrı tutulur).

### A2 birleştirme notları

“Birleştirme sohbeti” adımları geçerlidir; A2'de şunlar eklenir.

- Birinci birleştirme: `unite-8` … `unite-12` (Ders 41–70). Sürüm etiketi: “Sürüm 4 · A2 ilk yarı · 70 ders”. **Yapıldı, 7 Aralık 2026** (sonuçlar “Durum”da). İkinci birleştirme: `unite-13` … `unite-17` (Ders 71–100). Sürüm etiketi: “Sürüm 5 · A2 tamam · 100 ders” (kullanıcının yazdığı). **Yapıldı, 7 Aralık 2026** (sonuçlar “Durum”da).
- `meta.py`: yeni üniteler `"lv": "A2"` ile, başlık ve alt başlık bu dosyadaki ünite tablolarından alınır; `road` metni güncellenir; seviye testine her konu dersi için iki soru eklenir (`PL` sonuna, ders sırasıyla; test bunları kendiliğinden ikinci aşama yapar). Ünite rozetleri `BD` tablosunda hazırdır, amblem kendiliğinden A2'ye geçer; ayrıca bir şey yapılmaz.
- Aynı dosya adına düşen farklı metin taramasına “A2 ses notları”ndaki çiftler de katılır.
- Dallar birbirinden habersiz yazıldığı için aynı özel ad ya da aynı uzun dinleme adı iki dalda farklı metinle geçebilir; adlı kayıtların adları ders numarasıyla başlamalıdır (örnek `d47a`).
- Claude bağlantısına yalnız `index.html` ve yeni derslerin paketleri gönderilir (eski bir dersin sesi düzeltilmediyse eski paketler değişmez); tek çağrıya sığmazsa ikiye bölünür.
- Tek dosyalı yedek: `python3 build.py --single` iki dosya üretir (`Ingilizce-A1-dersleri.html`, `Ingilizce-A2-dersleri.html`); ikisi de kullanıcıya gönderilir. A2 dosyası `sescheck.py` ile denetlenirken gizli A1 derslerinin sesleri “eksik” görünür (dosyada yoktur, bilerek); görünen derslerin sesleri `tools/a2test.py` 8. bölümündeki gibi denetlenir.
- `tools/a2test.py` birinci birleştirmede gerçek Ders 41–70 ile çalıştırıldı (A2 test soru sayısı artık sayfadan okunuyor): 46 / 46. İkinci birleştirmede 100 derse ve 17 üniteye göre güncellendi (u17 “A2 tamam” denetimi eklendi): 48 / 48. B1 eklenince sayılar yeniden güncellenmelidir.
- İkinci birleştirmede seviye testine Ders 71–75, 77–81, 83–87, 89–93, 95–99 için ikişer soru eklendi (`PL` sonunda, ders sırasıyla; 50 soru, `tools/plscan.py 116` ile denetlendi).
- `tools/uitest.py`: okuma parçası kutuya sığıyorsa “Tamamını göster” düğmesi gizlidir; betik artık yalnız görünür düğmeye dokunuyor (birinci birleştirmede düzeltildi).

## A2'ye bırakılanlar (hepsi yerleştirildi)

gelecek zaman: going to (Ders 47), will (48) · karşılaştırma (53–55) · much / many (56), some / any ayrıntısı (57) · should (59), must (60), have to (61) · geçmiş zamanın devamı ve daha çok düzensiz fiil (41, 43–45, 72, 87; past continuous 71–72) · zarflar (63) · bağlaçlar: because, so (42), when (43, 72, 79) · uzun okuma parçaları (her konu dersinde bir tane; “Yeni alıştırma türleri”).

## B1'e bırakılanlar

ikinci koşul (If I had…) ve sıfır koşul · past perfect · used to · dolaylı anlatım (He said that…) · edilgen çatının öbür zamanları ve üretimi · present perfect continuous · ilgi cümleciklerinin ayrıntısı (whose, where, virgüllü cümlecik) · although, despite, unless · be able to · tahmin bildiren must / can't · soru ekleri (isn't it?) · dönüşlü zamirler (myself) · artikel ayrıntısı · so / such · would rather · öbek fiiller (phrasal verbs) toplu · serbest yazma (kısa mektup, şikâyet, özgeçmiş).

A2 listelerine yer kalmadığı için girmeyen gündelik kelime kümeleri B1'in ilk ünitelerinde tamamlanmalıdır: çatal bıçak ve mutfak eşyası, banyo ve temizlik malzemesi, hayvan adları, vücudun kalan bölümleri, meslek ve hobi adlarının kalanı.
