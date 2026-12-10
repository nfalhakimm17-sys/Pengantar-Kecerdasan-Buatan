#!/usr/bin/env node
/* Mengunduh foto budaya dari Wikimedia Commons (hanya yang berlisensi terbuka).
   Hasil: public/assets/foto/<id>.jpg|png + public/assets/foto/foto.json (daftar kredit).
   Cara pakai:  node tools/ambil-foto.mjs            (lewati foto yang sudah ada)
                node tools/ambil-foto.mjs --paksa    (unduh ulang semuanya)
                node tools/ambil-foto.mjs batik ulos (hanya id tertentu)
                node tools/ambil-foto.mjs --ganti kebaya saman   (foto salah? ganti dengan kandidat terbaik berikutnya;
                                                                  boleh diulang sampai pas)
   Skrip ini tidak pernah membuat build gagal: foto yang tidak ditemukan dilewati
   dan website memakai ilustrasi bawaan sebagai gantinya. */
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = join(dirname(fileURLToPath(import.meta.url)), '..');
const folder = process.env.FOTO_FOLDER || join(akar, 'public/assets/foto');
const API = process.env.FOTO_API || 'https://commons.wikimedia.org/w/api.php';
const JEDA = Number(process.env.FOTO_JEDA ?? 400);
const UA = 'DayaRagamNusantara/1.1 (situs edukasi budaya; pengambil foto berlisensi terbuka)';

/* id budaya -> kata kunci pencarian (dicoba berurutan sampai ada yang lolos seleksi) */
export const KUERI = {
  'kebaya': ['Kebaya', 'Kebaya Indonesia traditional'],
  'ulee-balang': ['Ulee Balang Aceh', 'Aceh traditional clothing'],
  'baju-bodo': ['Baju bodo', 'Baju bodo Bugis Makassar'],
  'king-baba': ['King Baba Dayak clothing', 'Dayak traditional clothing'],
  'saman': ['Tari Saman', 'Saman dance Aceh'],
  'pendet': ['Tari Pendet', 'Pendet dance Bali'],
  'piring': ['Tari Piring', 'Piring dance Minangkabau'],
  'reog': ['Reog Ponorogo', 'Reog'],
  'rumah-gadang': ['Rumah Gadang', 'Rumah Gadang Minangkabau'],
  'tongkonan': ['Tongkonan', 'Tongkonan Toraja'],
  'joglo': ['Rumah Joglo', 'Joglo Java house'],
  'honai': ['Honai Papua', 'Honai Baliem'],
  'angklung': ['Angklung', 'Angklung Saung Udjo'],
  'sasando': ['Sasando', 'Sasando Rote'],
  'gamelan': ['Gamelan', 'Javanese gamelan'],
  'tifa': ['Tifa drum', 'Tifa Maluku Papua'],
  'kolintang': ['Kolintang', 'Kolintang Minahasa'],
  'rendang': ['Rendang', 'Rendang Padang'],
  'gudeg': ['Gudeg', 'Gudeg Yogyakarta'],
  'papeda': ['Papeda', 'Papeda ikan kuah kuning'],
  'coto': ['Coto Makassar', 'Coto Makassar bowl'],
  'megamendung': ['Batik Megamendung', 'Megamendung Cirebon'],
  'ulos': ['Ulos Batak', 'Ulos'],
  'songket': ['Songket Palembang', 'Songket'],
  'tenun-sumba': ['Tenun Sumba', 'Sumba ikat textile'],
  'kawung': ['Batik Kawung', 'Kawung batik'],
  'ngaben': ['Ngaben', 'Ngaben Bali ceremony'],
  'rambu-solo': ['Rambu Solo', 'Rambu Solo Toraja ceremony'],
  'pasola': ['Pasola Sumba', 'Pasola'],
  'sekaten': ['Sekaten', 'Sekaten Yogyakarta'],
  'tabuik': ['Tabuik Pariaman', 'Tabuik']
};

