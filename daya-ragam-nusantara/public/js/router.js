/* Router berbasis hash: #halaman atau #jenis-id. Berjalan juga saat index.html dibuka langsung. */
(() => {
  let bersihkan = null, kunciAktif = null, pengamat = null;
  const induk = { budaya: 'jelajah', artikel: 'cerita', media: 'konten' };

  /* animasi muncul saat digulir; elemen yang sudah terlihat tidak disembunyikan */
  DRN.gulir = root => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pengamat = pengamat || new IntersectionObserver(daftar => daftar.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add('gulir-masuk'); el.classList.remove('gulir-tunggu'); pengamat.unobserve(el);
      setTimeout(() => el.classList.remove('gulir-masuk'), 900);
    }), { rootMargin: '0px 0px -30px 0px' });
    root.querySelectorAll('[data-gulir]').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('gulir-tunggu'); pengamat.observe(el); } });
  };
  DRN.ke = id => { const el = document.getElementById(id); if (el) { el.querySelectorAll('.gulir-tunggu').forEach(x => x.classList.remove('gulir-tunggu')); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };

  function render(nama, id, kunci, fokus) {
    let hal = DRN.pages[nama] && DRN.pages[nama](id);
    if (!hal) hal = { judul: 'Halaman tidak ditemukan', html: `<section class="bagian"><div class="wadah"><div class="kosong">${DRN.maskot('daru', { pose: 'diam' })}<h1 tabindex="-1">Halaman tidak ditemukan</h1><p>Tautan ini mungkin sudah berubah.</p><a class="btn btn-utama" href="#beranda">Kembali ke Beranda</a></div></div></section>` };
    if (bersihkan) bersihkan();
    if (pengamat) { pengamat.disconnect(); pengamat = null; }
    const main = document.getElementById('utama');
    const isi = document.createElement('div'); isi.className = 'halaman'; isi.innerHTML = hal.html;
    main.replaceChildren(isi);
    document.title = nama === 'beranda' ? 'Daya Ragam Nusantara' : `${hal.judul} | Daya Ragam Nusantara`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    bersihkan = (hal.setelah && hal.setelah(isi)) || null;
    DRN.segarkanGabung(); DRN.gulir(isi);
    kunciAktif = kunci;
    if (fokus) { const h = isi.querySelector('h1'); h && h.focus({ preventScroll: true }); }
  }

  DRN.muatUlang = () => { kunciAktif = null; DRN.rute(); };

  DRN.rute = (awal = false) => {
    let hash = ''; try { hash = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    const pisah = hash.indexOf('-');
    let nama = pisah > 0 ? hash.slice(0, pisah) : hash || 'beranda';
    const id = pisah > 0 ? hash.slice(pisah + 1) : '';
    DRN.tutupDialog(); DRN.tutupMenu && DRN.tutupMenu();
    DRN.tandaiMenu(induk[nama] || nama);
    if (nama === 'media') {
      if (kunciAktif === null) render('konten', '', 'konten', false);
      const asal = kunciAktif;
      const terbuka = DRN.media.buka(id, () => {
        /* kembalikan alamat ke halaman di belakang viewer */
        if (location.hash === '#media-' + id) try { history.replaceState(null, '', '#' + asal); } catch (e) {}
        DRN.tandaiMenu(induk[asal.split('-')[0]] || asal.split('-')[0]);
      });
      if (!terbuka) render('media', id, hash, true);
      return;
    }
    const kunci = hash || 'beranda';
    if (kunci === kunciAktif) return;
    render(nama, id, kunci, !awal);
  };
})();
