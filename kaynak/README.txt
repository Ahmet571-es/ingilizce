İngilizce B1 uygulaması — kaynak dosyalar (sonraki oturumlar için)

Bu klasör uygulamanın bir parçası değildir; yeni ders eklerken çalışma alanını yeniden kurmak içindir.
Önce PLAN.md okunur (müfredat, durum, kurallar); bu dosya teknik akıştır.

Kurulum (boş bir çalışma alanında):
  /home/claude/work/app/            build.py, audiomap.json, clips.json
  /home/claude/work/app/src/        app.js, style.css
  /home/claude/work/app/content/    dsl.py, meta.py, l08.py … l100.py, l01_07.json (ilk 7 ders, eski biçim)
  /home/claude/work/tools/          tts.py, asr.py, gen.py, audit.py, uitest.py, scan.py, keycheck.py, sescheck.py, swtest.py, same.py, sameid.py, a2sahte.py, a2test.py,
                                    phoncheck.py, plscan.py, audiocap.py, offtest.py
  /home/claude/work/app/site/audio/ eski sesler: depodaki a/<numara>.mp3 dosyaları audiomap.json'a göre <ad>.mp3 adıyla kopyalanır
  (bu klasördeki *.py.txt dosyalarının sonundaki .txt atılır)
  pip install --break-system-packages kokoro-onnx sherpa-onnx playwright   (tarayıcı: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers hazır gelir)

