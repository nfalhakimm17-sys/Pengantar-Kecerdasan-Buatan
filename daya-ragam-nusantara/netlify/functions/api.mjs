/* API DAYA RAGAM NUSANTARA. Berjalan sebagai Netlify Function, data disimpan di Netlify Blobs.
   Susunan kunci:
     anggota/<hash email>          data pendaftaran (hanya terlihat admin)
     topik/<id>                    topik forum
     balasan/<idTopik>/<id>        balasan forum
     cerita/<id>, foto/<id>        kiriman cerita dan fotonya
     suka/<idItem>/<hash>          satu berkas per suka, jadi tidak saling menimpa
     ikut/<idAcara>/<hash>         keikutsertaan kegiatan
   Variabel lingkungan:
     ADMIN_TOKEN       kata sandi halaman admin, minimal 12 karakter (wajib untuk moderasi)
     MODERASI_CERITA   isi "off" agar cerita langsung tampil tanpa persetujuan */
import { getStore } from '@netlify/blobs';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const config = {
  path: '/api/*',
  rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};

/* Samakan dengan id di public/js/data/komunitas.js bila data contoh diubah. */
const CONTOH_TOPIK = ['f1', 'f2', 'f3'];
const CONTOH_CERITA = ['w1', 'w2', 'w3'];
const ACARA = ['lokakarya-batik', 'ngobrol-wastra', 'angklung-bareng', 'maraton-cerita'];
const TOPIK = ['Umum', 'Wastra', 'Kuliner', 'Seni Pertunjukan', 'Tradisi'];
const JENIS = ['Cerita pengalaman', 'Informasi budaya'];
const BATAS_BADAN = 1_200_000;
const BATAS_FOTO = 700_000;

class Galat extends Error { constructor(status, pesan) { super(pesan); this.status = status; } }
const jawab = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const hash = s => createHash('sha256').update(String(s)).digest('hex');
const sama = (a, b) => timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));
const idBaru = p => p + Date.now().toString(36).padStart(9, '0') + randomBytes(4).toString('hex');
const hariIni = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // WIB
const ID = /^[a-z0-9-]{1,60}$/;
const env = n => globalThis.Netlify?.env.get(n) ?? process.env[n];

const db = () => getStore({ name: 'drn', consistency: 'strong' });

function teks(badan, nama, min, maks, label = nama) {
  const v = typeof badan[nama] === 'string' ? badan[nama].replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim() : '';
  if (v.length < min) throw new Galat(400, `${label} minimal ${min} karakter.`);
  if (v.length > maks) throw new Galat(400, `${label} maksimal ${maks} karakter.`);
  return v;
}
function pilihan(badan, nama, daftar) {
  if (!daftar.includes(badan[nama])) throw new Galat(400, `Pilihan ${nama} tidak dikenal.`);
  return badan[nama];
}
async function bacaBadan(req) {
  if (!(req.headers.get('content-type') || '').includes('application/json')) throw new Galat(415, 'Kirim data dalam format JSON.');
  const mentah = await req.text();
  if (mentah.length > BATAS_BADAN) throw new Galat(413, 'Kiriman terlalu besar. Perkecil ukuran foto.');
  try { const o = JSON.parse(mentah); if (o && typeof o === 'object') return o; } catch {}
  throw new Galat(400, 'Data tidak dapat dibaca.');
}

const kunciDi = async (store, prefix) => (await store.list({ prefix })).blobs.map(b => b.key);
/* ambil banyak entri JSON; id berawalan waktu sehingga urutan kunci = urutan dibuat */
async function ambilSemua(store, prefix, maks = 200) {
  const kunci = (await kunciDi(store, prefix)).sort((a, b) => a.split('/').pop().localeCompare(b.split('/').pop())).slice(-maks).reverse();
  const isi = await Promise.all(kunci.map(k => store.get(k, { type: 'json' })));
  return isi.filter(Boolean);
}
async function hitung(store, prefix) {
  const n = {};
  for (const k of await kunciDi(store, prefix)) { const id = k.split('/')[1]; n[id] = (n[id] || 0) + 1; }
  return n;
}
const publik = ({ hapus, status, ...x }) => x;
const balasanPerTopik = daftar => daftar.reverse().reduce((o, b) => ((o[b.topikId] ||= []).push(publik(b)), o), {});

async function dataPublik(store) {
  const [topik, balasan, cerita, suka, ikut] = await Promise.all([
    ambilSemua(store, 'topik/', 60), ambilSemua(store, 'balasan/', 300), ambilSemua(store, 'cerita/', 150), hitung(store, 'suka/'), hitung(store, 'ikut/')
  ]);
  return {
    ok: true,
    moderasi: env('MODERASI_CERITA') !== 'off',
    topik: topik.map(publik),
    balasan: balasanPerTopik(balasan),
    cerita: cerita.filter(c => c.status === 'tampil').slice(0, 60).map(publik),
    menunggu: cerita.filter(c => c.status !== 'tampil').map(c => c.id),
    suka, ikut
  };
}

