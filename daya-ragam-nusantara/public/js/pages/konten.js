(() => {
  let jenis = '';
  DRN.pages.konten = () => {
    const D = DRN.data, K = DRN.komponen;
    return {
      judul: 'Konten Digital',
      html: `${K.kepalaHalaman('Konten Digital', 'Video animasi, dokumentasi bergambar, unggahan media sosial, dan materi yang bisa kamu bagikan.', 'daru', 'lambai', `<div class="baris"><a class="btn btn-emas" href="#media-pengenalan">${DRN.ikon('main')}Tonton video pengenalan</a></div>`)}
        <section class="bagian"><div class="wadah"><div class="chip-baris" role="group" aria-label="Filter jenis konten" style="margin-bottom:28px">${[{ id: '', nama: 'Semua' }, ...D.jenisKonten].map(j => `<button type="button" class="chip" data-j="${j.id}" aria-pressed="${jenis === j.id}">${j.nama}<b>${j.id ? D.konten.filter(k => k.tipe === j.id).length : D.konten.length}</b></button>`).join('')}</div>
          <div class="grid grid-3" id="hasil-konten" aria-live="polite"></div></div></section>`,
      setelah(root) {
        const lukis = () => root.querySelector('#hasil-konten').innerHTML = D.konten.filter(k => !jenis || k.tipe === jenis).map(K.konten).join('');
        root.querySelector('.chip-baris').addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (!b) return; jenis = b.dataset.j; root.querySelectorAll('[data-j]').forEach(c => c.setAttribute('aria-pressed', c === b)); lukis(); DRN.gulir(root); });
        lukis();
      }
    };
  };
})();
