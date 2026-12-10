/* Pencarian global: budaya, cerita, dan konten digital. */
(() => {
  const { esc } = DRN;
  DRN.normal = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ'’]/g, '').trim();
  DRN.cocok = (teks, q) => { const t = DRN.normal(teks); return DRN.normal(q).split(/\s+/).every(k => t.includes(k)); };
  const sumber = () => [
    ['Budaya', DRN.data.budaya.map(x => ({ href: `#budaya-${x.id}`, g: x.id, j: x.nama, k: `${DRN.kategori(x.kategori).nama} · ${x.provinsi}`, t: [x.nama, x.daerah, x.provinsi, DRN.kategori(x.kategori).nama, x.ringkas].join(' ') }))],
    ['Cerita Daerah', DRN.data.cerita.map(x => ({ href: `#artikel-${x.id}`, g: x.gambar, j: x.judul, k: x.provinsi, t: [x.judul, x.daerah, x.provinsi, x.ringkas, DRN.kategori(x.kategori).nama].join(' ') }))],
    ['Konten Digital', DRN.data.konten.map(x => ({ href: `#media-${x.id}`, g: x.gambar, j: x.judul, k: DRN.data.jenisKonten.find(j => j.id === x.tipe).nama, t: `${x.judul} ${x.deskripsi}` }))]
  ];
  DRN.bukaCari = () => {
    const d = DRN.dialog({ judul: 'Cari di Daya Ragam Nusantara', isi: `<form role="search"><div class="bidang cari">${DRN.ikon('cari')}<label class="sr" for="cari-global">Kata kunci</label><input id="cari-global" type="search" placeholder="Coba: ulos, Aceh, gamelan" autocomplete="off"></div></form><div class="hasil-cari" aria-live="polite"></div>` });
    const input = d.querySelector('input'), hasil = d.querySelector('.hasil-cari');
    const tampil = () => {
      const q = input.value.trim();
      if (!q) { hasil.innerHTML = `<p class="petunjuk">Pencarian populer</p><div class="chip-baris">${['Batik', 'Papua', 'Tari', 'Bambu', 'Sumatera Barat'].map(s => `<button type="button" class="chip" data-saran="${s}">${s}</button>`).join('')}</div>`; return; }
      const grup = sumber().map(([n, d]) => [n, d.filter(x => DRN.cocok(x.t, q)).slice(0, 5)]).filter(g => g[1].length);
      hasil.innerHTML = grup.length ? grup.map(([n, l]) => `<h3>${n}</h3>${l.map(x => `<a class="hasil-item" href="${x.href}"><span>${DRN.art(x.g)}</span><span><strong>${esc(x.j)}</strong><small>${esc(x.k)}</small></span></a>`).join('')}`).join('')
        : `<div class="kosong"><p>Belum ada hasil untuk “${esc(q)}”. Coba nama daerah atau jenis budaya.</p></div>`;
    };
    input.addEventListener('input', tampil);
    hasil.addEventListener('click', e => { const s = e.target.closest('[data-saran]'); if (s) { input.value = s.dataset.saran; tampil(); input.focus(); } });
    d.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const a = hasil.querySelector('a'); if (a) a.click(); });
    tampil(); input.focus();
  };
})();
