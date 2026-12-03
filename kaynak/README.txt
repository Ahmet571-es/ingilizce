İngilizce B1 uygulaması — kaynak dosyalar (sonraki oturumlar için)

Bu klasör uygulamanın bir parçası değildir; yeni ders eklerken çalışma alanını yeniden kurmak içindir.

Kurulum (boş bir çalışma alanında):
  /home/claude/work/app/            build.py, audiomap.json, clips.json
  /home/claude/work/app/src/        app.js, style.css
  /home/claude/work/app/content/    dsl.py, meta.py, l08.py … l12.py, l01_07.json (ilk 7 ders, eski biçim)
  /home/claude/work/tools/          tts.py, asr.py, gen.py, audit.py, uitest.py
  (bu klasördeki *.py.txt dosyalarının sonundaki .txt atılır)

Akış:
  1. Yeni ders: content/lNN.py yaz (dsl.py yardımcılarıyla), build.py içindeki NEW listesine ve meta.py'deki ünitelere ekle.
  2. python3 build.py            -> doğrulama, clips.json, site/index.html
  3. python3 tools/gen.py        -> eksik sesleri Kokoro ile üretir, her birini Whisper ile denetler (site/audio/<ad>.mp3)
     Modeller: kokoro-onnx (kokoro-v1.0.onnx, voices-v1.0.bin; GitHub thewh1teagle/kokoro-onnx releases),
     sherpa-onnx whisper small.en (GitHub k2-fsa/sherpa-onnx releases, asr-models). /home/claude/work/tts altına iner.
  4. python3 build.py --single   -> /home/claude/s (yayın klasörü: index.html + a/<numara>.mp3) ve dist/Ingilizce-B1.html
  5. python3 tools/uitest.py /home/claude/s   -> telefon ekranında uçtan uca deneme (Playwright)
  6. Yayın (iki yer):
     a) GitHub: /home/claude/s içeriği bu deponun köküne kopyalanır, kaynaklar kaynak/ altına; commit, sonra
        git push origin main  ve  git push origin main:gh-pages   (site gh-pages dalından yayınlanır:
        https://ahmet571-es.github.io/ingilizce/). Bu depoda eski seslerin hepsi a/ altında durur; tek dosyalı
        HTML için de buradan alınır (audiomap.json ad -> numara eşlemesini verir).
     b) Claude bağlantısı (artifact "İngilizce B1"): publish_files ile yalnız index.html + yeni a/<numara>.mp3 (patch).

Önemli:
  - Ses dosyası numaraları audiomap.json'da kalıcıdır; var olan numara asla değişmez, yeni kayıt sondan numara alır.
  - Eski seslerin kendisi çalışma alanında gerekmez (artifact'te durur). build.py eksik ses sayar; yalnız yeni ad listesi önemlidir.
    Tek dosyalı HTML sürümü için bütün sesler gerekir: read_file ile a/<numara>.mp3 toplu alınır ya da gen.py ile yeniden üretilir.
  - Soru kimlikleri "ders-sıra" biçimindedir; yayımlanmış bir derste soruların sırası değiştirilmez, yalnız sona eklenir.
  - Okunuş düzeltmeleri gen.py render() içinde: "ɔɪ" -> "oɪ" (lawyer, toilet), Türkiye -> tˈɜːkijɛ.
