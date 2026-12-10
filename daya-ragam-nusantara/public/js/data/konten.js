/* Konten digital. tipe: "video" (animasi berbasis adegan), "galeri", "sosial", "materi". */
DRN.data.jenisKonten = [
  { id: 'video', nama: 'Video Edukasi' },
  { id: 'galeri', nama: 'Dokumentasi Budaya' },
  { id: 'sosial', nama: 'Konten Media Sosial' },
  { id: 'materi', nama: 'Materi untuk Dibagikan' }
];
DRN.data.konten = [
  { id: 'pengenalan', tipe: 'video', judul: 'Kenalan dengan Daya Ragam Nusantara', gambar: 'duo', pengenalan: true,
    deskripsi: 'DARA dan DARU mengajak kamu berkeliling platform: menjelajah, bercerita, dan bergabung.',
    adegan: [
      { g: 'panggung', s: 'dara', t: 'Halo! Aku Dara. Selamat datang di Daya Ragam Nusantara!' },
      { g: 'rumah-gadang', s: 'daru', t: 'Aku Daru. Indonesia punya budaya yang sangat beragam. Sudah berapa yang kamu kenal?' },
      { g: 'angklung', s: 'dara', t: 'Di Jelajah Budaya, kamu bisa mencari busana, tarian, rumah adat, musik, makanan, kain, dan tradisi.' },
      { g: 'ulos', s: 'daru', t: 'Di Cerita Daerah, kita membaca makna di balik setiap warisan.' },
      { g: 'digital', s: 'dara', t: 'Konten Digital membantu kamu belajar lalu membagikannya kepada teman.' },
      { g: 'panggung', s: 'daru', t: 'Gabung Komunitas dan kirim cerita dari daerahmu. Kenali budaya, bangun cerita, satukan generasi!' }
    ] },
  { id: 'awan-cirebon', tipe: 'video', judul: 'Membaca Awan Megamendung', gambar: 'megamendung',
    deskripsi: 'Penjelasan singkat tentang bentuk, warna, dan pesan batik khas Cirebon.',
    adegan: [
      { g: 'megamendung', s: 'dara', t: 'Ini Megamendung dari Cirebon. Bentuk utamanya awan yang berlapis.' },
      { g: 'kawung', s: 'daru', t: 'Batik punya banyak pola. Kawung misalnya, tersusun dari bentuk geometris berulang.' },
      { g: 'megamendung', s: 'dara', t: 'Pada Megamendung, warna bergerak dari tua ke muda. Banyak orang membacanya sebagai kesejukan dan kesabaran.' },
      { g: 'panggung', s: 'daru', t: 'Saat memakai batik, ceritakan juga maknanya!' }
    ] },
  { id: 'bunyi-nusantara', tipe: 'video', judul: 'Bunyi dari Bambu, Kayu, dan Logam', gambar: 'gamelan',
    deskripsi: 'Mengenal angklung, kolintang, gamelan, dan tifa dari bahan serta cara memainkannya.',
    adegan: [
      { g: 'angklung', s: 'daru', t: 'Angklung dari bambu dibunyikan dengan cara digoyangkan.' },
      { g: 'kolintang', s: 'dara', t: 'Kolintang dari Minahasa tersusun atas bilah kayu yang dipukul.' },
      { g: 'gamelan', s: 'daru', t: 'Gamelan memadukan gong, bilah logam, dan kendang dalam satu ansambel.' },
      { g: 'tifa', s: 'dara', t: 'Tifa dari Papua dan Maluku ditabuh untuk mengiringi tari dan upacara.' }
    ] },
  { id: 'galeri-rumah', tipe: 'galeri', judul: 'Rupa Atap Rumah Nusantara', gambar: 'tongkonan',
    deskripsi: 'Dokumentasi bergambar empat rumah adat dan cara bentuknya menjawab lingkungan.',
    slide: [['rumah-gadang', 'Rumah Gadang, Sumatera Barat. Atap gonjong mudah dikenali dari kejauhan.'], ['tongkonan', 'Tongkonan, Toraja. Atap melengkung dan dinding penuh ukiran.'], ['joglo', 'Joglo, Jawa. Empat saka guru menopang atap bertingkat.'], ['honai', 'Honai, Papua Pegunungan. Bundar dan tebal untuk menahan dingin.']] },
  { id: 'galeri-wastra', tipe: 'galeri', judul: 'Lembar demi Lembar Wastra', gambar: 'tenun-sumba',
    deskripsi: 'Perbandingan motif batik, ulos, songket, dan tenun ikat.',
    slide: [['megamendung', 'Megamendung: awan berlapis dari Cirebon.'], ['ulos', 'Ulos: tenun Batak untuk menyampaikan restu.'], ['songket', 'Songket: benang emas membentuk motif timbul.'], ['tenun-sumba', 'Tenun ikat Sumba: pola diikat sebelum benang dicelup.'], ['kawung', 'Kawung: keseimbangan empat arah.']] },
  { id: 'galeri-tradisi', tipe: 'galeri', judul: 'Tradisi yang Menghidupkan Kampung', gambar: 'sekaten',
    deskripsi: 'Potret bergambar Sekaten, Tabuik, Pasola, dan Ngaben.',
    slide: [['sekaten', 'Sekaten: gunungan hasil bumi dalam perayaan Maulid.'], ['tabuik', 'Tabuik: menara diarak menuju laut di Pariaman.'], ['pasola', 'Pasola: ketangkasan berkuda di Sumba.'], ['ngaben', 'Ngaben: penghormatan terakhir dalam adat Bali.']] },
  { id: 'pos-saman', tipe: 'sosial', judul: 'Tahukah Kamu: Irama Tari Saman', gambar: 'saman',
    deskripsi: 'Carousel tiga halaman siap unggah tentang Tari Saman.',
    slide: [['saman', 'Tari tanpa alat musik?', 'Tari Saman membangun irama dari suara dan tepukan.'], ['saman', 'Kuncinya kompak', 'Penari duduk berbanjar dan bergerak serempak.'], ['komunitas', 'Sudah diakui dunia', 'Masuk daftar UNESCO untuk pelindungan mendesak sejak 2011.']],
    caption: 'Irama tanpa alat musik? Kenalan dengan Tari Saman dari Gayo, Aceh.\n\n#DayaRagamNusantara #TariSaman #BudayaIndonesia' },
  { id: 'pos-rasa', tipe: 'sosial', judul: 'Jelajah Rasa Empat Daerah', gambar: 'rendang',
    deskripsi: 'Rangkaian unggahan kuliner dari Minang sampai Papua.',
    slide: [['rendang', 'Rendang', 'Dimasak lama dengan santan dan rempah.'], ['gudeg', 'Gudeg', 'Nangka muda yang manis gurih dari Yogyakarta.'], ['coto', 'Coto Makassar', 'Kuah rempah dengan kacang sangrai.'], ['papeda', 'Papeda', 'Sagu hangat bersama ikan kuah kuning.']],
    caption: 'Empat daerah, empat cerita di atas meja. Mana yang ingin kamu coba lebih dulu?\n\n#DayaRagamNusantara #KulinerNusantara' },
  { id: 'pos-ajakan', tipe: 'sosial', judul: 'Ceritakan Budaya Daerahmu', gambar: 'digital',
    deskripsi: 'Unggahan ajakan untuk mengirim cerita ke komunitas.',
    slide: [['digital', 'Giliranmu bercerita', 'Tulis tradisi yang kamu kenal sejak kecil.'], ['komunitas', 'Satukan generasi', 'Tanya orang tua atau kakek nenek, lalu bagikan.']],
    caption: 'Punya cerita budaya dari rumah? Kirim lewat halaman Komunitas Daya Ragam Nusantara.\n\n#DayaRagamNusantara #CeritaDaerah' },
  { id: 'poster-kenali', tipe: 'materi', judul: 'Poster Ajakan: Kenali Budaya', gambar: 'duo', ilustrasi: 'duo',
    deskripsi: 'Poster vertikal untuk mading kampus, kelas, atau story.', kepala: 'Kenali Budaya Indonesia!',
    poin: ['Jelajahi warisan dari berbagai daerah', 'Baca makna di balik setiap karya', 'Bagikan ceritamu kepada teman'] },
  { id: 'infografik-batik', tipe: 'materi', judul: 'Infografik: Merawat Kain Batik', gambar: 'kawung', ilustrasi: 'kawung',
    deskripsi: 'Panduan ringkas agar warna batik lebih awet.', kepala: 'Rawat Batikmu',
    poin: ['Cuci lembut dengan lerak atau sabun ringan', 'Hindari memeras dengan keras', 'Jemur di tempat teduh', 'Setrika dengan panas sedang, beri alas kain'] },
  { id: 'panduan-dokumentasi', tipe: 'materi', judul: 'Panduan Mendokumentasikan Budaya', gambar: 'digital', ilustrasi: 'digital',
    deskripsi: 'Daftar periksa etis sebelum merekam dan membagikan tradisi.', kepala: 'Dokumentasi yang Santun',
    poin: ['Minta izin kepada narasumber atau tetua', 'Catat nama, tempat, dan tanggal', 'Hormati bagian ritual yang tidak boleh direkam', 'Cantumkan sumber saat membagikan'] }
];
