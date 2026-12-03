# İngilizce B1 uygulaması — A1 müfredatı ve çalışma düzeni

Bu dosya, yeni ders yazan her sohbetin ilk okuyacağı dosyadır. Teknik akış `kaynak/README.txt` içindedir.

## Durum (3 Aralık 2026)

- Yayında: Ders 1–40 (Ünite 1–7), Sürüm 3. **A1 tamam.** Adres: https://ahmet571-es.github.io/ingilizce/
- Sayılar: 40 ders, 2079 soru (seviye testinde ayrıca 66 soru), 1710 ses kaydı (numara 1–1710).
- Birleştirme sohbeti (3 Aralık 2026): `unite-4`, `unite-5`, `unite-6`, `unite-7` dalları bu sırayla `main`e alındı. Dallardan 1035 yeni ses geldi (adı yayında zaten bulunan 11 kayıt alınmadı), bir kayıt (`w_were`) birleştirmede üretildi; yeni sesler 675–1710 numaralarını aldı.
- Birleştirmede bulunan hata: Ders 37'nin kelime kartındaki “were”, dosya adı Ders 4'teki “We're” ile aynı olduğu için o kaydı çalıyordu. Adlı kayıt `w_were` ile düzeltildi (ayrıntı `kaynak/README.txt`, “Adlı kayıtlar”).
- Bu birleştirmede tam ses denetimi (audit.py) kullanıcının isteğiyle çalıştırılmadı; her dersin istediği ses dosyasının yerinde olduğu ve açıldığı doğrulandı (tools/sescheck.py). Dalların sesleri kendi sohbetlerinde tek tek denetlenmişti.
- Sıradaki: A2 (60 ders). A2 müfredatı (ders ders dilbilgisi ve kelime listesi) bu dosyaya yazılmadan A2 dersi yazılmaz.
- Claude bağlantısı (artifact "İngilizce B1") sesleri tek tek dosya olarak değil ders paketleri olarak taşır (bir sürüm en çok 512 dosya tutabiliyor); ayrıntı `kaynak/README.txt` içinde.
- Tek dosyalı HTML 30,7 MB (seslerin tamamı içinde). Dağıtım bağlantıdan yapılır; tek dosya yedektir.
- Ana ekran başlığı (3 Aralık 2026, kullanıcının isteğiyle): yazılar kaldırıldı, yerine A1 ödül amblemi kondu (defne dalları, yıldız, çizilerek gelen “A1”; çevredeki 40 çentik 40 derstir, biten dersin çentiği altın yanar). Kod: `app.js` içinde `heroA1()`, stil: `style.css` içinde `.hero.a1`. `meta.py`deki `kick`, `h1`, `sub` alanları ana ekranda artık kullanılmıyor. A2 dersleri eklenince amblem yeniden ele alınmalı (çentik sayısı ders sayısına göre kendiliğinden artar, ama ortadaki “A1” yazısı sabittir).

## Kullanıcının yazacağı cümleler

| Kullanıcı ne yazar | Sohbet ne yapar |
|---|---|
| `İngilizce B1 uygulaması` | Sıradaki üniteyi (bu dosyadaki "Durum"a göre) yazar, sesleri üretir, dener, yayınlar; sonunda "Durum"u günceller. Soru sormadan başlar. |
| `İngilizce B1 uygulaması: Ünite N` | Paralel çalışma: yalnız Ünite N'nin derslerini kendi dalında yazar (aşağıdaki kurallar). Yayınlamaz. |
| `İngilizce B1 uygulaması: birleştir` | Paralel dalları sırayla birleştirir, sesleri numaralar, dener, yayınlar. |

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

## Birleştirme sohbeti

