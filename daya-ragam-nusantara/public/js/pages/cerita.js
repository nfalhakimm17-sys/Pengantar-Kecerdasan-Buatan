(() => {
  let kategori = '';
  let ukuran = 1.1;
  const menit = c => Math.max(1, Math.ceil(c.isi.join(' ').split(/\s+/).length / 180));

  DRN.pages.cerita = () => {
    const D = DRN.data, K = DRN.komponen;
    const ada = D.kategori.filter(k => D.cerita.some(c => c.kategori === k.id));
    return {
      judul: 'Cerita Daerah',
      html: `${K.kepalaHalaman('Cerita Daerah', 'Artikel tentang makna di balik kain, gerak, rumah, dan tradisi dari berbagai penjuru Indonesia.', 'dara')}
        <section class="bagian"><div class="wadah">
          <div class="panel-filter"><div class="bidang cari">${DRN.ikon('cari')}<label class="sr" for="q-cerita">Cari cerita</label><input id="q-cerita" type="search" placeholder="Cari judul atau daerah" autocomplete="off"></div><div class="chip-baris" role="group" aria-label="Filter kategori cerita">${[{ id: '', nama: 'Semua cerita' }, ...ada].map(k => `<button type="button" class="chip" data-k="${k.id}" aria-pressed="${kategori === k.id}">${k.nama}</button>`).join('')}</div></div>
          <div class="grid grid-3" id="hasil-cerita" aria-live="polite"></div></div></section>`,
      setelah(root) {
        const input = root.querySelector('#q-cerita');
        const lukis = () => {
          const h = D.cerita.filter(c => (!kategori || c.kategori === kategori) && (!input.value.trim() || DRN.cocok(`${c.judul} ${c.daerah} ${c.provinsi} ${c.ringkas}`, input.value)));
          root.querySelector('#hasil-cerita').innerHTML = h.length ? h.map(c => K.cerita(c)).join('') : `<div class="kosong"><h3>Cerita belum ditemukan</h3><p>Punya ceritanya? Bagikan lewat Komunitas.</p><button class="btn btn-utama btn-kecil" type="button" data-aksi="tulis">Kirim cerita</button></div>`;
        };
        input.addEventListener('input', () => { lukis(); DRN.gulir(root); });
        root.querySelector('.chip-baris').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; kategori = b.dataset.k; root.querySelectorAll('[data-k]').forEach(c => c.setAttribute('aria-pressed', c === b)); lukis(); DRN.gulir(root); });
        lukis();
      }
    };
  };

  DRN.pages.artikel = id => {
    const D = DRN.data, K = DRN.komponen, i = D.cerita.findIndex(c => c.id === id);
    if (i < 0) return null;
    const c = D.cerita[i], n = D.cerita.length;
    const sebelum = D.cerita[(i - 1 + n) % n], sesudah = D.cerita[(i + 1) % n];
    const lain = [1, 2, 3].map(k => D.cerita[(i + k + 1) % n]).filter(x => x.id !== id);
    return {
      judul: c.judul,
      html: `<div class="progres" aria-hidden="true"></div><div class="wadah"><article class="artikel"><nav class="remah" aria-label="Jejak halaman"><a href="#cerita">Cerita Daerah</a><span>/</span><span>${c.daerah}</span></nav>
        <header><span class="label terakota">${DRN.kategori(c.kategori).nama}</span><h1 tabindex="-1" style="margin-top:14px">${DRN.esc(c.judul)}</h1>
          <div class="meta">${K.asal(c)}<span>${DRN.tanggal(c.tanggal)}</span><span>${menit(c)} menit baca</span><span>Tim Redaksi</span></div>
          <div class="alat-baca"><button class="btn btn-lembut btn-kecil" type="button" data-huruf="-0.1" aria-label="Perkecil huruf">A−</button><button class="btn btn-lembut btn-kecil" type="button" data-huruf="0.1" aria-label="Perbesar huruf">A+</button><button class="btn btn-lembut btn-kecil" type="button" data-bagi>${DRN.ikon('bagi')}Bagikan</button></div></header>
        <div class="bingkai">${DRN.gambar(c)}</div>${DRN.kreditFoto(c)}
        <div class="badan" style="--ukuran-baca:${ukuran}rem">${c.isi.map(p => p.startsWith('## ') ? `<h2>${DRN.esc(p.slice(3))}</h2>` : `<p>${DRN.esc(p)}</p>`).join('')}</div>
        <div class="inti"><h2>Yang bisa dibawa pulang</h2><ul>${c.inti.map(t => `<li>${DRN.esc(t)}</li>`).join('')}</ul></div>
        <div class="baris"><a class="btn btn-navy" href="#budaya-${c.budaya}">Lihat detail budaya</a><button class="btn btn-garis" type="button" data-aksi="tulis">Punya cerita serupa?</button></div>
        <nav class="nav-artikel" aria-label="Navigasi artikel"><a href="#artikel-${sebelum.id}"><small>← Sebelumnya</small>${DRN.esc(sebelum.judul)}</a><a href="#artikel-${sesudah.id}"><small>Berikutnya →</small>${DRN.esc(sesudah.judul)}</a></nav></article></div>
        <section class="bagian putih"><div class="wadah">${K.kepalaBagian('Cerita lainnya', 'Teruskan membaca.', '#cerita', 'Semua cerita')}<div class="grid grid-3">${lain.slice(0, 3).map(x => K.cerita(x)).join('')}</div></div></section>`,
      setelah(root) {
        const bar = root.querySelector('.progres'), art = root.querySelector('.artikel'), badan = root.querySelector('.badan');
        const gulir = () => { const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); bar.style.width = p * 100 + '%'; };
        addEventListener('scroll', gulir, { passive: true }); gulir();
        root.querySelectorAll('[data-huruf]').forEach(b => b.addEventListener('click', () => { ukuran = Math.min(1.4, Math.max(.95, +(ukuran + +b.dataset.huruf).toFixed(2))); badan.style.setProperty('--ukuran-baca', ukuran + 'rem'); }));
        root.querySelector('[data-bagi]').addEventListener('click', () => DRN.bagikan(c.judul, c.ringkas, 'artikel-' + id));
        return () => removeEventListener('scroll', gulir);
      }
    };
  };
})();
