# DAYA RAGAM NUSANTARA

> Kenali Budaya, Bangun Cerita, Satukan Generasi.

Prototipe website platform komunitas budaya digital. Tampilan dibuat dengan HTML, CSS, dan JavaScript tanpa framework; backend memakai Netlify Functions dan Netlify Blobs.

## Cara menjalankan di komputer

**Tanpa backend (mode lokal):** klik dua kali `public/index.html`, atau `dist/daya-ragam-nusantara.html` (satu berkas, tanpa internet). Kiriman tersimpan di peramban itu saja.

**Dengan backend (mirip Netlify):** perlu Node.js 22 atau lebih baru.

```bash
npm install
npm install -g netlify-cli
netlify dev
```
Buka alamat yang ditampilkan (biasanya http://localhost:8888). Untuk mencoba panel admin secara lokal, buat berkas `.env` berisi `ADMIN_TOKEN=isi-kata-sandi-panjang`. Data lokal terpisah dari data website online.

## Foto budaya (Wikimedia Commons)

Foto asli tidak ikut di dalam ZIP. Pengunduh `tools/ambil-foto.mjs` mengambilnya dari Wikimedia Commons, hanya yang berlisensi CC0, domain publik, CC BY, atau CC BY-SA. Foto non-komersial, foto tokoh publik, logo, peta, dan gambar kecil otomatis ditolak.

- **Otomatis di Netlify:** `netlify.toml` menjalankan pengunduh setiap deploy. Jika gagal, deploy tetap berhasil.
- **Di komputer sendiri:** `npm run foto` (perlu Node.js 22 dan internet). Hasilnya masuk ke `public/assets/foto/` beserta `foto.json` berisi kredit.
- Foto yang sudah ada dilewati; tambahkan `--paksa` untuk mengunduh ulang. Satu budaya saja: `node tools/ambil-foto.mjs batik-kawung`.
- Setiap foto menampilkan kredit fotografer, lisensi, dan tautan sumber, dan semuanya terdaftar di Tentang Kami, bagian Kredit foto. Jika sebuah foto tidak ada atau gagal dimuat, ilustrasi bawaan tampil.
- Ingin memakai foto sendiri? Taruh berkasnya di `public/assets/foto/<id>.jpg` dan tambahkan entri di `foto.json` (berkas, judul, pembuat, lisensi, lisensiUrl, sumber).
- Maskot DARA dan DARU tetap berupa ilustrasi vektor sampai kamu menaruh PNG resmi (lihat `public/js/data/situs.js`).

## Menyambungkan ke Netlify

> Jangan memakai seret-dan-lepas (Netlify Drop). Dokumentasi Netlify menyebut deploy fungsi lewat Git, CLI, atau API. Tanpa fungsi, website hanya berjalan dalam mode lokal.

### Cara A: lewat GitHub, tanpa terminal (disarankan)

1. Ekstrak ZIP.
2. Di github.com, buat repositori baru. Pada halaman repositori kosong, pilih **uploading an existing file**.
3. Buka folder `daya-ragam-nusantara`, pilih **semua isinya** (bukan foldernya), seret ke halaman GitHub, lalu **Commit changes**. Pastikan `netlify.toml` dan `package.json` berada di tingkat paling atas, bukan di dalam subfolder.
4. Di app.netlify.com, pilih **Add new project → Import an existing project → GitHub**, izinkan akses, lalu pilih repositori tadi.
5. Biarkan pengaturan build apa adanya (sudah dibaca dari `netlify.toml`), lalu tekan **Deploy**.
6. Buka **Project configuration → Environment variables**, tambahkan `ADMIN_TOKEN` berisi kata sandi acak minimal 12 karakter.
7. Buka **Deploys → Trigger deploy** agar variabel terbaca.

Setiap perubahan yang di-commit ke GitHub akan ter-deploy otomatis.

### Cara B: lewat terminal

```bash
cd daya-ragam-nusantara
npm install
npm install -g netlify-cli
netlify login
netlify deploy --prod          # pertama kali: pilih "Create & configure a new project"
netlify env:set ADMIN_TOKEN "ganti-dengan-kata-sandi-acak-panjang"
netlify deploy --prod
```

### Memeriksa hasilnya

1. Buka `https://NAMA-SITUS.netlify.app/#komunitas`. Catatan di bawah formulir cerita harus berbunyi "Cerita tampil untuk semua orang setelah disetujui pengelola." Jika tertulis "Mode lokal", fungsi belum ter-deploy.
2. Kirim satu cerita.
3. Buka `https://NAMA-SITUS.netlify.app/admin.html`, masukkan `ADMIN_TOKEN`, lalu tekan **Setujui**.
4. Buka website dari ponsel lain. Cerita itu harus terlihat.

### Pengaturan tambahan

| Pengaturan | Fungsi |
|---|---|
| `ADMIN_TOKEN` | Kata sandi panel admin. Jangan ditulis di kode atau diunggah ke GitHub. |
| `MODERASI_CERITA=off` | Cerita langsung tampil tanpa persetujuan. |
| `tampilkanContoh: false` di `public/js/data/situs.js` | Menyembunyikan forum dan cerita contoh. |

### Kuota paket gratis Netlify

Saat panduan ini dibuat (Desember 2026), paket Free memberi 300 kredit per bulan sebagai batas keras: deploy produksi 15 kredit per kali, ditambah pemakaian bandwidth, komputasi, dan permintaan web. Jika kredit habis, situs dijeda sampai kuota bulan berikutnya. Gabungkan beberapa perubahan sebelum deploy, terutama menjelang presentasi. Periksa angka terbaru di https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/

## Backend

Satu Netlify Function (`netlify/functions/api.mjs`) dengan penyimpanan Netlify Blobs. Tidak perlu akun database terpisah.

| Data | Siapa yang bisa melihat |
|---|---|
| Topik, balasan, jumlah suka dan peserta | Semua orang |
| Cerita dan fotonya | Semua orang setelah disetujui |
| Pendaftaran anggota (nama, email, provinsi, minat) | Hanya admin |

Perlindungan dasar: validasi di server, batas ukuran kiriman, pembatasan 120 permintaan per menit per alamat IP, dan kunci hapus yang hanya disimpan di peramban pengirim.

## Struktur proyek

```
public/                   yang diterbitkan ke web
  index.html, admin.html
  css/                    fonts, tokens, base, components, pages
  js/
    data/                 situs, budaya, cerita, konten, komunitas
    art/                  motif, maskot, ilustrasi (SVG)
    components/           kartu, navbar, footer, pencarian, media, formulir
    pages/                kode tiap halaman
    layanan.js            penghubung ke backend (atau penyimpanan lokal)
    admin.js, router.js, app.js, utils.js
  assets/                 fonts, maskot, video, foto
netlify/functions/api.mjs backend
netlify.toml              pengaturan Netlify
package.json              dependensi backend
tools/build.py            membuat versi satu berkas di dist/
```

## Halaman dan alamat

| Alamat | Halaman |
|---|---|
| `#beranda` | Beranda |
| `#jelajah`, `#budaya-<id>` | Jelajah Budaya dan detail budaya |
| `#cerita`, `#artikel-<id>` | Cerita Daerah dan artikel |
| `#konten`, `#media-<id>` | Konten Digital dan media viewer |
| `#komunitas` | Komunitas |
| `#tentang` | Tentang Kami |

## Mengganti dengan aset asli

Isi pengaturan di `public/js/data/situs.js`. Alamat aset ditulis relatif terhadap folder `public`.

| Yang diganti | Langkah |
|---|---|
| DARA dan DARU | Simpan PNG transparan (rasio 2:3) di `public/assets/maskot/`, isi `maskot: { dara: 'assets/maskot/dara.png', daru: 'assets/maskot/daru.png' }` |
| Video animasi pengenalan | Simpan MP4 di `public/assets/video/`, isi `videoPengenalan: 'assets/video/pengenalan.mp4'` |
| Foto budaya | Simpan di `public/assets/foto/`, isi properti `foto` pada data di `public/js/data/budaya.js` atau `cerita.js` |
| Media sosial | Isi alamat akun di `sosial` |

Gunakan foto milik sendiri atau berlisensi bebas, dan cantumkan sumbernya.

Setelah mengubah data atau aset, jalankan `python3 tools/build.py` bila ingin memperbarui versi satu berkas. Video tidak ikut ditanam: letakkan folder `public/assets/video` sesuai alamatnya.

## Menambah data

Tambahkan entri di `public/js/data/` dengan format yang sama. Untuk budaya baru tanpa foto, buat ilustrasinya di `public/js/art/ilustrasi.js` memakai kunci yang sama dengan `id`.

## Batasan

- Tidak ada akun dan kata sandi pengguna. Siapa pun bisa menulis di forum; admin menghapus yang tidak pantas. Satu orang bisa memberi suka berkali-kali dengan peramban berbeda.
- Email pendaftar tidak diverifikasi. Daftar anggota berisi data pribadi: simpan token admin dengan aman dan hapus data yang tidak diperlukan.
- Netlify Blobs cukup untuk proyek kuliah dan komunitas kecil. Untuk pemakaian besar, gunakan database dan autentikasi.
- Agenda, jumlah suka dan peserta awal, serta forum dan cerita berlabel "Contoh" adalah data fiktif.
- Gambar berupa ilustrasi vektor, bukan foto dokumentasi.
- "Video Edukasi" adalah animasi berbasis adegan. Narasi suara memakai fitur peramban.
- Materi budaya berupa ringkasan. Periksa dengan sumber resmi sebelum dipublikasikan.

Font: Bricolage Grotesque dan Plus Jakarta Sans (SIL Open Font License).
