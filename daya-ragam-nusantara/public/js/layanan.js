/* Lapisan data komunitas. Halaman cukup memanggil DRN.layanan; ada dua mode:
   - "online"   : website di Netlify, data disimpan lewat /api (lihat netlify/functions/api.mjs)
   - "lokal"    : index.html dibuka langsung atau tanpa backend, data disimpan di peramban
   - "gangguan" : backend seharusnya ada tetapi tidak menjawab; kiriman ditolak agar tidak hilang diam-diam */
(() => {
  const simpan = DRN.simpan;
  const hariIni = () => new Date().toISOString().slice(0, 10);
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const acak = () => (window.crypto && crypto.getRandomValues) ? [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('') : uid('v') + uid('v');
  let mode = 'lokal';
  let server = { topik: [], balasan: {}, cerita: [], menunggu: [], suka: {}, ikut: {}, moderasi: true };

  const K = nama => (mode === 'lokal' ? nama : 'on:' + nama); // data lokal dan online dipisah
  const daftar = nama => simpan.ambil(K(nama), []);
  const pengunjung = () => { let v = simpan.ambil('pengunjung', ''); if (!v) { v = acak(); simpan.taruh('pengunjung', v); } return v; };

  async function panggil(path, { method = 'GET', badan, kunci, batas = 15000 } = {}) {
    const stop = new AbortController(), jam = setTimeout(() => stop.abort(), batas);
    let r;
    try {
      r = await fetch('/api/' + path, { method, signal: stop.signal, headers: { ...(badan ? { 'content-type': 'application/json' } : {}), ...(kunci ? { 'x-kunci': kunci } : {}) }, body: badan ? JSON.stringify(badan) : undefined });
    } catch (e) { throw new Error('Tidak dapat terhubung ke server. Periksa internetmu.'); } finally { clearTimeout(jam); }
    if (r.status === 429) throw new Error('Terlalu banyak permintaan. Tunggu satu menit lalu coba lagi.');
    let data = null; try { data = await r.json(); } catch (e) {}
    if (!r.ok || !data || !data.ok) { const g = new Error((data && data.pesan) || 'Server sedang bermasalah. Coba lagi.'); g.status = r.status; g.adaJawaban = !!data; throw g; }
    return data;
  }

  async function muat() {
    if (DRN.pratinjau || !/^https?:$/.test(location.protocol)) return;
    try {
      server = await panggil('data', { batas: 9000 });
      mode = 'online';
      /* buang kiriman sendiri yang sudah ditolak admin */
      const ada = new Set([...server.cerita.map(c => c.id), ...server.menunggu]);
      simpan.taruh('on:cerita', daftar('cerita').filter(c => ada.has(c.id)));
    } catch (e) {
      /* 404 tanpa JSON berarti memang tidak ada backend (misalnya server statis lokal) */
      mode = e.status === 404 && !e.adaJawaban ? 'lokal' : 'gangguan';
    }
  }
  let janji = null;
  const siap = () => janji || (janji = muat());
  const tulis = async () => { await siap(); if (mode === 'gangguan') { janji = null; await siap(); } if (mode === 'gangguan') throw new Error('Server belum dapat dihubungi. Isianmu belum terkirim, coba lagi nanti.'); };
  const ingatKunci = (id, kunci) => simpan.taruh('on:kunci', { ...simpan.ambil('on:kunci', {}), [id]: kunci });
  const kunciMilik = id => simpan.ambil('on:kunci', {})[id];

  const L = DRN.layanan = {
    get mode() { return mode; },
    get online() { return mode === 'online'; },
    siap,
    async segarkan() { janji = null; await siap(); },
    contoh: nama => DRN.data.situs.tampilkanContoh === false ? [] : DRN.data[nama],

    topikSaya: () => daftar('topik'),
    semuaTopik() {
      if (mode === 'lokal') return [...daftar('topik'), ...L.contoh('forum')];
      const id = new Set(server.topik.map(t => t.id));
      return [...daftar('topik').filter(t => !id.has(t.id) && mode === 'gangguan'), ...server.topik, ...L.contoh('forum')];
    },
    milikTopik: id => daftar('topik').some(t => t.id === id),
    balasan: t => [...(t.balasan || []), ...((mode === 'lokal' ? simpan.ambil('balasan', {}) : server.balasan)[t.id] || [])],
    cerita() {
      const milik = daftar('cerita'), idMilik = new Set(milik.map(c => c.id));
      if (mode === 'lokal') return [...milik.map(c => ({ ...c, milik: true })), ...L.contoh('ceritaWarga').map(c => ({ ...c, contoh: true }))];
      const tampil = new Map(server.cerita.map(c => [c.id, c]));
      const tunggu = milik.filter(c => !tampil.has(c.id)).map(c => ({ ...c, milik: true, menunggu: true }));
      return [...tunggu, ...server.cerita.map(c => ({ ...c, milik: idMilik.has(c.id) })), ...L.contoh('ceritaWarga').map(c => ({ ...c, contoh: true }))];
    },

    disukai: id => daftar('suka').includes(id),
    diikuti: id => daftar('ikut').includes(id),
    jumlahSuka: x => x.suka + (mode === 'lokal' ? (L.disukai(x.id) ? 1 : 0) : (server.suka[x.id] || 0)),
    jumlahPeserta: a => a.peserta + (mode === 'lokal' ? (L.diikuti(a.id) ? 1 : 0) : (server.ikut[a.id] || 0)),
    async tandai(jenis, id) { // jenis: "suka" atau "ikut"
      await tulis();
      const aktif = !daftar(jenis).includes(id);
      if (mode === 'online') server[jenis][id] = (await panggil(jenis, { method: 'POST', badan: { id, aktif, pengunjung: pengunjung() } })).jumlah;
      const l = daftar(jenis).filter(x => x !== id);
      simpan.taruh(K(jenis), aktif ? [...l, id] : l);
      return aktif;
    },

    async buatTopik(isian) {
      await tulis();
      let t = { id: uid('f'), ...isian, tanggal: hariIni(), suka: 0, balasan: [] };
      if (mode === 'online') { const r = await panggil('topik', { method: 'POST', badan: isian }); t = r.item; ingatKunci(t.id, r.kunci); server.topik.unshift(t); }
      simpan.taruh(K('topik'), [t, ...daftar('topik')]);
      return t;
    },
    async balas(topikId, isian) {
      await tulis();
      if (mode === 'online') { const r = await panggil('balasan', { method: 'POST', badan: { topikId, ...isian } }); (server.balasan[topikId] = server.balasan[topikId] || []).push(r.item); return; }
      const b = simpan.ambil('balasan', {});
      simpan.taruh('balasan', { ...b, [topikId]: [...(b[topikId] || []), { ...isian, tanggal: hariIni() }] });
    },
    async kirimCerita(isian) {
      await tulis();
      if (mode === 'online') {
        const r = await panggil('cerita', { method: 'POST', badan: { ...isian, setuju: true }, batas: 40000 });
        ingatKunci(r.item.id, r.kunci);
        if (r.status === 'tampil') server.cerita.unshift(r.item); else server.menunggu.push(r.item.id);
        const awet = simpan.taruh('on:cerita', [{ ...r.item, foto: isian.foto || '' }, ...daftar('cerita')]) || simpan.taruh('on:cerita', [r.item, ...daftar('cerita').slice(1)]);
        return { status: r.status, awet };
      }
      const awet = simpan.taruh('cerita', [{ id: uid('c'), ...isian, suka: 0 }, ...daftar('cerita')]);
      return { status: 'lokal', awet };
    },
    async hapus(jenis, id) { // jenis: "topik" atau "cerita"
      await tulis();
      if (mode === 'online') {
        await panggil(`${jenis}/${id}`, { method: 'DELETE', kunci: kunciMilik(id) });
        server[jenis] = server[jenis].filter(x => x.id !== id);
      }
      simpan.taruh(K(jenis), daftar(jenis).filter(x => x.id !== id));
    },

    anggota: () => simpan.ambil(K('anggota'), null),
    async gabung(isian) {
      await tulis();
      const data = { nama: isian.nama, provinsi: isian.provinsi, minat: isian.minat };
      if (mode === 'online') { const r = await panggil('anggota', { method: 'POST', badan: { ...isian, setuju: true } }); Object.assign(data, { id: r.id, kunci: r.kunci }); }
      simpan.taruh(K('anggota'), data);
      return data;
    },
    async keluar() {
      await tulis();
      const a = L.anggota();
      if (mode === 'online' && a && a.id) {
        /* 403: email ini didaftarkan dari perangkat lain, jadi hanya status di peramban ini yang dihapus */
        try { await panggil('anggota/' + a.id, { method: 'DELETE', kunci: a.kunci }); } catch (e) { if (e.status !== 403) throw e; }
      }
      simpan.taruh(K('anggota'), null);
    },

    catatan(untuk) {
      if (mode === 'online') return { gabung: 'Data pendaftaran disimpan di server dan hanya dapat dilihat pengelola. Kamu bisa menghapusnya lewat menu Keanggotaan Saya.', cerita: server.moderasi ? 'Cerita tampil untuk semua orang setelah disetujui pengelola.' : 'Cerita langsung tampil dan dapat dibaca semua orang.' }[untuk];
      if (mode === 'gangguan') return 'Server belum dapat dihubungi. Kiriman belum bisa dikirim.';
      return { gabung: 'Mode lokal: data pendaftaran hanya tersimpan di peramban ini.', cerita: 'Mode lokal: kiriman disimpan di peramban ini dan belum terkirim ke server.' }[untuk];
    }
  };
})();
