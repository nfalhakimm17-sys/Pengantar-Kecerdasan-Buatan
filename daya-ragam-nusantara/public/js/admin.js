/* Panel admin: setujui atau hapus kiriman, lihat anggota. Token hanya disimpan selama tab terbuka. */
(() => {
  const { esc } = DRN;
  const $ = s => document.querySelector(s);
  let token = '';
  try { token = sessionStorage.getItem('drn:admin') || ''; } catch (e) {}
  let data = null;

  async function api(path, method = 'GET', mentah = false) {
    const r = await fetch('/api/' + path, { method, headers: { authorization: 'Bearer ' + token } }).catch(() => { throw new Error('Tidak dapat terhubung ke server.'); });
    if (mentah && r.ok) return r.blob();
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) throw new Error((j && j.pesan) || 'Backend tidak ditemukan. Halaman admin hanya berfungsi di website Netlify atau netlify dev.');
    return j;
  }
  const tombol = (aksi, label, kelas = 'btn-garis') => `<button type="button" class="btn ${kelas} btn-kecil" data-aksi="${aksi}">${label}</button>`;
  const kartuCerita = c => `<article class="cerita-warga">${c.foto ? `<img class="foto-admin" data-foto="${c.id}" alt="Foto kiriman">` : ''}<div class="baris"><span class="label">${esc(c.jenis)}</span><span class="label">${esc(c.kategori)}</span></div><h3>${esc(c.judul)}</h3><p style="white-space:pre-line">${esc(c.isi)}</p><div class="penulis">${esc(c.nama)} · ${esc(c.daerah)} · ${DRN.tanggal(c.tanggal)}</div><div class="baris">${c.status === 'tampil' ? '' : tombol(`POST admin/setujui/${c.id}`, 'Setujui', 'btn-utama')}${tombol(`DELETE admin/cerita/${c.id}`, c.status === 'tampil' ? 'Hapus' : 'Tolak dan hapus')}</div></article>`;
  const bagian = (judul, daftar, kosong) => `<section><h2>${judul} (${daftar.length})</h2><div class="daftar">${daftar.join('') || `<p class="petunjuk">${kosong}</p>`}</div></section>`;

  function lukis() {
    const judulTopik = id => (data.topik.find(t => t.id === id) || {}).judul || `Topik contoh ${id}`;
    $('#isi').innerHTML = `<div class="baris">${tombol('segarkan', 'Muat ulang', 'btn-navy')}${tombol('keluar', 'Keluar')}</div>
      ${bagian('Cerita menunggu persetujuan', data.cerita.filter(c => c.status !== 'tampil').map(kartuCerita), 'Tidak ada antrean.')}
      ${bagian('Cerita yang tampil', data.cerita.filter(c => c.status === 'tampil').map(kartuCerita), 'Belum ada.')}
      ${bagian('Topik forum', data.topik.map(t => `<article class="topik"><span class="label">${esc(t.topik)}</span><h3>${esc(t.judul)}</h3><p>${esc(t.isi)}</p><div class="penulis">${esc(t.nama)} · ${DRN.tanggal(t.tanggal)}</div><div class="baris" style="margin-top:10px">${tombol(`DELETE admin/topik/${t.id}`, 'Hapus')}</div></article>`), 'Belum ada topik.')}
      ${bagian('Balasan forum', data.balasan.map(b => `<article class="topik"><p class="petunjuk">${esc(judulTopik(b.topikId))}</p><p>${esc(b.isi)}</p><div class="penulis">${esc(b.nama)} · ${DRN.tanggal(b.tanggal)}</div><div class="baris" style="margin-top:10px">${tombol(`DELETE admin/balasan/${b.topikId}/${b.id}`, 'Hapus')}</div></article>`), 'Belum ada balasan.')}
      <section><h2>Peserta kegiatan</h2><p>${Object.entries(data.ikut).map(([id, n]) => `${esc(id)}: <strong>${n}</strong>`).join(' · ') || 'Belum ada pendaftar.'}</p></section>
      <section><h2>Anggota (${data.anggota.length})</h2>${data.anggota.length ? `<div class="baris" style="margin-bottom:12px">${tombol('csv', 'Salin sebagai CSV')}</div><div class="tabel"><table><thead><tr><th>Nama</th><th>Email</th><th>Provinsi</th><th>Minat</th><th>Tanggal</th><th></th></tr></thead><tbody>${data.anggota.map(a => `<tr><td>${esc(a.nama)}</td><td>${esc(a.email)}</td><td>${esc(a.provinsi)}</td><td>${esc(a.minat)}</td><td>${a.tanggal}</td><td>${tombol(`DELETE admin/anggota/${a.id}`, 'Hapus')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="petunjuk">Belum ada anggota.</p>'}</section>`;
    /* foto kiriman yang belum disetujui hanya bisa diambil dengan token */
    document.querySelectorAll('[data-foto]').forEach(async img => { try { img.src = URL.createObjectURL(await api('foto/' + img.dataset.foto, 'GET', true)); } catch (e) { img.alt = 'Foto gagal dimuat'; } });
  }

  async function muat() {
    $('#pesan').textContent = '';
    try {
      data = await api('admin');
      try { sessionStorage.setItem('drn:admin', token); } catch (e) {}
      $('#masuk').hidden = true; $('#isi').hidden = false; lukis();
    } catch (e) { $('#pesan').textContent = e.message; $('#masuk').hidden = false; $('#isi').hidden = true; }
  }
  /* sel CSV: cegah teks dianggap rumus oleh aplikasi spreadsheet */
  const sel = v => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;

  $('#masuk').addEventListener('submit', e => { e.preventDefault(); token = $('#token').value.trim(); muat(); });
  $('#isi').addEventListener('click', e => {
    const b = e.target.closest('[data-aksi]'); if (!b) return;
    const a = b.dataset.aksi;
    if (a === 'segarkan') return muat();
    if (a === 'keluar') { token = ''; try { sessionStorage.removeItem('drn:admin'); } catch (x) {} $('#isi').hidden = true; $('#isi').innerHTML = ''; $('#masuk').hidden = false; $('#token').value = ''; return; }
    if (a === 'csv') return DRN.salin([['Nama', 'Email', 'Provinsi', 'Minat', 'Tanggal'], ...data.anggota.map(x => [x.nama, x.email, x.provinsi, x.minat, x.tanggal])].map(r => r.map(sel).join(',')).join('\n'), 'CSV disalin');
    const [method, path] = a.split(' ');
    if (method === 'DELETE' && !b.dataset.yakin) { const asli = b.textContent; b.dataset.yakin = '1'; b.textContent = 'Tekan lagi untuk hapus'; setTimeout(() => { delete b.dataset.yakin; b.textContent = asli; }, 3500); return; }
    DRN.sibuk(b, async () => { await api(path, method); DRN.toast(method === 'POST' ? 'Cerita disetujui' : 'Data dihapus'); await muat(); });
  });
  if (token) muat();
})();
