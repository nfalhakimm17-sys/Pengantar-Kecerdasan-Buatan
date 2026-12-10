/* Titik masuk aplikasi: pasang komponen tetap, aksi global, lalu jalankan router. */
(() => {
  DRN.motif.pasangCSS();
  DRN.pasangNavbar(document.getElementById('nav'));
  DRN.pasangFooter(document.getElementById('kaki'));

  const atas = document.getElementById('ke-atas');
  atas.innerHTML = DRN.ikon('atas');
  atas.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); document.querySelector('.logo').focus({ preventScroll: true }); });
  addEventListener('scroll', () => atas.classList.toggle('tampil', scrollY > 500), { passive: true });

  document.querySelector('.lewati').addEventListener('click', () => { const h = document.querySelector('#utama h1'); h && h.focus(); });

  /* Tautan #halaman, termasuk yang diklik ulang saat sudah berada di halaman itu. */
  document.addEventListener('click', e => {
    const k = e.target.closest('[data-kategori]');
    if (k) Object.assign(DRN.filterBudaya, { q: '', provinsi: '', kategori: k.dataset.kategori });
    const a = e.target.closest('a[href^="#"]');
    if (a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      const tujuan = a.getAttribute('href');
      DRN.tutupDialog();
      if (location.hash === tujuan) { if (k) DRN.muatUlang(); else window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else location.hash = tujuan;
      return;
    }
    const s = e.target.closest('[data-sosial]');
    if (s) DRN.toast(`Akun ${s.dataset.sosial} resmi belum tersedia`);
    const aksi = e.target.closest('[data-aksi]');
    if (!aksi) return;
    if (aksi.dataset.aksi === 'cari') DRN.bukaCari();
    if (aksi.dataset.aksi === 'gabung') DRN.bukaGabung();
    if (aksi.dataset.aksi === 'tulis') {
      if (location.hash === '#komunitas') DRN.ke('s-kirim');
      else { location.hash = '#komunitas'; setTimeout(() => DRN.ke('s-kirim'), 120); }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); DRN.bukaCari(); }
  });

  addEventListener('hashchange', () => DRN.rute());
  DRN.muatFoto().catch(() => {}).then(() => DRN.rute(true));
  DRN.layanan.siap().then(() => { DRN.segarkanGabung(); DRN.isiCatatan(); });
})();
