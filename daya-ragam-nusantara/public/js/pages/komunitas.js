(() => {
  const { esc, ikon, simpan, layanan } = DRN;
  const warna = ['#b4502c', '#1d2d50', '#3f6a55', '#7e2433', '#8a5a1c'];
  const avatar = n => `<span class="avatar" style="background:${warna[[...n].reduce((s, c) => s + c.charCodeAt(0), 0) % warna.length]}" aria-hidden="true">${esc(n.charAt(0).toUpperCase())}</span>`;
  let saring = '';
  const terbuka = new Set();

  function acara(a) {
    const ikut = layanan.diikuti(a.id);
    return `<article class="acara" data-gulir><div class="tanggal"><strong>${new Date(a.tanggal).getDate()}</strong><span>${DRN.tanggal(a.tanggal, { month: 'short', year: 'numeric' })}</span></div>
      <div><div class="baris"><span class="label navy">${a.jenis}</span><span class="label contoh">Contoh agenda</span></div><h3>${a.judul}</h3><p>${a.deskripsi}</p><p><strong>${a.tempat} · ${a.waktu} · <span data-jumlah>${layanan.jumlahPeserta(a)}</span> peserta</strong></p></div>
      <button class="btn btn-utama btn-kecil" type="button" data-ikut="${a.id}" aria-pressed="${ikut}">${ikut ? 'Terdaftar ✓' : 'Ikut kegiatan'}</button></article>`;
  }
  const tombolSuka = x => `<button type="button" data-suka="${x.id}" aria-pressed="${layanan.disukai(x.id)}" aria-label="Suka">${ikon('hati')}${layanan.jumlahSuka(x)}</button>`;
  function topik(t) {
    const balasan = layanan.balasan(t);
    const buka = terbuka.has(t.id);
    const milik = layanan.milikTopik(t.id);
    const contoh = DRN.data.forum.some(x => x.id === t.id);
    return `<article class="topik" id="utas-${t.id}"><div class="baris"><span class="label">${esc(t.topik)}</span>${milik ? '<span class="label terakota">Topik kamu</span>' : contoh ? '<span class="label contoh">Contoh</span>' : ''}</div><h3>${esc(t.judul)}</h3><p>${esc(t.isi)}</p>
      <div class="penulis">${avatar(t.nama)}<span>${esc(t.nama)} · ${DRN.tanggal(t.tanggal)}</span></div>
      <div class="aksi" style="margin-top:12px">${tombolSuka(t)}<button type="button" data-buka="${t.id}" aria-expanded="${buka}">${ikon('obrol')}${balasan.length} balasan</button>${milik ? `<button type="button" data-hapus-topik="${t.id}">Hapus</button>` : ''}</div>
      ${buka ? `<div class="balasan">${balasan.map(b => `<div class="balas-item"><div class="penulis">${avatar(b.nama)}<span>${esc(b.nama)} · ${DRN.tanggal(b.tanggal)}</span></div><p>${esc(b.isi)}</p></div>`).join('') || '<p class="petunjuk">Belum ada balasan. Jadilah yang pertama.</p>'}
        <form class="form-balas bidang" data-balas="${t.id}" style="flex-direction:row"><label class="sr" for="balas-${t.id}">Tulis balasan</label><input id="balas-${t.id}" name="isi" maxlength="300" placeholder="Tulis balasan"><button class="btn btn-navy btn-kecil" type="submit">Kirim</button></form></div>` : ''}</article>`;
  }
  function ceritaWarga(c) {
    const tanda = c.menunggu ? '<span class="label terakota">Menunggu persetujuan</span>' : c.milik ? '<span class="label terakota">Kiriman kamu</span>' : c.contoh ? '<span class="label contoh">Contoh cerita</span>' : '';
    return `<article class="cerita-warga ${c.milik ? 'baru' : ''}">${c.foto ? `<img src="${c.foto}" alt="Foto kiriman: ${esc(c.judul)}" loading="lazy">` : ''}<div class="baris">${tanda}${c.jenis ? `<span class="label">${esc(c.jenis)}</span>` : ''}</div><h3>${esc(c.judul)}</h3><p>${esc(c.isi)}</p>
      <div class="penulis">${avatar(c.nama)}<span>${esc(c.nama)} · ${esc(c.daerah)}</span></div><div class="aksi">${c.menunggu ? '' : tombolSuka(c)}${c.milik ? `<button type="button" data-hapus="${c.id}">Hapus</button>` : ''}</div></article>`;
  }
  const kecilkan = file => new Promise((ok, gagal) => {
    const r = new FileReader();
    r.onload = () => { const img = new Image(); img.onload = () => { const k = Math.min(1, 800 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .78)); }; img.onerror = gagal; img.src = r.result; };
    r.onerror = gagal; r.readAsDataURL(file);
  });

  DRN.pages.komunitas = () => {
    const D = DRN.data, K = DRN.komponen;
    const draf = simpan.ambil('draf', {});
    const opsi = (daftar, pilih) => daftar.map(v => `<option ${v === pilih ? 'selected' : ''}>${v}</option>`).join('');
    return {
      judul: 'Komunitas',
      html: `${K.kepalaHalaman('Komunitas', 'Tempat berkenalan, berdiskusi, dan membangun cerita budaya bersama lintas daerah dan generasi.', 'dara', 'lambai', '<div class="baris"><button class="btn btn-emas" type="button" data-aksi="gabung">Gabung Komunitas</button><button class="btn btn-lembut" type="button" data-ke="kirim">Kirim cerita</button></div>')}
        <div class="wadah"><nav class="subnav" aria-label="Bagian halaman komunitas">${[['kenalan', 'Pengenalan'], ['aktivitas', 'Aktivitas'], ['forum', 'Forum Diskusi'], ['cerita-warga', 'Cerita Anggota'], ['kirim', 'Kirim Cerita']].map(([i, n]) => `<button type="button" class="chip" data-ke="${i}">${n}</button>`).join('')}</nav></div>
        <section class="bagian target" id="s-kenalan" style="padding-top:36px"><div class="wadah">${K.kepalaBagian('Siapa kita?', 'Komunitas untuk pelajar, mahasiswa, pegiat budaya, dan siapa saja yang ingin ikut merawat cerita.')}<div class="pilar">${[['buku', 'Belajar bersama', 'Ikuti lokakarya, obrolan daring, dan latihan untuk mengenal budaya lewat pengalaman.'], ['kamera', 'Mendokumentasikan', 'Rekam pengetahuan dari keluarga dan perajin dengan izin serta sumber yang jelas.'], ['orang', 'Berbagi lintas generasi', 'Ajak orang tua dan teman sebaya bertukar cerita agar warisan tetap tersambung.']].map(([i, j, t]) => `<div data-gulir><i>${ikon(i)}</i><h3>${j}</h3><p>${t}</p></div>`).join('')}</div></div></section>
        <section class="bagian putih target" id="s-aktivitas"><div class="wadah">${K.kepalaBagian('Aktivitas Komunitas', 'Daftar kegiatan terdekat. Tekan “Ikut kegiatan” untuk mencatat keikutsertaanmu.')}<div class="agenda">${D.aktivitas.map(acara).join('')}</div></div></section>
        <section class="bagian target" id="s-forum"><div class="wadah">${K.kepalaBagian('Forum Diskusi', 'Tanyakan, jawab, dan saling menghargai.')}
          <div class="forum"><div style="min-width:0"><div class="chip-baris" style="margin-bottom:16px" role="group" aria-label="Filter topik forum">${['', ...D.topikForum].map(t => `<button type="button" class="chip" data-saring="${t}" aria-pressed="${saring === t}">${t || 'Semua topik'}</button>`).join('')}</div><div class="utas"></div></div>
          <form class="kotak-form" id="form-topik" novalidate><h3>Mulai diskusi</h3>
            ${DRN.bidang('t-nama', 'nama', 'Nama', `<input id="t-nama" name="nama" maxlength="40" value="${esc((DRN.anggota() || {}).nama || '')}">`)}
            ${DRN.bidang('t-topik', 'topik', 'Topik', `<select id="t-topik" name="topik">${opsi(D.topikForum)}</select>`)}
            ${DRN.bidang('t-judul', 'judul', 'Pertanyaan atau judul', '<input id="t-judul" name="judul" maxlength="100">')}
            ${DRN.bidang('t-isi', 'isi', 'Penjelasan', '<textarea id="t-isi" name="isi" maxlength="600"></textarea>')}
            <button class="btn btn-utama" type="submit">Terbitkan topik</button></form></div></div></section>
        <section class="bagian putih target" id="s-cerita-warga"><div class="wadah">${K.kepalaBagian('Cerita dan Pengalaman', 'Kenangan budaya dari sudut pandang anggota.')}<div class="grid grid-3" id="daftar-cerita"></div></div></section>
        <section class="bagian target" id="s-kirim"><div class="wadah" style="max-width:860px">${K.kepalaBagian('Bagikan Cerita atau Informasi Budaya', 'Tulisanmu muncul di daftar Cerita dan Pengalaman. Drafnya tersimpan otomatis.')}
          <form class="kotak-form form-cerita" id="form-cerita" novalidate>
            ${DRN.bidang('c-nama', 'nama', 'Nama', `<input id="c-nama" name="nama" maxlength="40" value="${esc(draf.nama || (DRN.anggota() || {}).nama || '')}">`)}
            ${DRN.bidang('c-daerah', 'daerah', 'Provinsi asal cerita', `<select id="c-daerah" name="daerah">${DRN.opsiProvinsi(draf.daerah)}</select>`)}
            ${DRN.bidang('c-jenis', 'jenis', 'Jenis kiriman', `<select id="c-jenis" name="jenis">${opsi(['Cerita pengalaman', 'Informasi budaya'], draf.jenis)}</select>`)}
            ${DRN.bidang('c-kategori', 'kategori', 'Kategori budaya', `<select id="c-kategori" name="kategori">${opsi(D.kategori.map(k => k.nama), draf.kategori)}</select>`)}
            <div class="penuh">${DRN.bidang('c-judul', 'judul', 'Judul', `<input id="c-judul" name="judul" maxlength="90" value="${esc(draf.judul || '')}">`)}</div>
            <div class="penuh">${DRN.bidang('c-isi', 'isi', 'Ceritamu', `<textarea id="c-isi" name="isi" maxlength="1500" rows="7">${esc(draf.isi || '')}</textarea>`, '<span data-hitung></span>')}</div>
            <div class="penuh">${DRN.bidang('c-foto', 'foto', 'Foto pendukung (opsional)', '<input id="c-foto" name="foto" type="file" accept="image/*">', 'Gunakan foto milikmu atau yang sudah diizinkan.')}<img class="pratinjau" alt="Pratinjau foto" hidden></div>
            <div class="penuh"><label class="cek"><input type="checkbox" name="setuju"><span>Cerita ini benar menurut pengetahuan saya, dan orang yang disebut sudah memberi izin.</span></label><span class="galat" data-galat="setuju" role="alert"></span></div>
            <p class="penuh petunjuk" style="margin:0" data-catatan="cerita">${layanan.catatan('cerita')}</p>
            <button class="btn btn-utama penuh" type="submit">Kirim cerita</button></form></div></section>`,
      setelah(root) {
        const $ = s => root.querySelector(s);
        const utas = () => {
          /* jaga teks balasan yang sedang diketik saat daftar digambar ulang */
          const ketik = [...root.querySelectorAll('.form-balas input')].map(i => [i.id, i.value]);
          const l = layanan.semuaTopik().filter(t => !saring || t.topik === saring);
          $('.utas').innerHTML = l.length ? l.map(topik).join('') : '<div class="kosong"><p>Belum ada diskusi pada topik ini. Mulai lewat formulir.</p></div>';
          ketik.forEach(([id, v]) => { const i = $('#' + id); if (i) i.value = v; });
        };
        const cerita = () => { const l = layanan.cerita(); $('#daftar-cerita').innerHTML = l.length ? l.map(ceritaWarga).join('') : '<div class="kosong"><p>Belum ada cerita. Jadilah yang pertama berbagi.</p></div>'; };
        const agenda = () => { $('.agenda').innerHTML = D.aktivitas.map(acara).join(''); $('.agenda').querySelectorAll('.gulir-tunggu').forEach(x => x.classList.remove('gulir-tunggu')); };
        utas(); cerita();
        const segarkan = () => { if (!root.isConnected) return; utas(); cerita(); agenda(); DRN.isiCatatan(root); DRN.segarkanGabung(); };
        (DRN.sudahDimuat ? layanan.segarkan() : layanan.siap()).then(() => { DRN.sudahDimuat = true; segarkan(); });

        const fc = $('#form-cerita'), pratinjau = $('.pratinjau'); let foto = '';
        const hitung = () => $('[data-hitung]').textContent = `${fc.elements.isi.value.trim().length} dari 1500 karakter, minimal 80`;
        const simpanDraf = () => simpan.taruh('draf', Object.fromEntries(['nama', 'daerah', 'jenis', 'kategori', 'judul', 'isi'].map(n => [n, fc.elements[n].value])));
        fc.addEventListener('input', () => { hitung(); simpanDraf(); }); hitung();
        fc.elements.foto.addEventListener('change', async e => {
          const f = e.target.files[0], g = fc.querySelector('[data-galat=foto]'); foto = ''; pratinjau.hidden = true; g.textContent = '';
          if (!f) return;
          if (!f.type.startsWith('image/') || f.size > 8e6) { g.textContent = 'Pilih berkas gambar berukuran di bawah 8 MB.'; e.target.value = ''; return; }
          try { foto = await kecilkan(f); pratinjau.src = foto; pratinjau.hidden = false; } catch (x) { g.textContent = 'Gambar tidak dapat dibaca. Coba format JPG atau PNG.'; e.target.value = ''; }
        });
        fc.addEventListener('submit', e => {
          e.preventDefault();
          if (!DRN.validasi(fc, {
            nama: v => v.length < 2 ? 'Isi nama minimal 2 huruf.' : '', daerah: v => v ? '' : 'Pilih provinsi asal cerita.',
            judul: v => v.length < 5 ? 'Judul minimal 5 karakter.' : '', isi: v => v.length < 80 ? `Ceritamu masih kurang ${80 - v.length} karakter.` : '',
            setuju: v => v ? '' : 'Centang pernyataan ini untuk mengirim.'
          })) return;
          const v = n => fc.elements[n].value.trim();
          const isian = { nama: v('nama'), daerah: v('daerah'), jenis: v('jenis'), kategori: v('kategori'), judul: v('judul'), isi: v('isi'), foto };
          DRN.sibuk(fc.querySelector('[type=submit]'), async () => {
            const hasil = await layanan.kirimCerita(isian);
            simpan.taruh('draf', {}); fc.reset(); foto = ''; pratinjau.hidden = true; hitung(); cerita();
            DRN.toast(hasil.status === 'menunggu' ? 'Cerita terkirim dan menunggu persetujuan.' : hasil.awet || hasil.status === 'tampil' ? 'Cerita terkirim. Terima kasih!' : 'Cerita tampil, tetapi tidak bisa disimpan permanen di peramban ini.');
            DRN.ke('s-cerita-warga');
          });
        });

        $('#form-topik').addEventListener('submit', e => {
          e.preventDefault(); const f = e.target;
          if (!DRN.validasi(f, { nama: v => v.length < 2 ? 'Isi nama minimal 2 huruf.' : '', judul: v => v.length < 8 ? 'Judul minimal 8 karakter.' : '', isi: v => v.length < 10 ? 'Jelaskan sedikit, minimal 10 karakter.' : '' })) return;
          const v = n => f.elements[n].value.trim();
          const isian = { topik: v('topik'), judul: v('judul'), isi: v('isi'), nama: v('nama') };
          DRN.sibuk(f.querySelector('[type=submit]'), async () => {
            const t = await layanan.buatTopik(isian);
            f.elements.judul.value = ''; f.elements.isi.value = ''; saring = '';
            root.querySelectorAll('[data-saring]').forEach(c => c.setAttribute('aria-pressed', c.dataset.saring === ''));
            utas(); DRN.toast('Topik diterbitkan'); DRN.ke(`utas-${t.id}`);
          });
        });

        root.addEventListener('submit', e => {
          const f = e.target.closest('[data-balas]'); if (!f) return; e.preventDefault();
          const isi = f.elements.isi.value.trim(); if (!isi) { DRN.toast('Tulis balasan terlebih dahulu'); return f.elements.isi.focus(); }
          const id = f.dataset.balas;
          DRN.sibuk(f.querySelector('[type=submit]'), async () => {
            await layanan.balas(id, { nama: (DRN.anggota() || {}).nama || 'Tamu', isi });
            const input = $(`#balas-${id}`); if (input) input.value = '';
            utas(); const baru = $(`#balas-${id}`); baru && baru.focus({ preventScroll: true }); DRN.toast('Balasan terkirim');
          });
        });

        root.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          const d = b.dataset;
          if (d.ke) DRN.ke('s-' + d.ke);
          if (d.ikut) DRN.sibuk(b, async () => { const ya = await layanan.tandai('ikut', d.ikut); const a = D.aktivitas.find(a => a.id === d.ikut); b.setAttribute('aria-pressed', ya); b.textContent = ya ? 'Terdaftar ✓' : 'Ikut kegiatan'; b.closest('.acara').querySelector('[data-jumlah]').textContent = layanan.jumlahPeserta(a); DRN.toast(ya ? `Kamu terdaftar di ${a.judul}` : 'Keikutsertaan dibatalkan'); });
          if (d.suka) DRN.sibuk(b, async () => { const ya = await layanan.tandai('suka', d.suka); const item = [...layanan.semuaTopik(), ...layanan.cerita()].find(x => x.id === d.suka); b.setAttribute('aria-pressed', ya); b.innerHTML = ikon('hati') + layanan.jumlahSuka(item); });
          if (d.buka) { terbuka.has(d.buka) ? terbuka.delete(d.buka) : terbuka.add(d.buka); utas(); $(`[data-buka="${d.buka}"]`).focus({ preventScroll: true }); }
          if (d.saring !== undefined) { saring = d.saring; root.querySelectorAll('[data-saring]').forEach(c => c.setAttribute('aria-pressed', c === b)); utas(); }
          /* hapus: tekan dua kali sebagai konfirmasi */
          const hapus = d.hapus || d.hapusTopik;
          if (hapus) {
            if (!d.yakin) { b.dataset.yakin = '1'; b.textContent = 'Tekan lagi untuk hapus'; setTimeout(() => { delete b.dataset.yakin; b.textContent = 'Hapus'; }, 3500); return; }
            const jenis = d.hapus ? 'cerita' : 'topik';
            DRN.sibuk(b, async () => { await layanan.hapus(jenis, hapus); jenis === 'cerita' ? cerita() : utas(); DRN.toast('Kiriman dihapus'); });
          }
        });
      }
    };
  };
})();
