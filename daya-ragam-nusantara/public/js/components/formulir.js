/* Formulir gabung komunitas (dipakai dari beberapa halaman). */
(() => {
  const { esc } = DRN;
  DRN.anggota = () => DRN.layanan.anggota();
  DRN.opsiProvinsi = (pilih = '') => `<option value="">Pilih provinsi</option>${DRN.data.provinsi.map(p => `<option ${p === pilih ? 'selected' : ''}>${p}</option>`).join('')}`;
  DRN.bidang = (id, nama, label, isian, petunjuk = '') => `<div class="bidang"><label for="${id}">${label}</label>${isian}${petunjuk ? `<span class="petunjuk">${petunjuk}</span>` : ''}<span class="galat" data-galat="${nama}" role="alert"></span></div>`;
  DRN.segarkanGabung = () => {
    const a = DRN.anggota();
    document.querySelectorAll('[data-aksi="gabung"]').forEach(b => { b.textContent = a ? 'Keanggotaan Saya' : 'Gabung Komunitas'; });
    if (a) document.querySelectorAll('#t-nama, #c-nama').forEach(i => { if (!i.value) i.value = a.nama; });
  };
  DRN.bukaGabung = () => {
    const a = DRN.anggota();
    if (a) {
      const d = DRN.dialog({ judul: 'Keanggotaan Saya', isi: `<p>Halo, <strong>${esc(a.nama)}</strong>. Kamu terdaftar dari ${esc(a.provinsi)} dengan minat ${esc(a.minat)}.</p><div class="baris"><a class="btn btn-utama" href="#komunitas">Buka Komunitas</a><button type="button" class="btn btn-garis" data-keluar>Keluar dari komunitas</button></div>` });
      d.querySelector('[data-keluar]').addEventListener('click', e => DRN.sibuk(e.currentTarget, async () => { await DRN.layanan.keluar(); DRN.tutupDialog(); DRN.segarkanGabung(); DRN.toast('Kamu sudah keluar dari komunitas'); }));
      return;
    }
    const d = DRN.dialog({ judul: 'Gabung Komunitas', isi: `<form novalidate class="form-cerita">
      <div class="penuh">${DRN.bidang('g-nama', 'nama', 'Nama panggilan', '<input id="g-nama" name="nama" autocomplete="nickname" maxlength="40">')}</div>
      <div class="penuh">${DRN.bidang('g-email', 'email', 'Email', '<input id="g-email" name="email" type="email" autocomplete="email" maxlength="80">')}</div>
      ${DRN.bidang('g-prov', 'provinsi', 'Provinsi', `<select id="g-prov" name="provinsi">${DRN.opsiProvinsi()}</select>`)}
      ${DRN.bidang('g-minat', 'minat', 'Minat utama', `<select id="g-minat" name="minat"><option value="">Pilih minat</option>${DRN.data.kategori.map(k => `<option>${k.nama}</option>`).join('')}</select>`)}
      <div class="penuh"><label class="cek"><input type="checkbox" name="setuju"><span>Saya akan berbagi dengan santun dan menghormati setiap budaya.</span></label><span class="galat" data-galat="setuju" role="alert"></span></div>
      <p class="penuh petunjuk" style="margin:0" data-catatan="gabung">${DRN.layanan.catatan('gabung')}</p>
      <button class="btn btn-utama penuh" type="submit">Daftar sebagai anggota</button></form>` });
    d.querySelector('form').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target;
      const sah = DRN.validasi(f, {
        nama: v => v.length < 2 ? 'Isi nama minimal 2 huruf.' : '',
        email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Tulis email lengkap, contoh nama@kampus.ac.id.',
        provinsi: v => v ? '' : 'Pilih provinsimu.',
        minat: v => v ? '' : 'Pilih satu minat.',
        setuju: v => v ? '' : 'Centang persetujuan untuk melanjutkan.'
      });
      if (!sah) return;
      const v = n => f.elements[n].value.trim();
      DRN.sibuk(f.querySelector('[type=submit]'), async () => {
        const a = await DRN.layanan.gabung({ nama: v('nama'), email: v('email'), provinsi: v('provinsi'), minat: v('minat') });
        DRN.tutupDialog(); DRN.segarkanGabung(); DRN.toast(`Selamat bergabung, ${a.nama}!`);
      });
    });
    DRN.layanan.siap().then(() => DRN.isiCatatan(d));
  };
})();
