/* Konten digital tambahan. Format sama dengan konten.js; dimuat setelahnya. */
DRN.data.konten.push(
  /* ---- Video edukasi ---- */
  { id: 'tari-tiga-daerah', tipe: 'video', judul: 'Tiga Tarian, Tiga Cara Bercerita', gambar: 'saman',
    deskripsi: 'Saman, Pendet, dan Piring: tiga tarian dengan cerita dan alat bantu yang berbeda.',
    adegan: [
      { g: 'saman', s: 'dara', t: 'Tari Saman dari Gayo, Aceh, membangun irama dari suara dan tepukan tubuh tanpa alat musik.' },
      { g: 'pendet', s: 'daru', t: 'Pendet dari Bali berawal dari persembahan di pura, lalu berkembang menjadi tarian penyambutan.' },
      { g: 'piring', s: 'dara', t: 'Tari Piring dari Minangkabau memainkan piring di telapak tangan dengan gerak cepat dan terukur.' },
      { g: 'reog', s: 'daru', t: 'Dan Reog Ponorogo menampilkan topeng singa bermahkota bulu merak yang sangat besar.' },
      { g: 'panggung', s: 'dara', t: 'Tarian mana yang paling ingin kamu pelajari?' }
    ] },
  { id: 'dapur-nusantara', tipe: 'video', judul: 'Dari Dapur Nusantara', gambar: 'rendang',
    deskripsi: 'Mengapa rendang tahan lama dan papeda dimakan dengan cara unik.',
    adegan: [
      { g: 'rendang', s: 'daru', t: 'Rendang dimasak lama hingga santannya kering. Itu sebabnya ia awet dan cocok untuk bekal merantau.' },
      { g: 'gudeg', s: 'dara', t: 'Gudeg dari nangka muda dimasak berjam-jam. Daun jati memberi warna cokelat kemerahan.' },
      { g: 'coto', s: 'daru', t: 'Coto Makassar berkuah rempah dan kacang tanah sangrai, disantap bersama ketupat atau burasa.' },
      { g: 'papeda', s: 'dara', t: 'Papeda terbuat dari pati sagu. Teksturnya lengket, dan biasanya disantap bersama ikan kuah kuning.' }
    ] },
  { id: 'upacara-dan-makna', tipe: 'video', judul: 'Upacara dan Makna di Baliknya', gambar: 'tabuik',
    deskripsi: 'Mengenal Sekaten, Tabuik, Pasola, dan cara menghormatinya sebagai penonton.',
    adegan: [
      { g: 'sekaten', s: 'dara', t: 'Sekaten menyambut Maulid Nabi di keraton, lengkap dengan gamelan pusaka dan gunungan hasil bumi.' },
      { g: 'tabuik', s: 'daru', t: 'Tabuik di Pariaman mengenang peristiwa 10 Muharam. Menaranya diarak lalu dilarung ke laut.' },
      { g: 'pasola', s: 'dara', t: 'Pasola di Sumba adalah bagian dari ritual adat, bukan sekadar pertunjukan.' },
      { g: 'panggung', s: 'daru', t: 'Sebagai penonton, ikuti arahan panitia dan tetua adat, dan minta izin sebelum memotret.' }
    ] },

  /* ---- Dokumentasi bergambar ---- */
  { id: 'galeri-musik', tipe: 'galeri', judul: 'Bunyi dari Berbagai Bahan', gambar: 'gamelan',
    deskripsi: 'Dokumentasi bergambar enam alat musik tradisional dan bahan pembuatnya.',
    slide: [['angklung', 'Angklung: bambu yang digetarkan, satu alat untuk satu nada.'], ['sasando', 'Sasando: dawai dalam resonator daun lontar dari Pulau Rote.'], ['gamelan', 'Gamelan: gong, bilah logam, dan kendang yang dimainkan bersama.'], ['tifa', 'Tifa: gendang kayu berselaput kulit dari Maluku dan Papua.'], ['kolintang', 'Kolintang: bilah kayu bernada dari Minahasa.']] },
  { id: 'galeri-busana', tipe: 'galeri', judul: 'Busana Adat dan Bahannya', gambar: 'kebaya',
    deskripsi: 'Kebaya, pakaian Ulee Balang, baju bodo, dan king baba dalam satu rangkaian.',
    slide: [['kebaya', 'Kebaya: atasan perempuan yang dipadukan dengan kain batik atau tenun.'], ['ulee-balang', 'Pakaian Ulee Balang, Aceh: hitam bersulam emas dan dilengkapi rencong.'], ['baju-bodo', 'Baju bodo, Sulawesi Selatan: potongan longgar dan berlengan pendek.'], ['king-baba', 'King baba, Kalimantan Barat: rompi dari kulit kayu.']] },
  { id: 'galeri-kuliner', tipe: 'galeri', judul: 'Sajian Khas dari Barat sampai Timur', gambar: 'gudeg',
    deskripsi: 'Empat makanan khas dan hal yang membuatnya istimewa.',
    slide: [['rendang', 'Rendang, Sumatera Barat: dimasak lama dengan santan dan rempah.'], ['gudeg', 'Gudeg, Yogyakarta: nangka muda berkuah manis gurih.'], ['coto', 'Coto Makassar: sup rempah dengan kacang sangrai.'], ['papeda', 'Papeda, Papua dan Maluku: bubur sagu yang kenyal.']] },

  /* ---- Konten media sosial ---- */
  { id: 'pos-angklung', tipe: 'sosial', judul: 'Tahukah Kamu: Satu Angklung, Satu Nada', gambar: 'angklung',
    deskripsi: 'Carousel tiga halaman tentang cara kerja angklung.',
    slide: [['angklung', 'Satu alat, satu nada', 'Satu angklung hanya membunyikan satu nada.'], ['angklung', 'Perlu banyak pemain', 'Lagu baru utuh jika semua pemain membunyikan nadanya tepat waktu.'], ['komunitas', 'Pelajaran bersama', 'Angklung mengajarkan mendengarkan dan bekerja sama.']],
    caption: 'Satu angklung satu nada. Hasilnya indah kalau kita main bersama.\n\n#DayaRagamNusantara #Angklung #BudayaIndonesia' },
  { id: 'pos-batik', tipe: 'sosial', judul: 'Kenali Motif Batik dan Maknanya', gambar: 'megamendung',
    deskripsi: 'Unggahan tiga motif: Megamendung, Kawung, dan Ulos.',
    slide: [['megamendung', 'Megamendung', 'Awan berlapis dari Cirebon, lambang kesejukan.'], ['kawung', 'Kawung', 'Empat bulatan yang mengelilingi satu pusat, lambang keseimbangan.'], ['ulos', 'Ulos', 'Tenun Batak yang diberikan sebagai tanda kasih dan restu.']],
    caption: 'Setiap motif punya cerita. Motif mana yang paling kamu suka?\n\n#DayaRagamNusantara #Batik #Wastra' },
  { id: 'pos-rumah', tipe: 'sosial', judul: 'Rumah yang Menjawab Alam', gambar: 'honai',
    deskripsi: 'Unggahan tentang bentuk rumah adat dan alasan di baliknya.',
    slide: [['honai', 'Bundar untuk menahan dingin', 'Honai di Papua Pegunungan beratap tebal dan berpintu kecil.'], ['rumah-gadang', 'Lentur menghadapi gempa', 'Tiang Rumah Gadang bertumpu pada batu, bukan ditanam.'], ['joglo', 'Empat tiang utama', 'Saka guru menopang atap bertingkat pada Joglo.']],
    caption: 'Bentuk rumah adat lahir dari cara orang menjawab alamnya.\n\n#DayaRagamNusantara #RumahAdat' },

  /* ---- Materi untuk dibagikan ---- */
  { id: 'poster-musik', tipe: 'materi', judul: 'Poster: Kenali Musik Daerahmu', gambar: 'gamelan', ilustrasi: 'gamelan',
    deskripsi: 'Poster ajakan mengenal alat musik tradisional untuk kelas atau ekstrakurikuler.', kepala: 'Mainkan Musik Daerahmu',
    poin: ['Angklung, sasando, kolintang, dan gamelan menunggumu', 'Belajar bermusik bersama lebih seru', 'Bagikan rekaman permainanmu'] },
  { id: 'infografik-sopan-adat', tipe: 'materi', judul: 'Infografik: Etika Menghadiri Upacara Adat', gambar: 'pasola', ilustrasi: 'pasola',
    deskripsi: 'Pegangan singkat bagi penonton dan wisatawan.', kepala: 'Hadir dengan Hormat',
    poin: ['Berpakaian sopan dan ikuti arahan panitia', 'Minta izin sebelum memotret atau merekam', 'Jaga jarak dari area ritual', 'Jangan membawa pulang benda upacara'] },
  { id: 'poster-kuliner', tipe: 'materi', judul: 'Poster: Jelajah Rasa Nusantara', gambar: 'rendang', ilustrasi: 'rendang',
    deskripsi: 'Poster ajakan mencoba makanan khas daerah.', kepala: 'Cicipi Rasa Nusantara',
    poin: ['Coba satu makanan khas daerah baru setiap bulan', 'Tanyakan cerita di balik resepnya', 'Dukung penjual makanan tradisional'] }
);