Akış:
  1. Yeni ders: content/lNN.py yaz (dsl.py yardımcılarıyla) ve meta.py'deki ünitelere ekle.
     build.py, content/ içindeki lNN.py dosyalarını kendiliğinden bulur (NEW listesine elle ekleme yok; numaralar 8'den başlayıp kesintisiz olmalı).
     Bir ders hiçbir ünitede yoksa ya da iki ünitede geçiyorsa build.py hata verir.
     meta.py'deki seviye testine (PL) her yeni konu dersi için iki soru eklenir; eklenmezse test bütün dersleri "biliyorsun" sayabilir.
  2. python3 build.py            -> doğrulama, clips.json, site/index.html
     Deneme derlemeleri audiomap.json'a numara ekler. Metinler kesinleşene kadar her deneme derlemesinden sonra audiomap.json
     depodaki hâline geri alınır; yeni numaralar yalnız son derlemede verilir (kullanılmayan numara kalmasın).
  3. python3 tools/gen.py        -> eksik sesleri Kokoro ile üretir, her birini Whisper ile denetler (site/audio/<ad>.mp3)
     Modeller: kokoro-onnx (kokoro-v1.0.onnx, voices-v1.0.bin; GitHub thewh1teagle/kokoro-onnx releases, model-files-v1.0),
     sherpa-onnx whisper small.en (GitHub k2-fsa/sherpa-onnx releases, asr-models). /home/claude/work/tts altına iner.
     Süre: kayıt başına yaklaşık 3 saniye (Ünite 3'ün 276 kaydı yaklaşık 15 dakika).
  4. python3 build.py --single   -> /home/claude/s (yayın klasörü: index.html + a/<numara>.mp3) ve dist/Ingilizce-<seviye>-dersleri.html
                                    (tek dosyalı yedek, seviye başına bir dosya: Ingilizce-A1-dersleri.html, A2 dersleri gelince Ingilizce-A2-dersleri.html)
  5. python3 tools/audit.py      -> bütün kayıtların (eski ve yeni) konuşma tanıma denetimi
  6. python3 tools/uitest.py /home/claude/s [ders dizinleri]  -> telefon ekranında uçtan uca deneme (Playwright).
     Verilen dersler (dizin 0'dan başlar; verilmezse 14 ve 16) gerçek tıklamalarla baştan sona çözülür.
     uitest.py her adımda ekrana sığmayan öğe var mı diye ölçer (390 px gerçek tıklama, ardından 360 px'te bütün sorular);
     40 dersin tamamı için: python3 tools/uitest.py /home/claude/s $(seq 0 39)   (yaklaşık 8 dakika)
  6b. Yardımcı denetimler:
     (scan.py ve keycheck.py content/ içindeki bütün ders dosyalarına bakar; yeni dersler kendiliğinden girer.)
     python3 tools/scan.py [ilk_ders]      -> geniş öğretilmemiş kelime taraması: seçenekler, eşleştirmeler, yazma cevapları, kalın İngilizce bölümler,
                                              okuma parçaları ve yazarak boşluk doldurma cevapları da taranır.
                                              “YENİ” satırları tek tek okunur; bilerek yanlış kurulmuş biçimler (He cans, goed) serbesttir.
     python3 tools/keycheck.py [ilk_ders]  -> boşluk doldurma sorularında doğru seçenek boşluğa konunca ses metniyle aynı cümle çıkıyor mu
                                              (Türkçe cevaplı ve iki boşluklu sorular listede görünür; onlar hata değildir).
     python3 tools/same.py <yayındaki index.html> <yeni index.html> -> ders verisi, soru sırası, seviye testi ve ses numaraları yayındakiyle aynı mı
                                              (ders yazmayan sohbetlerde “yayındaki derslerin soruları ve sırası değişmedi” bununla gösterilir;
                                              son satır [ön ek]: birleştirmede yayındaki dersler, test soruları, üniteler ve ses numaraları yeni derlemenin başında aynen duruyor mu)
     python3 tools/plscan.py [ilk_soru]     -> seviye testi sorularında, sorunun dersine kadar öğretilmemiş kelime (birleştirmede eklenen sorular için; 7 Aralık 2026'da eklenenler 116'dan başlar)
     python3 tools/phoncheck.py [kelime …]   -> eş yazımlı kelimelerin okunuşu: her kaydın ses motoruna giden son fonemleri (gen.py düzeltmeleri ve PHON uygulanmış)
                                              kelime kelime kümelenir (excuse “ekskyuus/ekskyuuz”, use, geçmiş zamanda read, lives, close …). Konuşma tanıma bu farkları yakalayamaz.
     python3 tools/offtest.py              -> internetsiz kullanım ve ilerleme yedeği (Playwright, /home/claude/s, seslerin hepsi gerekir; yaklaşık 1 dakika):
                                              bütün sesleri indir, ağı kes, hiç dinlenmemiş derslerde ses çalıyor mu; indirme yarıda kesilince kaldığı yerden
                                              sürüyor mu; sesleri sil; yedek kodu başka tarayıcıda aynı ilerlemeyi getiriyor mu; 360 px'te taşma.
     python3 tools/audiocap.py /home/claude/s -> bir oturumda 1100 farklı ses çalınınca ses hâlâ çalıyor mu (Chrome'un “too many WebMediaPlayers” engeli; app.js keepA)
     python3 tools/sameid.py               -> aynı dosya adına (aid) düşen farklı ses metni var mı (bütün dersler ve seviye testi; “were” / “We're”,
                                              “well” / “We'll”, “am” / “a.m.” gibi). Birleştirmede çalıştırılır; çıktı “farklı metinli ortak ad: 0” olmalı.
     python3 tools/sescheck.py <klasör|adres> -> her dersin istediği ses yerinde mi, açılıyor mu (dinlemez). /home/claude/s, /home/claude/sp,
                                              tek dosya (index.html adıyla bir klasöre kopyalanır) ve canlı adres için çalışır.
  7. Yayın (iki yer):
     a) GitHub: /home/claude/s içeriği bu deponun köküne kopyalanır, kaynaklar kaynak/ altına; commit, sonra
        git push origin main  ve  git push origin main:gh-pages   (site gh-pages dalından yayınlanır:
        https://ahmet571-es.github.io/ingilizce/). Bu depoda seslerin hepsi a/ altında durur; tek dosyalı
        HTML için de buradan alınır (audiomap.json ad -> numara eşlemesini verir).
     b) Claude bağlantısı (artifact "İngilizce B1"): bir sürüm en çok 512 dosya tutabildiği için sesler tek tek konamaz.
        build.py ayrıca /home/claude/sp klasörünü üretir: index.html (PK = ses numarası -> paket) + icon-192.png + p/<ders>.json.
        Her paket, ilk kez o derste kullanılan seslerdir ([[numara, base64], …]); uygulama paketi ilk gerektiğinde indirir.
        Yayın: publish_files, mode "replace", /home/claude/sp içindeki bütün dosyalar (index.html, icon-192.png, p/*.json).
        GitHub sürümünde PK = null'dır ve sesler eskisi gibi a/<numara>.mp3 olarak okunur.
        Deneme: tools/uitest.py /home/claude/sp (paketli sürüm de aynı denemeden geçer).

Birleştirme (paralel ünite dalları; iki A2 birleştirmesinde de, 7 Aralık 2026, böyle yapıldı):
  - git merge --no-ff origin/unite-N (ünite sırasıyla). Dallar yalnız kaynak/lNN.py.txt ve kaynak/ses/<ad>.mp3 ekler; aynı ad iki dalda varsa
    içerikleri aynı olmalı (farklıysa git çakışma verir). Adı audiomap.json'da bulunan ses dallardan alınmaz.
  - Çalışma alanı: ders dosyaları content/'e, kaynak/ses/*.mp3 site/audio/'ya kopyalanır; meta.py'ye üniteler ve seviye testi soruları eklenir.
  - Deneme derlemelerinden sonra audiomap.json depodaki hâline geri alınır; yeni numaraları son derleme verir (ad sırasıyla, sondan).
  - Tam ses denetimi yalnız yeni kayıtlar için: python3 tools/audit.py <yayın klasörünün kopyası> $(yeni adlar)   (denetim sürerken build.py
    /home/claude/s'yi sildiği için kopya üzerinde çalıştırılır; kayıt başına yaklaşık 2 saniye, aynı anda ekran denemesi çalışırsa iki katı).
  - Yayından sonra kaynak/ses/ silinir (sesler a/<numara>.mp3 olarak durur).
  - İkinci birleştirmede eklenen adımlar: tools/phoncheck.py (eş yazımlı kelimeler; yanlış okunan kayıt PHON ile aynı numarada yeniden üretilir, sonra
    o kaydın yayınlanmış olduğu Claude bağlantısı paketi de yeniden gönderilir), tools/plscan.py (yeni seviye testi soruları), tools/same.py [ön ek] satırı.
  - Bellek: uitest.py'nin bütün dersleri motorla çözen ve 360 px'te ölçen bölümleri 100 derste tek çağrıda tarayıcının belleğini dolduruyordu (Chromium
    DOM çöpünü ancak çağrı bitince toplar; 3,9 GB'ta süreç öldü). Artık ders ders ayrı çağrı yapılıyor, 360 px bölümünden önce sayfa yenileniyor.
  - Süre: tam ses denetimi (1653 yeni kayıt) ekran denemeleriyle aynı anda çalışınca yaklaşık 80 dakika sürdü (2 işlemcili çalışma alanı).

İnternetsiz kullanım ve ilerleme yedeği (11 Aralık 2026):
  - Sesler sw.js'de ayrı ve kalıcı "ses-1" önbelleğinde durur; sürüm önbelleği (b1-…) değişince silinmez. Önbellekte olan ses internetsiz çalar,
    olmayan ses ağdan bir kez bütünüyle indirilip önbelleğe konur (dinlenen her ses kendiliğinden kalır). Ses öğelerinin parça (Range) isteklerine
    önbellekten 206 döner (Safari bunu ister). İnternet varken önbellekteki ses her oturumda bir kez If-None-Match ile sorulur; düzeltilmişse yenisi gelir
    (aynı numarada yeniden üretilen kayıtlar böylece telefonlara da ulaşır).
  - Ana ekranda "İnternetsiz kullanım" paneli: "Sesleri telefona indir" bütün sesleri (AM'deki numaralar) ?dl ile ağdan çekip ses-1'e koyar; service worker
    ?dl'li ses isteklerine karışmaz. Eksik ses varken panel ana düğmenin altında, hepsi inince altta durur. AMB (toplam MB) build.py'de site/audio'daki
    seslerden hesaplanır; sesler orada yoksa 0 olur ve boyut yazılmaz. Yeni dersler eklenince yeni sesler eksik görünür, panel yeniden üste çıkar.
    Yalnız GitHub sürümünde; tek dosyalı yedekte ve Claude bağlantısında yok.
  - "İlerleme yedeği" paneli (bütün sürümlerde): ilerleme IB3-… koduna çevrilir (biçim app.js'de bkPack yanında), kişi kendine gönderir; başka telefonda
    yapıştırınca mergeIn ile eklenir, hiçbir şey silinmez. 5.191 sorunun hepsi çözülmüşken kod yaklaşık 10 bin karakter.
  - sw.js'nin ilk satırı hâlâ yalnız `const V = "b1-…";` (swtest.py ve offtest.py bu satırı düzenli ifadeyle değiştirir); SES ikinci satırda.
  - Sayfaya `const AMB = …;` satırı eklendi; same.py bunu atlar.

Önemli:
  - Bağlantı önizlemesi (11 Aralık 2026): WhatsApp, Telegram vb. linki paylaşınca kapak resmi çıkar. Resim depo kökündeki kapak.jpg (1200x630);
    build.py üretmez, yayın kopyalamasında silinmez, olduğu gibi kalır. og: etiketleri build.py'deki OG sabitinden yalnız GitHub sayfasına
    (page(..., og=True)) yazılır; tek dosyalı yedek ve Claude bağlantısı sürümünde yoktur. Kapak değişirse aynı adla değiştirilir.
  - Ses dosyası numaraları audiomap.json'da kalıcıdır; var olan numara asla değişmez, yeni kayıt sondan numara alır.
  - Soru kimlikleri "ders-sıra" biçimindedir; yayımlanmış bir derste soruların sırası değiştirilmez, yalnız sona eklenir.
  - Okunuş düzeltmeleri gen.py render() içinde: "ɔɪ" -> "oɪ" (lawyer, toilet), Türkiye -> tˈɜːkijɛ.

Adlı kayıtlar (DIALOGS):
  - Dosya adı türetilirken kesme işareti de atılır: "were" ile "We're" aynı ada ("were") düşer ve ilk yayınlanan kayıt çalar.
    Ders 37'de tek başına "were" bu yüzden adlı kayıttır: DIALOGS = {"w_were": [("f", "Were.")]}, kelime satırında 4. öğe "@w_were".
    Yeni derslerde benzer çiftlere dikkat: its / it's, were / we're, well / we'll, ill / I'll, id / I'd / ID, wont / won't, cant / can't.
    Birleştirme sohbeti, bütün derslerde aynı ada düşen farklı metin var mı diye bakar.
  - Bir sesin dosya adı metinden türetilir (aid). Harf harf söylenen "K-A-Y-A" ile "Kaya" aynı ada düşer; bu yüzden harf, numara
    ve şifre kayıtları metinle değil adla verilir: DIALOGS = {"sp_kaya": [("m", "K, A, Y, A.")]} ve soruda "@sp_kaya".
  - Yardımcılar: lau (adlı kayıtla çoktan seçmeli), ktyp (adlı kayıtla dinle ve yaz), mc(..., say="@ad"), bilgi satırında 4. öğe "@ad".
  - Tek harf ("A.") kayıtları gen.py letter() ile üretilir: harf "The letter. A." cümlesinin içinde seslendirilir, sondan kesilir
    (tek başına üretilen harf bozuk çıkabiliyor). Denetim iki kez yapılır: cümlenin tamamı ve ayrı üretilmiş "The letter" + kesilen harf.
  - Yalnız harflerden oluşan kayıt ("K, A, Y, A.") gen.py spelled() ile: önce doğal okuma, tanınmazsa tek tek harfler aralıklı dizilir.
  - gen.same(): tanınan metinle beklenen metni karşılaştırır; rakamları tek tek ("0532" = zero five three two), harfleri eş sesli
    yazımlarıyla ("why" = Y), e-postayı açarak ("ali@mail.com" = ali at mail dot com) eşler.

Ses üretimi ve denetimi notları (Ünite 4–7 sohbetlerinden):
  - live ve close A1'de hep fiildir ("liv", "klouz"). Ses motoru bazı cümlelerde "layv", "klous" okur; konuşma tanıma bu farkı yakalayamaz.
    gen.py render() içinde düzeltme satırı vardır (lˈaɪv -> lˈɪv, klˈoʊs -> klˈoʊz). A2'de sıfat olan "live" ya da "close" gerekirse bu satır o kayıt için atlanmalıdır.
    "live, lived" kaydı (Ders 38) fonemle üretildi; gen.py ile yeniden üretilmemelidir.
  - "o'clock" tek başına konuşma tanımadan geçmedi ("a clock" yazılıyor); Ders 22 kelime satırında hoparlör "nine o'clock" kaydını çalar.
  - "son" konuşma tanımada "sun" çıkar (eş sesli); gen.py HOMO listesine 'son sun' eklendi.
  - "see → saw" satırının ses metni bilerek "see. saw" (noktalı); virgüllü okununca "seesaw" duyuluyor.
  - "fifth" kaydı am_adam sesiyle, hız 1.0 ile üretildi (CAND listesindeki sesler tek kelimede geçmedi).
  - Sayılar ve yazım farkları (7 Aralık 2026'da çözüldü; önceki "açık iş"): konuşma tanıma tarihleri, sıra sayılarını, yılları, saatleri, fiyatları
    rakamla ("5th", "1995", "9:15", "€12.50", "1,200", "50%") ve kelimeleri Amerikan yazımıyla ("center", "favorite") yazar. gen.same() artık bunları
    doğru sayar: gen.variants() her rakam grubunun olası okunuşlarını üretir (yıl okunuşu, "oh" ile okuma, rakam rakam okuma), gen.canon() iki tarafı da
    Amerikan yazımına çevirir (SPELLING), "and" ve "per cent" farkını siler; bitişik ya da ayrı yazım ("seat belt" = "seatbelt", "a.m." = "am", "I.D." = "ID")
    fark sayılmaz. Harf harf söylenen kayıtlarda (K, A, Y, A) bu gevşetme uygulanmaz. Ses metinlerinde sayılar yazıyla yazılır ("nineteen ninety-five").
    Tarihler: konuşma tanıma "the fifth of June" cümlesini "5 June" diye yazar; canon() iki tarafı da "fifth june" biçimine getirir.
  - Tam ses denetimi 7 Aralık 2026'da yeniden çalıştırıldı (audit.py, yayındaki 1710 kayıt): 1707 kayıt doğrudan geçti; kalan 3 kayıt tarih kayıtlarıydı
    ("5 June" yazımı), tarih kuralı eklenince onlar da geçti. Uyuşmayan kayıt yok. Denetim yaklaşık 50 dakika sürer.
  - A2 eş seslileri gen.py HOMO listesine eklendi (flew / flu, knew / new, read / red, whose / who's …). Yeni bir özel ad ya da eş sesli gerekiyorsa oraya eklenir.

Okunuş düzeltmesi (PHON), 7 Aralık 2026:
  - Ses motoru bazı kelimeleri yanlış okur ve konuşma tanıma bunu yakalayamaz. Bilinen örnek: geçmiş zamandaki read ("red" okunmalı) her cümlede "riid" okunuyor.
    Ders dosyasına PHON sözlüğü yazılır; anahtar kaydın metni (ya da adlı kayıt için "@ad"), değer fonem değişiklikleri listesidir:
        PHON = {"I read the letter yesterday.": [("ɹˈiːd", "ɹˈɛd")], "@d44a": [("ɹˈiːd", "ɹˈɛd")]}
    build.py bunları clips.json'a yazar (anahtar hiçbir kayıtla eşleşmezse hata verir), gen.py o kaydı üretirken uygular.
    Bir metnin fonemlerini görmek için: python3 tools/gen.py --phon "I read the letter yesterday."
  - gen.py'deki genel düzeltme (lˈaɪv -> lˈɪv) life'ın çoğulu "lives" için yanlıştır; gerekirse o kayıtta PHON ile geri alınır: [("lˈɪv", "lˈaɪv")].
  - "Ms" harf harf ("em es") okunuyordu; gen.py render() içinde "miz" yapıldı. Mr ve Mrs doğru okunuyor.
  - Denendi, doğru okunuyor: work permit, a refund (isim vurgusu), wind (rüzgâr).
  - “Excuse me”: ses motoru excuse'u isim gibi (“ekskyuus”) okur. A2 derslerinde baştan PHON ile düzeltilmişti; A1'de yayındaki 24 kayıt (13 kayıt, 11 diyalog)
    yanlıştı. 7 Aralık 2026'da kanıtlandı (yayındaki “Excuse me.” kaydı, düzeltmesiz fonemlerle yeniden üretilince bayt bayt aynı çıktı) ve aynı numaralarla,
    aynı seslerle yeniden üretildi; PHON l10, l11, l12, l14, l16, l22, l25, l26, l30 sonundadır. Yeni bir “Excuse me” kaydı için PHON şarttır:
        PHON = {"Excuse me, …": [("ɛkskjˈuːs", "ɛkskjˈuːz")]}
  - use (fiil) bazı cümlelerde “yuus” okunuyor: “Until then, please use the stairs.” (Ders 82) aynı gün düzeltildi. Yeni ses yazınca tools/phoncheck.py çalıştırılır.

Ses öğesi sınırı (app.js keepA, 7 Aralık 2026):
  - Uygulama her çalınan ses için bir Audio öğesi saklıyordu ve hiç bırakmıyordu. Chrome bir sayfada 1000 ses/görüntü öğesinden sonrasını engelliyor
    (“Blocked attempt to create a WebMediaPlayer …”); denemede Sürüm 4'te 1000 farklı sesten sonra yeni sesler çalmadı. Telefonda sınır daha düşük olabilir.
  - Artık en son kullanılan 24 ses saklanıyor (ACN), eskisi bırakılıyor (src siliniyor), gerekince yeniden kuruluyor. Deneme: tools/audiocap.py.

A2 soru türleri (7 Aralık 2026 motor hazırlığı; örnekler dsl.py içindeki açıklamalarda):
  - Okuma parçası. Ders dosyasında: READS = {"r41": ("Başlık ya da None", ["birinci paragraf", "ikinci paragraf"])} ve lesson(..., reads=READS).
    Soru parçaya read("r41", mc(...)) ile bağlanır (mc, tf, fill, build… hepsi olur). Parça sorunun üstünde bir kutuda durur; kutuya sığmayan metin kutunun
    içinde kayar, "Tamamını göster" ile açılır. Parça yalnız İngilizce metindir; kelimeleri öğretilmemiş kelime taramasına girer.
    Hiçbir soruya bağlanmamış ya da tanımsız parça build.py'de hatadır.
  - Yazarak boşluk doldurma: fill(bölüm, "Boşluğu doldur: <b>Yesterday I ___ (go) to the bank.</b>", ["went"], açıklama, "Yesterday I went to the bank.")
    Sessiz sorudur; cevap klavyeyle yazılır. İkinci öğe kabul edilen cevap ya da cevaplar (büyük-küçük harf, kesme işareti, noktalama önemsiz; Amerikan yazımı
    ayrıca eklenir). Son öğe boşluğu dolu tam cümledir, cevaptan sonra dinlenir. Kalın bölümde tek boşluk olmalı; boşluk ilk cevapla dolunca (parantezli ipucu
    atılarak) tam cümle çıkmazsa build.py hata verir.
  - Uzun dinleme: DIALOGS içinde adlı kayıt (4–8 satır ya da tek kişilik anons), aynı kayda bağlı 3–4 soru: lau(bölüm, "@d47a", soru, yedek soru, seçenekler,
    açıklama, ll=True). ll=True "Yavaş dinle" düğmesini çıkarır (0,8 hız). Kayda bağlı SON soruya ayrıca tr=True verilir: cevaptan sonra "Dinlediğin metni gör"
    düğmesi çıkar (metin öbür soruların cevabını göstermesin diye yalnız sonuncuda). Adlı kayıtların adı ders numarasıyla başlar (d47a, d47b).
  - Bu alanların hepsi isteğe bağlıdır; Ders 1–40'ın verisi değişmedi (7 Aralık 2026 derlemesinde ders verisi yayındakiyle birebir aynıydı).
  - uitest.py yeni türleri gerçek tıklamalarla çözer: okuma kutusunu açıp kapatır, dinleme metnini açar, her adımda taşma ölçer.
  - Yazım örneği: kaynak/ornek_a2.py.txt (üç türün de kullanıldığı küçük bir deneme dersi; ders değildir).

Seviyeler, amblem, rozetler, seviye testi, seviye dosyaları (motor hazırlığı 2. bölüm, 7 Aralık 2026):
  - Seviye, ünitenin "lv" alanıdır (meta.py units). META["lvplan"] seviye başına plandaki ders sayısıdır (A1 40, A2 60, B1 80).
    app.js başında LVL (seviye -> ilk ders, son hazır ders, plandaki sayı), LVO (seviye sırası), lvOf(L), unitOf(L) kurulur.
  - Amblem: emblem() ve GLYPH (A1, A2, B1 çizimleri; her çizgi pathLength="100" ile çizilir, style.css'teki a1draw hareketi hepsine uyar).
    Seviye heroLevel(): sıradaki dersin seviyesi; bitmişse son seviye; seviye dosyasında dosyanın seviyesi. Seviye değişince giriş hareketi yeniden oynar.
  - Ünite rozetleri: meta.py BD = {ünite numarası: (simge, ad, açıklama)}; build.py her üniteye "bd" alanı olarak yazar, app.js BADGES listesini
    ünitelerden kurar (kimlik u<numara>). Rozet sayısı nBadges(): yalnız listedeki rozetleri sayar.
  - Kapalı üniteler: dersleri biten ya da seviye testiyle bilinen ünite (known(L)) kapalı gelir; data-act="unit" açar ve kapar (openU, oturumluk).
    tools/uitest.py ders satırına open_lesson() ile gider: satır görünmüyorsa önce ünite başlığına dokunur.
  - Seviye testi: plStages() PL sorularını seviyelere böler. Bir aşamanın hepsi doğruysa plFinish() ara ekranı açar (plr.mid; düğmeler plmore, pldone),
    yanlış varsa plDone() başlangıcı hesaplar. Ara ekranda hiçbir şey kaydedilmez; "Ana ekran"a dönülürse test bırakılmış olur (eskisi gibi).
    build.py denetler: PL soruları ders sırasıyla dizili mi, ders dizini var mı.
  - Seviye dosyası (COURSE.lvf): build.py --single her seviye için bir dosya yazar. Dosyada bütün derslerin metni vardır, sesleri yalnız o seviyenin
    derslerinin istediği kayıtlardır (build.py "uses": her ses hangi derslerde geçiyor) artı ses denetimi için "hello". app.js VIS[L] = ders bu dosyada
    görünür mü; ana ekran, sıradaki ders, yanlışlar, dersin başındaki eski yanlışlar, oyun havuzu, kelime kartları, "Sonuçlarımı kopyala" ve rozetler
    VIS ile sınırlıdır. Bağlantı sürümlerinde lvf yoktur, VIS hep doğrudur.
  - build.py artık .pyc önbelleği yazmaz (sys.dont_write_bytecode): aynı saniyede aynı boyda değişen meta.py'nin eski hâlinin okunduğu görüldü.
  - A2 denemesi (ders yazmadan): python3 tools/a2sahte.py (Ders 11–40'ın kopyası Ders 41–70 olarak, /home/claude/work/fake; çıktı /home/claude/fs),
    cd /home/claude/work/fake && python3 build.py --single, sonra
    python3 /home/claude/work/tools/a2test.py /home/claude/fs dist/Ingilizce-A1-dersleri.html dist/Ingilizce-A2-dersleri.html   (46 denetim, yaklaşık 3 dakika)

Service worker (7 Aralık 2026):
  - Eskiden her açılışta önce ağa soruyordu; çok yavaş bağlantıda sayfanın tamamı inene kadar boş ekran kalıyordu (100 derslik sayfada 35 saniye ölçüldü).
  - Şimdi sayfa önce cihazdaki kopyadan açılır. Yeni sürüm, sw.js değişince arkada iner ve bir sonraki açılışta geçerli olur; o sırada uygulama açıksa
    "Yeni sürüm indi" bildirimi çıkar. Kurulum, inen sayfanın özetini sw.js'teki sürümle karşılaştırır; tutmuyorsa (yayın yarıda yakalandıysa) kurulmaz,
    sonraki açılışta yeniden dener. Bu yüzden sw.js ile index.html her zaman aynı derlemeden, birlikte yayınlanır.
  - Sesler eskisi gibi önce ağdan istenir; ağ yoksa daha önce dinlenmiş kayıt önbellekten gelir. Sesleri "önce önbellek" yapmak bilerek ertelendi:
    iPhone'da ses dosyalarının parça parça istenmesi önbellekten verilen cevapla sorun çıkarabilir ve iPhone'da deneme yapılamadı.
  - Deneme betiği: kaynak/swtest.py.txt (eski sürümden geçiş, yavaş ağ, ağ yok, yeni sürüm, yarım yayın, ilk kez gelen kullanıcı). sw.js ya da kayıt kodu
    değişirse yeniden çalıştırılır: python3 swtest.py (yollar betiğin başında; /home/claude/s ve /home/claude/base/index.html ister).
    iPhone (Safari) üzerinde denenmedi.