/* kata kunci wajib: foto yang judul/deskripsinya memuat kata ini diutamakan (default: kata terpanjang kueri pertama) */
export const KUNCI = { 'king-baba': 'baba', 'baju-bodo': 'bodo', 'ulee-balang': 'balang', 'kebaya': 'kebaya', 'saman': 'saman', 'papeda': 'papeda', 'sekaten': 'sekaten', 'honai': 'honai', 'tifa': 'tifa' };
const kunciDari = (id, kueri) => KUNCI[id] || kueri[0].toLowerCase().split(/\s+/).sort((a, b) => b.length - a.length)[0];

/* ---------- aturan seleksi (diekspor agar bisa diuji) ---------- */
const LISENSI_OK = /^(cc0|pd\b|public domain|cc[ -]by([ -]sa)?[ -]\d)/i;
const LISENSI_TOLAK = /\b(nc|nd)\b|non-?commercial|no-?deriv|fair use|gfdl only|copyrighted/i;
const NAMA_TOLAK = /logo|map\b|peta|flag|bendera|diagram|icon|stamp|prangko|coin|uang|poster|banner|screenshot|\.svg|\.gif|\.pdf|\.tif|\.ogg|\.webm|book|buku|brochure/i;
const ORANG_PUBLIK = /president|presiden|minister|menteri|governor|gubernur|politic|politik|mayor|wali kota|bupati|actor|actress|singer|footballer|celebrit|artis|candidate/i;
const SENSITIF = /corpse|jenazah|mayat|dead body|skull|tengkorak|remains|blood|darah/i;
const bersih = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

export function nilai(hal, kunci = '') {
  const ii = (hal.imageinfo || [])[0];
  if (!ii) return null;
  const m = ii.extmetadata || {};
  const v = k => bersih(m[k] && m[k].value);
  const lisensi = v('LicenseShortName') || v('License');
  if (!LISENSI_OK.test(lisensi) || LISENSI_TOLAK.test(lisensi + ' ' + v('UsageTerms'))) return null;
  if (!/^image\/(jpeg|png|webp)$/.test(ii.mime || '')) return null;
  if (!ii.thumburl || (ii.width || 0) < 900 || (ii.height || 0) < 600) return null;
  const rasio = ii.width / ii.height;
  if (rasio < 0.6 || rasio > 2.4) return null;
  const teks = [hal.title, v('ObjectName'), v('ImageDescription')].join(' ');
  if (NAMA_TOLAK.test(hal.title || '')) return null;
  if (ORANG_PUBLIK.test(v('Categories')) || ORANG_PUBLIK.test(teks) || SENSITIF.test(v('Categories') + ' ' + teks)) return null;
  if (m.Restrictions && v('Restrictions')) return null;
  let skor = 0;
  if (kunci && (teks + ' ' + v('Categories')).toLowerCase().includes(kunci)) skor += 5;   // benar-benar tentang topiknya
  if (/featured|quality image|valued image/i.test(v('Categories'))) skor += 3;
  if (ii.width >= 1600) skor += 1;
  if (rasio >= 1.2 && rasio <= 1.9) skor += 1;       // lanskap cocok untuk kartu dan hero
  const pembuat = v('Artist') || v('Credit') || 'Pembuat tidak dicantumkan';
  return {
    skor, url: ii.thumburl, mime: ii.mime,
    kredit: {
      judul: bersih((hal.title || '').replace(/^File:/, '')),
      pembuat: pembuat.length > 120 ? pembuat.slice(0, 117) + '…' : pembuat,
      lisensi,
      lisensiUrl: v('LicenseUrl') || '',
      sumber: ii.descriptionurl || ''
    }
  };
}

/* ---------- jaringan ---------- */
const tidur = ms => new Promise(r => setTimeout(r, ms));
async function ambil(url, opsi = {}, coba = 4) {
  for (let i = 0; i < coba; i++) {
    try {
      const r = await fetch(url, { ...opsi, headers: { 'User-Agent': UA, ...(opsi.headers || {}) }, signal: AbortSignal.timeout(30000) });
      if (r.status === 429 || r.status >= 500) { await tidur(1500 * (i + 1)); continue; }
      return r;
    } catch (e) { if (i === coba - 1) throw e; await tidur(1000 * (i + 1)); }
  }
  throw new Error('gagal setelah beberapa percobaan');
}

