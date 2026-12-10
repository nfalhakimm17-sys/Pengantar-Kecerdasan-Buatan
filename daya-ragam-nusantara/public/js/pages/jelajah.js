(() => {
  const filter = { q: '', kategori: '', provinsi: '' };
  DRN.filterBudaya = filter;
  DRN.pages.jelajah = () => {
    const K = DRN.komponen, D = DRN.data;
    const provinsi = [...new Set(D.budaya.map(b => b.provinsi))].sort((a, b) => a.localeCompare(b, 'id'));
    return {
      judul: 'Jelajah Budaya',
      html: `${K.kepalaHalaman('Jelajah Budaya', 'Cari warisan budaya menurut nama, kategori, atau provinsi. Klik kartu untuk membaca sejarah dan filosofinya.', 'daru', 'tunjuk')}
        <section class="bagian"><div class="wadah">
          <form class="panel-filter" role="search">
            <div class="filter-atas"><div class="bidang"><label for="q-budaya">Cari budaya</label><div class="cari">${DRN.ikon('cari')}<input class="masukan" id="q-budaya" type="search" placeholder="Nama budaya atau daerah" value="${DRN.esc(filter.q)}" autocomplete="off"></div></div>
            <div class="bidang"><label for="f-provinsi">Daerah atau provinsi</label><select id="f-provinsi"><option value="">Semua provinsi</option>${provinsi.map(p => `<option ${p === filter.provinsi ? 'selected' : ''}>${p}</option>`).join('')}</select></div></div>
            <div class="chip-baris" role="group" aria-label="Filter kategori"></div>
          </form>
          <div class="info-hasil"><span role="status"></span><button class="btn btn-lembut btn-kecil" type="button" data-reset>Hapus filter</button></div>
          <div class="grid" id="hasil-budaya"></div></div></section>`,
      setelah(root) {
        const $ = s => root.querySelector(s);
        const lukis = () => {
          const dasar = D.budaya.filter(b => (!filter.provinsi || b.provinsi === filter.provinsi) && (!filter.q || DRN.cocok([b.nama, b.daerah, b.provinsi, DRN.kategori(b.kategori).nama, b.ringkas].join(' '), filter.q)));
          const hasil = dasar.filter(b => !filter.kategori || b.kategori === filter.kategori);
          $('.chip-baris').innerHTML = [{ id: '', nama: 'Semua' }, ...D.kategori].map(k => `<button type="button" class="chip" data-k="${k.id}" aria-pressed="${filter.kategori === k.id}">${k.nama}<b>${k.id ? dasar.filter(b => b.kategori === k.id).length : dasar.length}</b></button>`).join('');
          $('#hasil-budaya').innerHTML = hasil.length ? hasil.map(K.budaya).join('') : `<div class="kosong">${DRN.maskot('dara', { pose: 'diam' })}<h3>Belum ada yang cocok</h3><p>Ubah kata kunci atau pilih provinsi lain.</p><button class="btn btn-utama btn-kecil" type="button" data-reset>Hapus filter</button></div>`;
          $('.info-hasil span').textContent = `Menampilkan ${hasil.length} dari ${D.budaya.length} budaya`;
          $('.info-hasil button').hidden = !(filter.q || filter.kategori || filter.provinsi);
        };
        $('form').addEventListener('submit', e => e.preventDefault());
        $('#q-budaya').addEventListener('input', e => { filter.q = e.target.value; lukis(); DRN.gulir(root); });
        $('#f-provinsi').addEventListener('change', e => { filter.provinsi = e.target.value; lukis(); DRN.gulir(root); });
        root.addEventListener('click', e => {
          const k = e.target.closest('[data-k]');
          if (k) { const id = k.dataset.k; filter.kategori = id; lukis(); DRN.gulir(root); $(`[data-k="${id}"]`).focus({ preventScroll: true }); }
          if (e.target.closest('[data-reset]')) { Object.assign(filter, { q: '', kategori: '', provinsi: '' }); $('#q-budaya').value = ''; $('#f-provinsi').value = ''; lukis(); DRN.gulir(root); }
        });
        lukis();
      }
    };
  };

  DRN.pages.budaya = id => {
    const D = DRN.data, K = DRN.komponen, x = D.budaya.find(b => b.id === id);
    if (!x) return null;
    const kat = DRN.kategori(x.kategori);
    const serumpun = D.budaya.filter(b => b.kategori === x.kategori);
    const lain = serumpun.filter(b => b.id !== id).slice(0, 4);
    const berikut = serumpun[(serumpun.indexOf(x) + 1) % serumpun.length];
    const cerita = D.cerita.find(c => c.budaya === id);
    const par = a => a.map(p => `<p>${DRN.esc(p)}</p>`).join('');
    const daftar = a => `<ul>${a.map(p => `<li>${DRN.esc(p)}</li>`).join('')}</ul>`;
    const info = { 'Kategori': kat.nama, 'Asal daerah': x.daerah, 'Provinsi': x.provinsi, ...x.info };
    const tabs = [['Sejarah', par(x.sejarah)], ['Filosofi', par(x.filosofi)], ['Keunikan', daftar(x.keunikan)]];
    return {
      judul: x.nama,
      html: `<div class="wadah"><nav class="remah" aria-label="Jejak halaman"><a href="#jelajah">Jelajah Budaya</a><span>/</span><a href="#jelajah" data-kategori="${kat.id}">${kat.nama}</a><span>/</span><span>${DRN.esc(x.nama)}</span></nav>
        <div class="detail-hero"><div><div class="bingkai">${DRN.gambar(x)}</div>${DRN.kreditFoto(x)}</div><div><span class="label terakota">${kat.nama}</span><h1 tabindex="-1" style="margin-top:14px">${DRN.esc(x.nama)}</h1>${K.asal(x)}<p class="ringkas" style="margin-top:14px">${DRN.esc(x.ringkas)}</p>
          <div class="baris"><button class="btn btn-utama" type="button" data-simpan></button><button class="btn btn-garis" type="button" data-bagi>${DRN.ikon('bagi')}Bagikan</button></div></div></div></div>
        <div class="songket"></div>
        <section class="bagian"><div class="wadah detail-isi"><div>
          <div class="tab-baris" role="tablist" aria-label="Informasi ${DRN.esc(x.nama)}">${tabs.map(([n], i) => `<button class="tab" type="button" role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${n}</button>`).join('')}</div>
          ${tabs.map(([, isi], i) => `<div class="panel-tab" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" ${i ? 'hidden' : ''}>${isi}</div>`).join('')}
          <div class="baris" style="margin-top:28px">${cerita ? `<a class="btn btn-navy" href="#artikel-${cerita.id}">${DRN.ikon('buku')}Baca ceritanya</a>` : ''}<a class="btn btn-lembut" href="#budaya-${berikut.id}">Berikutnya: ${DRN.esc(berikut.nama)}${DRN.ikon('panah')}</a></div></div>
          <aside class="samping"><h3>Informasi budaya</h3><dl>${Object.entries(info).map(([k, v]) => `<dt>${k}</dt><dd>${DRN.esc(v)}</dd>`).join('')}</dl><button class="btn btn-garis btn-kecil" type="button" data-aksi="tulis">Tambahkan ceritamu</button></aside></div></section>
        <section class="bagian putih"><div class="wadah">${K.kepalaBagian(`${kat.nama} lainnya`, 'Lanjutkan penjelajahanmu.', '#jelajah', 'Kembali ke Jelajah')}<div class="grid">${lain.map(K.budaya).join('')}</div></div></section>`,
      setelah(root) {
        const tombolTab = [...root.querySelectorAll('.tab')];
        const pilih = i => tombolTab.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; root.querySelector(`#panel-${n}`).hidden = n !== i; });
        tombolTab.forEach((t, i) => {
          t.addEventListener('click', () => pilih(i));
          t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + tombolTab.length) % tombolTab.length; pilih(n); tombolTab[n].focus(); } });
        });
        const s = root.querySelector('[data-simpan]');
        const lukis = () => { const ada = DRN.simpan.ambil('favorit', []).includes(id); s.setAttribute('aria-pressed', ada); s.innerHTML = DRN.ikon('hati') + (ada ? 'Tersimpan' : 'Simpan favorit'); };
        s.addEventListener('click', () => { const f = DRN.simpan.ambil('favorit', []); const ada = f.includes(id); DRN.simpan.taruh('favorit', ada ? f.filter(v => v !== id) : [...f, id]); lukis(); DRN.toast(ada ? 'Dihapus dari favorit' : 'Disimpan ke favorit'); });
        root.querySelector('[data-bagi]').addEventListener('click', () => DRN.bagikan(x.nama, x.ringkas, 'budaya-' + id));
        lukis();
      }
    };
  };
})();
