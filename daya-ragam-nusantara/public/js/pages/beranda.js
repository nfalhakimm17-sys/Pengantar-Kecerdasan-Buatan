DRN.pages.beranda = () => {
  const K = DRN.komponen, D = DRN.data, ikon = DRN.ikon;
  const pilihan = ['rumah-gadang', 'megamendung', 'saman', 'angklung'].map(id => D.budaya.find(b => b.id === id));
  const [utama, ...lain] = D.cerita;
  const provinsi = new Set(D.budaya.map(b => b.provinsi)).size;
  return {
    judul: 'Beranda',
    html: `<section class="hero"><div class="wadah hero-grid">
        <div class="hero-teks"><span class="tagline">${DRN.logo()}${D.situs.tagline}</span>
          <h1 tabindex="-1">Kenali Budaya <em>Indonesia!</em></h1>
          <p>${D.situs.deskripsi}</p>
          <div class="hero-aksi"><a class="btn btn-utama" href="#jelajah">Jelajahi Budaya${ikon('panah')}</a><button class="btn btn-garis" type="button" data-aksi="gabung">Gabung Komunitas</button></div>
          <ul class="hero-fakta"><li><strong>${D.budaya.length}</strong><span>warisan budaya</span></li><li><strong>${D.kategori.length}</strong><span>kategori</span></li><li><strong>${provinsi}</strong><span>provinsi terwakili</span></li></ul></div>
        <div class="panggung">${DRN.panggung()}<div class="balon dara"><b>DARA</b>Yuk, kenalan dengan budaya kita!</div><div class="balon daru"><b>DARU</b>Ceritakan juga dari daerahmu.</div></div>
      </div></section><div class="songket"></div>
      <section class="bagian" aria-label="Kategori budaya"><div class="wadah"><div class="pita-kategori">${D.kategori.map(k => `<a class="ubin" href="#jelajah" data-kategori="${k.id}" data-gulir><i>${ikon(k.ikon)}</i>${k.nama}</a>`).join('')}</div></div></section>
      <section class="bagian putih"><div class="wadah">${K.kepalaBagian('Budaya Pilihan', 'Mulai dari empat warisan ini, lalu temukan yang lain.', '#jelajah', 'Lihat semua budaya')}<div class="grid">${pilihan.map(K.budaya).join('')}</div></div></section>
      <section class="bagian"><div class="wadah">${K.kepalaBagian('Cerita Budaya Terbaru', 'Makna, kisah, dan orang-orang di balik tradisi.', '#cerita', 'Semua cerita')}<div class="cerita-utama">${K.cerita(utama, 'sorot')}<div class="daftar-ringkas">${lain.slice(0, 3).map(c => K.cerita(c, '', false)).join('')}</div></div></div></section>
      <section class="bagian navy"><div class="wadah">${K.kepalaBagian('Konten Digital', 'Tonton, geser, dan bagikan materi belajar budaya.', '#konten', 'Buka semua konten')}<div class="grid grid-3">${['pengenalan', 'galeri-wastra', 'pos-saman'].map(id => K.konten(D.konten.find(k => k.id === id))).join('')}</div></div></section>
      <section class="bagian"><div class="wadah"><div class="ajakan" data-gulir>${DRN.maskot('dara', { pose: 'lambai' })}<div><h2>Budaya hidup kalau diceritakan</h2><p>Gabung bersama komunitas: ikuti kegiatan, berdiskusi, dan kirim cerita dari kampung halamanmu.</p><div class="baris"><button class="btn btn-emas" type="button" data-aksi="gabung">Gabung Komunitas</button><button class="btn btn-lembut" type="button" data-aksi="tulis">Kirim cerita</button></div></div>${DRN.maskot('daru', { pose: 'tunjuk' })}</div></div></section>`
  };
};