/* suka dan ikut kegiatan: satu entri per pengunjung */
async function tandai(store, jenis, badan) {
  const id = teks(badan, 'id', 1, 60, 'Id');
  const pengunjung = teks(badan, 'pengunjung', 16, 64, 'Id pengunjung');
  if (!ID.test(id)) throw new Galat(400, 'Id tidak sah.');
  const ada = jenis === 'ikut' ? ACARA.includes(id)
    : CONTOH_TOPIK.includes(id) || CONTOH_CERITA.includes(id) || !!(await store.getMetadata(`${id.startsWith('f') ? 'topik' : 'cerita'}/${id}`));
  if (!ada) throw new Galat(404, 'Kiriman tidak ditemukan.');
  const kunci = `${jenis}/${id}/${hash(pengunjung).slice(0, 32)}`;
  if (badan.aktif === true) await store.set(kunci, '1'); else await store.delete(kunci);
  return jawab({ ok: true, jumlah: (await kunciDi(store, `${jenis}/${id}/`)).length });
}

async function buat(store, jenis, req) {
  const b = await bacaBadan(req);
  if (jenis === 'suka' || jenis === 'ikut') return tandai(store, jenis, b);
  const kunci = randomBytes(18).toString('hex'); // disimpan peramban pengirim untuk menghapus kirimannya

  if (jenis === 'anggota') {
    const email = teks(b, 'email', 5, 80, 'Email').toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Galat(400, 'Format email belum benar.');
    if (b.setuju !== true) throw new Galat(400, 'Persetujuan wajib dicentang.');
    const id = hash(email).slice(0, 32);
    const data = { id, email, nama: teks(b, 'nama', 2, 40, 'Nama'), provinsi: teks(b, 'provinsi', 3, 40, 'Provinsi'), minat: teks(b, 'minat', 3, 40, 'Minat'), tanggal: hariIni(), hapus: hash(kunci) };
    await store.setJSON(`anggota/${id}`, data, { onlyIfNew: true });
    /* jawaban selalu sama agar orang lain tidak bisa mengecek email siapa yang terdaftar */
    return jawab({ ok: true, id, kunci }, 201);
  }
  if (jenis === 'topik') {
    const item = { id: idBaru('f'), topik: pilihan(b, 'topik', TOPIK), judul: teks(b, 'judul', 8, 100, 'Judul'), isi: teks(b, 'isi', 10, 600, 'Penjelasan'), nama: teks(b, 'nama', 2, 40, 'Nama'), tanggal: hariIni(), suka: 0, balasan: [] };
    await store.setJSON(`topik/${item.id}`, { ...item, hapus: hash(kunci) });
    return jawab({ ok: true, item, kunci }, 201);
  }
  if (jenis === 'balasan') {
    const topikId = teks(b, 'topikId', 1, 60, 'Topik');
    if (!ID.test(topikId) || !(CONTOH_TOPIK.includes(topikId) || await store.getMetadata(`topik/${topikId}`))) throw new Galat(404, 'Topik tidak ditemukan.');
    const item = { id: idBaru('b'), topikId, nama: teks(b, 'nama', 1, 40, 'Nama'), isi: teks(b, 'isi', 1, 300, 'Balasan'), tanggal: hariIni() };
    await store.setJSON(`balasan/${topikId}/${item.id}`, item);
    return jawab({ ok: true, item }, 201);
  }
  if (jenis === 'cerita') {
    if (b.setuju !== true) throw new Galat(400, 'Pernyataan izin wajib dicentang.');
    const id = idBaru('c');
    const item = { id, nama: teks(b, 'nama', 2, 40, 'Nama'), daerah: teks(b, 'daerah', 3, 40, 'Provinsi'), jenis: pilihan(b, 'jenis', JENIS), kategori: teks(b, 'kategori', 3, 40, 'Kategori'), judul: teks(b, 'judul', 5, 90, 'Judul'), isi: teks(b, 'isi', 80, 1500, 'Cerita'), tanggal: hariIni(), foto: '', suka: 0 };
    if (b.foto) {
      const m = typeof b.foto === 'string' && b.foto.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
      const biner = m && Buffer.from(m[1], 'base64');
      if (!biner || biner[0] !== 0xff || biner[1] !== 0xd8 || biner[2] !== 0xff) throw new Galat(400, 'Foto harus berupa gambar JPEG.');
      if (biner.length > BATAS_FOTO) throw new Galat(413, 'Ukuran foto terlalu besar.');
      await store.set(`foto/${id}`, new Blob([biner]));
      item.foto = `/api/foto/${id}`;
    }
    const status = env('MODERASI_CERITA') === 'off' ? 'tampil' : 'menunggu';
    await store.setJSON(`cerita/${id}`, { ...item, status, hapus: hash(kunci) });
    return jawab({ ok: true, item, status, kunci }, 201);
  }
  throw new Galat(404, 'Alamat API tidak ditemukan.');
}