1. `unite-N` dallarını ünite sırasıyla `main`e alır; `meta.py`ye üniteleri, `build.py`deki NEW listesine dersleri ekler.
2. `kaynak/ses/` altındaki sesleri `site/audio/`ya taşır; build yeni numaraları `audiomap.json`a sondan ekler. Adı `audiomap.json`da zaten bulunan bir ses (örneğin Ünite 3'te yayınlanan `yesido`) dallardan alınmaz; yayındaki kayıt ve numarası geçerlidir.
   Paralel dallar Ünite 3 yayınlanmadan açıldı: tekrar bölümlerindeki Ünite 3 kelimeleri yukarıdaki "Şimdiye kadar öğretilenler" listesiyle karşılaştırılır; `dsl.py`, `build.py`, `gen.py`, `audit.py`, `uitest.py` için `main`deki sürüm geçerlidir. `meta.py`deki seviye testine her yeni konu dersi için iki soru eklenir.
3. Öğretilmemiş kelime taramasına, tam ses denetimine (audit.py) ve ekran denemesine bakar; hataları düzeltir.
   Ayrıca: aynı dosya adına düşen farklı metin var mı diye bakar (kesme işareti atıldığı için “were” = “We're”; ayrıntı README.txt). Geniş kelime taraması `tools/scan.py` (seçenekler ve cevaplar dahil), cevap anahtarı tutarlılığı `tools/keycheck.py`, seslerin yerinde olması `tools/sescheck.py` ile denetlenir.
4. `main` ve `gh-pages`e gönderir, Claude bağlantısını (artifact "İngilizce B1") günceller, tek dosyalı HTML'i üretir, "Durum"u günceller.

## Şimdiye kadar öğretilenler (Ders 1–40)

Ders 19–40 (Ünite 4–7): aşağıdaki ünite tablolarında ders ders yazılıdır; hepsi yayında. A2 dersleri yazılırken bu tablolar ile aşağıdaki iki paragraf birlikte “öğretilmiş” sayılır.

Ders 13–18 (Ünite 3): have, has · don't have, doesn't have · Do you have…? Does he have…? · Yes, I do. No, I don't. Yes, he does. No, he doesn't. · and, but, any, for (for two nights), some, with, without · can, can't · Can you…? Can I…? Can I have…? · Yes, I can. No, I can't. · I'd like…, I would like… · Would you like…? · Yes, please. No, thank you. · otel (reservation, room, key, bed, single room, double room, night, wifi, password) · eşya ve para (money, card, cash, pen, charger, towel) · alfabenin 26 harfi (Z “zii”), spell, first name, surname, number, phone number, room number, zero, email, at, dot, again · ali@mail.com (“ali at mail dot com”), soyadı Kaya · fiiller (speak, help, pay, see, open, come) · English, Turkish, a little, of course, by card, in cash · kafe (coffee, tea, water, milk, sugar, bread, cheese, sandwich, soup, menu, the bill) · kalıplar (I have a reservation. Here is your key. What is the wifi password? How do you spell it? Again, please. Can you help me? Can I pay by card? Anything else? That's all. Can I have the bill, please?).

Ders 1–12: to be (am, is, are; olumsuz; soru; kısa cevap) · I, you, he, she, it, we, they · my, your, his, her, our, their · a, an, the · çoğul -s · sayılar 1–100 · this, that · what, where, how, how old, how much · from, in, on the left, on the right, next to, near here, over there, here · there is, there are, Is there…? · meslekler (student, teacher, doctor, nurse, lawyer, engineer, artist) · ülkeler (Türkiye, Germany, England, Canada) · sıfatlar (happy, tired, ready, busy, good) · yolculuk (passport, ticket, bag, visa, airport, gate, exit, toilet, bus, station, taxi, hotel) · şehir (bank, hospital, pharmacy, supermarket, restaurant, university) · para (dollar, euro) · kalıplar (Hello, Hi, Good morning, Good night, Goodbye, Bye, Yes, No, Please, Thank you, Thanks, Nice to meet you, No problem, Here you are, Welcome to…, Excuse me, Sorry, You're welcome) · book, phone, name.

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

## A2'ye bırakılanlar

gelecek zaman (going to, will) · karşılaştırma (bigger, more expensive) · much / many, some / any ayrıntısı · should, must, have to · geçmiş zamanın devamı ve daha çok düzensiz fiil · zarflar · bağlaçlar (because, so, when) · uzun okuma parçaları.
