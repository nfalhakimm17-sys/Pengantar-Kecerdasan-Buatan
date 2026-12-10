/* Komponen kartu yang dipakai ulang di banyak halaman. */
(() => {
  const { esc, ikon } = DRN;
  DRN.kategori = id => DRN.data.kategori.find(k => k.id === id);
  const asal = x => `<span class="asal">${ikon('pin')}${esc(x.daerah === x.provinsi ? x.provinsi : `${x.daerah}, ${x.provinsi}`)}</span>`;
  const lanjut = t => `<span class="tautan-panah">${t}${ikon('panah')}</span>`;

  DRN.komponen = {
    asal,
    budaya: x => `<a class="kartu" href="#budaya-${x.id}" data-gulir>
      <div class="kartu-gambar">${DRN.gambar(x)}</div>
      <div class="kartu-isi"><span class="label">${DRN.kategori(x.kategori).nama}</span><h3>${esc(x.nama)}</h3>${asal(x)}<p>${esc(x.ringkas)}</p>${lanjut('Lihat Selengkapnya')}</div></a>`,
    cerita: (x, kelas = '', ringkas = true) => `<a class="kartu ${kelas}" href="#artikel-${x.id}" data-gulir>
      <div class="kartu-gambar">${DRN.gambar(x)}</div>
      <div class="kartu-isi"><div class="baris"><span class="label">${DRN.kategori(x.kategori).nama}</span></div><h3>${esc(x.judul)}</h3>${asal(x)}${ringkas ? `<p>${esc(x.ringkas)}</p>${lanjut('Baca selengkapnya')}` : ''}</div></a>`,
    konten: x => {
      const jenis = DRN.data.jenisKonten.find(j => j.id === x.tipe).nama;
      const tanda = x.tipe === 'video' ? `<span class="putar"><span>${ikon('main')}</span></span><span class="durasi">${DRN.media.durasiTeks(x)}</span>`
        : x.slide ? `<span class="durasi">${x.slide.length} halaman</span>` : '';
      return `<a class="kartu" href="#media-${x.id}" data-gulir><div class="kartu-gambar">${DRN.art(x.gambar)}${tanda}</div>
        <div class="kartu-isi"><span class="label">${jenis}</span><h3>${esc(x.judul)}</h3><p>${esc(x.deskripsi)}</p>${lanjut(x.tipe === 'video' ? 'Tonton' : 'Buka konten')}</div></a>`;
    },
    kepalaHalaman: (judul, teks, maskot, pose = 'lambai', tambahan = '') => `<header class="kepala-halaman"><div class="wadah"><div><h1 tabindex="-1">${judul}</h1><p>${teks}</p>${tambahan}</div>${DRN.maskot(maskot, { pose })}</div></header><div class="songket"></div>`,
    kepalaBagian: (judul, teks, href, tautan) => `<div class="kepala-bagian"><div><h2>${judul}</h2><p>${teks}</p></div>${href ? `<a class="tautan-panah" href="${href}">${tautan}${ikon('panah')}</a>` : ''}</div>`
  };
})();
