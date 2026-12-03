İngilizce B1 uygulaması — kaynak dosyalar (sonraki oturumlar için)

Bu klasör uygulamanın bir parçası değildir; yeni ders eklerken çalışma alanını yeniden kurmak içindir.
Önce PLAN.md okunur (müfredat, durum, kurallar); bu dosya teknik akıştır.

Kurulum (boş bir çalışma alanında):
  /home/claude/work/app/            build.py, audiomap.json, clips.json
  /home/claude/work/app/src/        app.js, style.css
  /home/claude/work/app/content/    dsl.py, meta.py, l08.py … l18.py, l01_07.json (ilk 7 ders, eski biçim)
  /home/claude/work/tools/          tts.py, asr.py, gen.py, audit.py, uitest.py, scan.py, keycheck.py, sescheck.py
  /home/claude/work/app/site/audio/ eski sesler: depodaki a/<numara>.mp3 dosyaları audiomap.json'a göre <ad>.mp3 adıyla kopyalanır
  (bu klasördeki *.py.txt dosyalarının sonundaki .txt atılır)
  pip install --break-system-packages kokoro-onnx sherpa-onnx playwright   (tarayıcı: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers hazır gelir)

Akış:
  1. Yeni ders: content/lNN.py yaz (dsl.py yardımcılarıyla), build.py içindeki NEW listesine ve meta.py'deki ünitelere ekle.
     meta.py'deki seviye testine (PL) her yeni konu dersi için iki soru eklenir; eklenmezse test bütün dersleri "biliyorsun" sayabilir.
  2. python3 build.py            -> doğrulama, clips.json, site/index.html
     Deneme derlemeleri audiomap.json'a numara ekler. Metinler kesinleşene kadar her deneme derlemesinden sonra audiomap.json
     depodaki hâline geri alınır; yeni numaralar yalnız son derlemede verilir (kullanılmayan numara kalmasın).
  3. python3 tools/gen.py        -> eksik sesleri Kokoro ile üretir, her birini Whisper ile denetler (site/audio/<ad>.mp3)
     Modeller: kokoro-onnx (kokoro-v1.0.onnx, voices-v1.0.bin; GitHub thewh1teagle/kokoro-onnx releases, model-files-v1.0),
     sherpa-onnx whisper small.en (GitHub k2-fsa/sherpa-onnx releases, asr-models). /home/claude/work/tts altına iner.
     Süre: kayıt başına yaklaşık 3 saniye (Ünite 3'ün 276 kaydı yaklaşık 15 dakika).
  4. python3 build.py --single   -> /home/claude/s (yayın klasörü: index.html + a/<numara>.mp3) ve dist/Ingilizce-B1.html
  5. python3 tools/audit.py      -> bütün kayıtların (eski ve yeni) konuşma tanıma denetimi
  6. python3 tools/uitest.py /home/claude/s [ders dizinleri]  -> telefon ekranında uçtan uca deneme (Playwright).
     Verilen dersler (dizin 0'dan başlar; verilmezse 14 ve 16) gerçek tıklamalarla baştan sona çözülür.
     uitest.py her adımda ekrana sığmayan öğe var mı diye ölçer (390 px gerçek tıklama, ardından 360 px'te bütün sorular);
     40 dersin tamamı için: python3 tools/uitest.py /home/claude/s $(seq 0 39)   (yaklaşık 8 dakika)
  6b. Yardımcı denetimler:
     python3 tools/scan.py [ilk_ders]      -> geniş öğretilmemiş kelime taraması: seçenekler, eşleştirmeler, yazma cevapları, kalın İngilizce bölümler de taranır.
                                              “YENİ” satırları tek tek okunur; bilerek yanlış kurulmuş biçimler (He cans, goed) serbesttir.
     python3 tools/keycheck.py [ilk_ders]  -> boşluk doldurma sorularında doğru seçenek boşluğa konunca ses metniyle aynı cümle çıkıyor mu
                                              (Türkçe cevaplı ve iki boşluklu sorular listede görünür; onlar hata değildir).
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

Önemli:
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
  - AÇIK İŞ (tam denetim çalıştırılacaksa): konuşma tanıma tarihleri, sıra sayılarını ve yılları rakamla yazar ("5 June", "5th", "1995").
    audit.py / gen.py karşılaştırmasından önce canon'a şu çeviriler eklenmelidir, yoksa Ders 33 ve 36'nın doğru kayıtları "UYUŞMADI" görünür:
    tarih ("5 June", "5th June", "the 5th of June" -> "the fifth of june"), sıra sayısı (1st -> first … 31st -> thirty first),
    yıl (1995 -> nineteen ninety five), forth -> fourth, "I.D." -> "ID". Bu çeviriler henüz yazılmadı; 3 Aralık 2026 birleştirmesinde tam denetim çalıştırılmadı.