async function cari(kata) {
  const p = new URLSearchParams({
    action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: '20',
    gsrsearch: kata + ' filetype:bitmap', prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime',
    iiurlwidth: '1280', iiextmetadatafilter: 'LicenseShortName|License|LicenseUrl|UsageTerms|Artist|Credit|ImageDescription|ObjectName|Categories|Restrictions'
  });
  const r = await ambil(`${API}?${p}`);
  if (!r.ok) throw new Error('API ' + r.status);
  const j = await r.json();
  return Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
}

export async function pilih(id, kueri, tolak = []) {
  const kunci = kunciDari(id, kueri);
  const calon = [];
  for (const k of kueri) {
    let hasil = [];
    try { hasil = await cari(k); } catch (e) { console.warn(`  ! pencarian "${k}" gagal: ${e.message}`); }
    hasil.forEach((h, i) => { const n = nilai(h, kunci); if (n && !tolak.includes(n.kredit.judul)) calon.push({ ...n, skor: n.skor - i * 0.15 }); });
    if (calon.length >= 3) break;
    await tidur(JEDA);
  }
  calon.sort((a, b) => b.skor - a.skor);
  return calon;
}

async function main() {
  const args = process.argv.slice(2);
  const paksa = args.includes('--paksa');
  const ganti = args.includes('--ganti');   // buang foto sekarang, pakai kandidat terbaik berikutnya
  const pilihan = args.filter(a => !a.startsWith('--'));
  await mkdir(folder, { recursive: true });
  const berkas = join(folder, 'foto.json');
  let manifest = {};
  try { manifest = JSON.parse(await readFile(berkas, 'utf8')); } catch (e) { /* belum ada */ }
  const ada = async f => { try { return (await stat(join(folder, f))).size > 5000; } catch (e) { return false; } };
  let baru = 0, lewat = 0, gagal = [];
  for (const [id, kueri] of Object.entries(KUERI)) {
    if (pilihan.length && !pilihan.includes(id)) continue;
    let tolak = [];
    if (ganti && manifest[id]) tolak = [...(manifest[id].ditolak || []), manifest[id].judul];
    if (!paksa && !ganti && manifest[id] && await ada(manifest[id].berkas)) { lewat++; continue; }
    process.stdout.write(`• ${id} … `);
    try {
      let dapat = false;
      for (const c of (await pilih(id, kueri, tolak)).slice(0, 4)) {
        const r = await ambil(c.url);
        const buf = Buffer.from(await r.arrayBuffer());
        if (!r.ok || buf.length < 8000 || buf.length > 6e6) continue;
        const nama = `${id}.${c.mime === 'image/png' ? 'png' : c.mime === 'image/webp' ? 'webp' : 'jpg'}`;
        await writeFile(join(folder, nama), buf);
        manifest[id] = { berkas: nama, ...c.kredit, ...(tolak.length ? { ditolak: tolak } : {}) };
        console.log(`ok (${c.kredit.lisensi})`); baru++; dapat = true; break;
      }
      if (!dapat) { console.log('tidak ada yang lolos seleksi, memakai ilustrasi'); gagal.push(id); }
    } catch (e) { console.log('dilewati: ' + e.message); gagal.push(id); }
    await writeFile(berkas, JSON.stringify(manifest, null, 1));
    await tidur(JEDA);
  }
  await writeFile(berkas, JSON.stringify(manifest, null, 1));
  console.log(`\nSelesai: ${baru} baru, ${lewat} sudah ada, ${gagal.length} memakai ilustrasi${gagal.length ? ' (' + gagal.join(', ') + ')' : ''}.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main().catch(e => { console.warn('Pengambilan foto dihentikan: ' + e.message); }).finally(() => { process.exitCode = 0; });
