DRN.pasangFooter = el => {
  const s = DRN.data.situs;
  const sosial = [['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok']].map(([k, n]) => s.sosial[k]
    ? `<a class="ikon-btn" href="${s.sosial[k]}" target="_blank" rel="noopener" aria-label="${n}">${DRN.ikon(k)}</a>`
    : `<button class="ikon-btn" type="button" data-sosial="${n}" aria-label="${n}">${DRN.ikon(k)}</button>`).join('');
  el.innerHTML = `<div class="songket"></div><div class="wadah kaki-grid">
    <div>${DRN.logoLengkap()}<p><strong>${s.tagline}</strong></p><p>${s.deskripsi}</p></div>
    <div><h4>Menu</h4><ul>${DRN.menu.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></div>
    <div><h4>Kategori Budaya</h4><ul>${DRN.data.kategori.slice(0, 6).map(k => `<li><a href="#jelajah" data-kategori="${k.id}">${k.nama}</a></li>`).join('')}</ul></div>
    <div><h4>Ikuti Kami</h4><div class="sosial">${sosial}</div><p style="margin-top:18px">Punya cerita dari daerahmu?</p><button class="btn btn-emas btn-kecil" type="button" data-aksi="tulis">Kirim cerita</button></div>
  </div><div class="wadah kaki-bawah">Prototipe proyek mahasiswa. Isi berlabel contoh dan daftar agenda adalah data contoh. Ilustrasi digambar khusus untuk prototipe ini.</div>`;
};
