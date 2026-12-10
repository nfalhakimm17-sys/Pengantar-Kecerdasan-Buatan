/* Foto budaya asli. Berkas assets/foto/foto.json dibuat oleh tools/ambil-foto.mjs
   (foto dari Wikimedia Commons berlisensi terbuka). Jika berkas itu tidak ada, atau
   satu foto gagal dimuat, website memakai ilustrasi bawaan. */
(() => {
  const esc = s => DRN.esc(s);
  DRN.kreditDaftar = [];

  DRN.muatFoto = async () => {
    let m = {};
    if (location.protocol === 'file:') return; /* dibuka langsung dari berkas: tidak ada foto, pakai ilustrasi */
    try {
      const r = await fetch('assets/foto/foto.json', { cache: 'no-cache', signal: AbortSignal.timeout(3000) });
      if (r.ok) m = await r.json();
    } catch (e) { return; }
    const pakai = (item, id) => {
      const f = m[id];
      if (f && f.berkas) { item.foto = 'assets/foto/' + f.berkas; item.kredit = f; }
    };
    DRN.data.budaya.forEach(b => pakai(b, b.id));
    DRN.data.cerita.forEach(c => pakai(c, c.budaya || c.gambar));
    DRN.data.konten.forEach(k => { if (m[k.gambar]) pakai(k, k.gambar); });
    DRN.kreditDaftar = DRN.data.budaya.filter(b => b.kredit).map(b => ({ nama: b.nama, ...b.kredit }));
  };

  const tautan = (u, t) => /^https:\/\//.test(u || '') ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>` : t;
  DRN.kreditFoto = item => {
    const k = item && item.kredit;
    if (!k || !item.foto) return '';
    return `<p class="kredit">Foto: ${esc(k.pembuat)} · ${tautan(k.lisensiUrl, esc(k.lisensi))} · ${tautan(k.sumber, 'Wikimedia Commons')}</p>`;
  };

  DRN.bagianKredit = () => {
    if (!DRN.kreditDaftar.length) return '';
    return `<section class="bagian putih" id="kredit-foto"><div class="wadah"><h2>Kredit foto</h2>
      <p>Foto budaya di website ini berasal dari Wikimedia Commons dan dipakai sesuai lisensi terbukanya. Terima kasih kepada para fotografer.</p>
      <details class="kredit-daftar"><summary>Lihat ${DRN.kreditDaftar.length} foto dan lisensinya</summary><ul>${DRN.kreditDaftar.map(k =>
        `<li><strong>${esc(k.nama)}</strong>: ${esc(k.judul)}, ${esc(k.pembuat)}, ${tautan(k.lisensiUrl, esc(k.lisensi))}, ${tautan(k.sumber, 'sumber')}</li>`).join('')}</ul></details></div></section>`;
  };

  /* Jika sebuah foto gagal dimuat, ganti dengan ilustrasi. */
  document.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.dataset.sv) return;
    const wadah = img.parentElement, key = img.dataset.sv;
    img.insertAdjacentHTML('afterend', DRN.art(key, img.alt));
    img.remove();
    const kr = wadah && wadah.parentElement && wadah.parentElement.querySelector(':scope > .kredit'); if (kr) kr.remove();
  }, true);
})();