async function buang(store, jenis, id) {
  await store.delete(`${jenis}/${id}`);
  if (jenis === 'cerita') await store.delete(`foto/${id}`);
  const ikutan = [...(jenis === 'topik' ? await kunciDi(store, `balasan/${id}/`) : []), ...(await kunciDi(store, `suka/${id}/`))];
  await Promise.all(ikutan.map(k => store.delete(k)));
}

function adalahAdmin(req) {
  const token = env('ADMIN_TOKEN') || '';
  const kirim = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  return token.length >= 12 && kirim.length > 0 && sama(kirim, token);
}

async function admin(store, req, [aksi, id, id2]) {
  if ((env('ADMIN_TOKEN') || '').length < 12) throw new Galat(503, 'ADMIN_TOKEN belum diatur di Netlify (minimal 12 karakter). Atur lalu deploy ulang.');
  if (!adalahAdmin(req)) throw new Galat(401, 'Token admin salah.');
  if (req.method === 'GET' && !aksi) {
    const [cerita, topik, balasan, anggota, ikut] = await Promise.all([ambilSemua(store, 'cerita/', 500), ambilSemua(store, 'topik/', 500), ambilSemua(store, 'balasan/', 500), ambilSemua(store, 'anggota/', 1000), hitung(store, 'ikut/')]);
    const bersih = ({ hapus, ...x }) => x;
    return jawab({ ok: true, cerita: cerita.map(bersih), topik: topik.map(bersih), balasan, anggota: anggota.map(bersih), ikut });
  }
  if (req.method === 'POST' && aksi === 'setujui' && ID.test(id || '')) {
    const c = await store.get(`cerita/${id}`, { type: 'json' });
    if (!c) throw new Galat(404, 'Cerita tidak ditemukan.');
    await store.setJSON(`cerita/${id}`, { ...c, status: 'tampil' });
    return jawab({ ok: true });
  }
  if (req.method === 'DELETE' && ['cerita', 'topik', 'anggota'].includes(aksi) && ID.test(id || '')) { await buang(store, aksi, id); return jawab({ ok: true }); }
  if (req.method === 'DELETE' && aksi === 'balasan' && ID.test(id || '') && ID.test(id2 || '')) { await store.delete(`balasan/${id}/${id2}`); return jawab({ ok: true }); }
  throw new Galat(404, 'Alamat API tidak ditemukan.');
}

export default async req => {
  try {
    const [jenis, ...sisa] = new URL(req.url).pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean);
    const store = db();
    if (jenis === 'admin') return await admin(store, req, sisa);
    if (req.method === 'GET' && jenis === 'data') return jawab(await dataPublik(store));
    if (req.method === 'GET' && jenis === 'foto' && ID.test(sisa[0] || '')) {
      const c = await store.get(`cerita/${sisa[0]}`, { type: 'json' });
      if (!c || (c.status !== 'tampil' && !adalahAdmin(req))) throw new Galat(404, 'Foto tidak ditemukan.');
      const biner = await store.get(`foto/${sisa[0]}`, { type: 'arrayBuffer' });
      if (!biner) throw new Galat(404, 'Foto tidak ditemukan.');
      return new Response(biner, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=300', 'x-content-type-options': 'nosniff' } });
    }
    if (req.method === 'POST' && !sisa.length) return await buat(store, jenis, req);
    if (req.method === 'DELETE' && ['topik', 'cerita', 'anggota'].includes(jenis) && ID.test(sisa[0] || '')) {
      const x = await store.get(`${jenis}/${sisa[0]}`, { type: 'json' });
      if (!x) return jawab({ ok: true });
      if (!sama(hash(req.headers.get('x-kunci') || ''), x.hapus)) throw new Galat(403, 'Kiriman ini hanya bisa dihapus dari peramban pengirimnya.');
      await buang(store, jenis, sisa[0]);
      return jawab({ ok: true });
    }
    throw new Galat(404, 'Alamat API tidak ditemukan.');
  } catch (e) {
    if (e instanceof Galat) return jawab({ ok: false, pesan: e.message }, e.status);
    console.error(e);
    return jawab({ ok: false, pesan: 'Server sedang bermasalah. Coba lagi sebentar.' }, 500);
  }
};
