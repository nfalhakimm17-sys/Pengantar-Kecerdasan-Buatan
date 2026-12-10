/* Video dari platform lain (YouTube, TikTok, dan lainnya) untuk Konten Digital.
   Cara pakai: isi alamat video pada id konten yang ingin diganti dengan video tersebut.
   - YouTube : https://www.youtube.com/watch?v=KODE   atau   https://youtu.be/KODE
   - TikTok  : alamat LENGKAP, bentuknya https://www.tiktok.com/@akun/video/1234567890
               (alamat pendek vm.tiktok.com tidak bisa; buka dulu di browser lalu salin alamat lengkapnya)
   - Lainnya : akan tampil sebagai tombol tautan.
   Hanya video yang pemiliknya mengizinkan penyematan yang bisa diputar di halaman. "kanal" opsional, untuk kredit.
   Hapus tanda // di depan baris untuk mengaktifkan. Video tidak diunduh; diputar langsung dari platformnya. */
DRN.data.videoLuar = {
  // 'tari-tiga-daerah':  { embed: 'https://www.tiktok.com/@akun/video/1234567890', kanal: '@akun' },
  // 'dapur-nusantara':   { embed: 'https://www.youtube.com/watch?v=KODE', kanal: 'Nama Kanal' },
  // 'bunyi-nusantara':   { embed: '', kanal: '' },
};
DRN.data.konten.forEach(k => { const v = DRN.data.videoLuar[k.id]; if (v && v.embed) Object.assign(k, v); });

/* ---- Video YouTube pilihan (disematkan, bukan diunduh) ----
   Dicari lewat pencarian YouTube. Judul asli tiap video dicantumkan pada deskripsi agar mudah dicek.
   Jika sebuah video tidak mau diputar di halaman (pemiliknya melarang penyematan, atau videonya sudah dihapus),
   tautan "Tonton di YouTube" di bawahnya tetap berfungsi. Ganti kodenya atau hapus barisnya. */
(() => {
  const yt = (id, kode, gambar, judul, judulAsli) => ({ id, tipe: 'video', judul, gambar, embed: `https://www.youtube.com/watch?v=${kode}`, deskripsi: `Video dari YouTube: "${judulAsli}".` });
  DRN.data.konten.push(
    yt('yt-saman', '-EOCKMi3R1E', 'saman', 'Tari Saman di Gayo Lues', 'Penampilan Tari Saman di Ulang Tahun Kabupaten Gayo Lues'),
    yt('yt-pendet', 'gWmTdFxIgmA', 'pendet', 'Fakta Tari Pendet', 'Fakta Tari Pendet, Tarian Tradisional Bali yang Digunakan untuk Sambut Delegasi KTT G20 di Bandara'),
    yt('yt-piring', 'vOmNWvd_ixU', 'piring', 'Tari Piring dari Minangkabau', 'Tari Piring, Tarian Tradisional Minangkabau, Pernah Mewakili Sumatera di Pembukaan Asian Games 2018'),
    yt('yt-reog', 'yJwZLs-6mFI', 'reog', 'Pesta Reog Ponorogo', 'Kemegahan Pesta Reog Ponorogo - Festival Budaya Terbesar di Dunia! (Grebek Suro)'),
    yt('yt-angklung', 'tLVnh7usmJw', 'angklung', 'Pertunjukan Saung Angklung Udjo', 'SAUNG ANGKLUNG UDJO Performance'),
    yt('yt-gamelan', 'DsnbW8dkWGs', 'gamelan', 'Gamelan Jawa oleh Mahasiswa Karawitan', 'Pertunjukan Gamelan Jawa Oleh Mahasiswa Jurusan Karawitan ISBI Bandung'),
    yt('yt-megamendung', '16xZHoq_4XE', 'megamendung', 'Menggambar Motif Megamendung', 'Menggambar Batik Motif Mega Mendung (Batik Megamendung Khas Cirebon)'),
    yt('yt-pasola', 'U0O4NQlw93s', 'pasola', 'Tradisi Pasola, Sumba Barat', 'Indonesia Bagus - Tradisi Pasola - Sumba Barat'),
    yt('yt-tabuik', 'dd_cp6J7GlI', 'tabuik', 'Mengenal Festival Tabuik', 'Mengenal Festival Tabuik, Tradisi Masyarakat Pariaman'),
    yt('yt-sekaten', 'feWYlXUKZ1M', 'sekaten', 'Sekaten dan Garebeg Mulud', 'Mengenal Kebudayaan Yogyakarta Sekaten & Gerebeg Mulud Yogyakarta'),
    yt('yt-rendang', 'lMZ3s26cw38', 'rendang', 'Resep Rendang Padang', 'Authentic Rendang Padang Recipe'),
    yt('yt-tenun-sumba', 'TU5DeHCKUbk', 'tenun-sumba', 'Cerita Tenun Ikat Sumba', 'Menganyam Cerita Tenun Ikat Sumba')
  );
})();
