İngilizce B1 uygulaması — kaynak dosyalar (sonraki oturumlar için)

Bu klasör uygulamanın bir parçası değildir; yeni ders eklerken çalışma alanını yeniden kurmak içindir.
Önce PLAN.md okunur (müfredat, durum, kurallar); bu dosya teknik akıştır.

Kurulum (boş bir çalışma alanında):
  /home/claude/work/app/            build.py, audiomap.json, clips.json
  /home/claude/work/app/src/        app.js, style.css
  /home/claude/work/app/content/    dsl.py, meta.py, l08.py … l18.py, l01_07.json (ilk 7 ders, eski biçim)
  /home/claude/work/tools/          tts.py, asr.py, gen.py, audit.py, uitest.py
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
  - Bir sesin dosya adı metinden türetilir (aid). Harf harf söylenen "K-A-Y-A" ile "Kaya" aynı ada düşer; bu yüzden harf, numara
    ve şifre kayıtları metinle değil adla verilir: DIALOGS = {"sp_kaya": [("m", "K, A, Y, A.")]} ve soruda "@sp_kaya".
  - Yardımcılar: lau (adlı kayıtla çoktan seçmeli), ktyp (adlı kayıtla dinle ve yaz), mc(..., say="@ad"), bilgi satırında 4. öğe "@ad".
  - Tek harf ("A.") kayıtları gen.py letter() ile üretilir: harf "The letter. A." cümlesinin içinde seslendirilir, sondan kesilir
    (tek başına üretilen harf bozuk çıkabiliyor). Denetim iki kez yapılır: cümlenin tamamı ve ayrı üretilmiş "The letter" + kesilen harf.
  - Yalnız harflerden oluşan kayıt ("K, A, Y, A.") gen.py spelled() ile: önce doğal okuma, tanınmazsa tek tek harfler aralıklı dizilir.
  - gen.same(): tanınan metinle beklenen metni karşılaştırır; rakamları tek tek ("0532" = zero five three two), harfleri eş sesli
    yazımlarıyla ("why" = Y), e-postayı açarak ("ali@mail.com" = ali at mail dot com) eşler.
