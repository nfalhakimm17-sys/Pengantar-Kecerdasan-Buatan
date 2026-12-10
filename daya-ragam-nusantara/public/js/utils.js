/* Fungsi bantu bersama. Semua modul menempel pada satu objek global: DRN. */
window.DRN = window.DRN || { pages: {}, data: {} };

DRN.esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const IKON = {
  cari: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  tutup: '<path d="M6 6l12 12M18 6 6 18"/>',
  panah: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  kiri: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  atas: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  hati: '<path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11Z"/>',
  obrol: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
  main: '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>',
  jeda: '<path d="M8 5v14M16 5v14"/>',
  ulang: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>',
  suara: '<path d="M4 9v6h4l5 4V5L8 9H4Zm12.5-.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  bagi: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m8.7 10.6 6.6-3.2M8.7 13.4l6.6 3.2"/>',
  salin: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
  unduh: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  orang: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.500 6 6M16 5a3.5 3.5 0 0 1 0 6.600M18 14.500c2 .800 3 2.800 3 5.500"/>',
  buku: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  kamera: '<path d="M4 8h3l2-3h6l2 3h3v11H4V8Z"/><circle cx="12" cy="13" r="3.5"/>',
  pena: '<path d="M4 20l1-5L16 4l4 4L9 19l-5 1ZM14 6l4 4"/>',
  kalender: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  baju: '<path d="M8 4 3 8l3 4 2-1v9h8v-9l2 1 3-4-5-4-4 3-4-3Z"/>',
  tari: '<circle cx="12" cy="5" r="2.500"/><path d="M4 9l5 2 3-1 3 1 5-5M12 10v5l-4 6M12 15l5 3-1 3"/>',
  rumah: '<path d="M2 6c4 5 16 5 20 0-1 4-3 6-5 7v7H7v-7c-2-1-4-3-5-7Zm8 14v-4h4v4"/>',
  musik: '<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
  makan: '<path d="M4 12h16a8 8 0 0 1-16 0ZM8 8c-2-2 1-3 0-5M13 8c-2-2 1-3 0-5M6 21h12"/>',
  kain: '<path d="M4 4h16v16H4V4Zm0 8 8-8 8 8-8 8-8-8Z"/>',
  api: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 2-2 2-6 1-9Z"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.500"/><circle cx="17" cy="7" r=".800" fill="currentColor"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.500 9.500 4.500 2.500-4.500 2.500v-5Z" fill="currentColor"/>',
  tiktok: '<path d="M14 4v10.500a4 4 0 1 1-4-4M14 4c.500 3 2.500 5 5.500 5.200"/>'
};
DRN.ikon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[n] || ''}</svg>`;

/* Penyimpanan di peramban. Jika diblokir, data tetap hidup di memori selama halaman terbuka. */
DRN.simpan = (() => {
  const memori = {};
  const K = k => 'drn:' + k;
  return {
    ambil(k, bawaan) {
      if (k in memori) return memori[k];
      try { const v = localStorage.getItem(K(k)); if (v !== null) return (memori[k] = JSON.parse(v)); } catch (e) {}
      return bawaan;
    },
    taruh(k, v) {
      memori[k] = v;
      try { localStorage.setItem(K(k), JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };
})();

DRN.toast = pesan => {
  let w = document.querySelector('.toast-wadah');
  const buka = [...document.querySelectorAll('dialog[open]')].pop();
  if (buka) { w = buka.querySelector('.toast-wadah'); if (!w) { w = document.createElement('div'); w.className = 'toast-wadah'; buka.appendChild(w); } }
  else if (!w || w.closest('dialog')) { w = document.createElement('div'); w.className = 'toast-wadah'; document.body.appendChild(w); }
  w.setAttribute('role', 'status');
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = pesan; w.appendChild(t);
  setTimeout(() => t.remove(), 3200);
};

/* Dialog tunggal yang dipakai ulang untuk pencarian, formulir, dan media viewer. */
DRN.dialog = ({ judul, isi, lebar = false, saatTutup }) => {
  DRN.tutupDialog();
  const d = document.createElement('dialog');
  d.className = 'dialog' + (lebar ? ' lebar' : '');
  d.setAttribute('aria-label', judul);
  d.innerHTML = `<div class="dialog-kepala"><h2>${DRN.esc(judul)}</h2><button class="ikon-btn" type="button" data-tutup aria-label="Tutup">${DRN.ikon('tutup')}</button></div><div class="dialog-isi">${isi}</div>`;
  let selesai = false;
  d.bersihkan = () => { if (selesai) return; selesai = true; saatTutup && saatTutup(); d.remove(); };
  d.addEventListener('close', d.bersihkan);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-tutup]') || e.target.closest('a[href^="#"]')) DRN.tutupDialog(); });
  document.body.appendChild(d);
  d.showModal();
  return d;
};
DRN.tutupDialog = () => document.querySelectorAll('dialog.dialog').forEach(d => { if (d.open) d.close(); d.bersihkan(); });

DRN.salin = async (teks, pesan = 'Teks disalin') => {
  try { await navigator.clipboard.writeText(teks); DRN.toast(pesan); return true; }
  catch (e) {
    const dlg = [...document.querySelectorAll('dialog[open]')].pop() || document.body;
    const a = document.createElement('textarea'); a.value = teks; dlg.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (x) {}
    a.remove(); DRN.toast(ok ? pesan : 'Gagal menyalin. Pilih teksnya lalu salin manual.'); return ok;
  }
};

/* Bagikan: menyalin judul, ringkasan, dan tautan (bila website sudah online). */
DRN.bagikan = (judul, ringkas, hash) => {
  const tautan = !DRN.pratinjau && /^https?:/.test(location.protocol) ? '\n' + location.href.split('#')[0] + '#' + hash : '';
  return DRN.salin(`${judul}\n${ringkas}\nDaya Ragam Nusantara${tautan}`, 'Teks bagikan disalin');
};

DRN.tanggal = (iso, opsi = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(iso).toLocaleDateString('id-ID', opsi);

/* Kunci tombol selama proses berjalan, tampilkan pesan bila gagal. */
DRN.sibuk = async (tombol, tugas) => {
  if (tombol.disabled) return;
  tombol.disabled = true; tombol.setAttribute('aria-busy', 'true');
  try { await tugas(); } catch (e) { console.warn(e); DRN.toast(e.message || 'Terjadi kesalahan. Coba lagi.'); }
  finally { tombol.disabled = false; tombol.removeAttribute('aria-busy'); }
};
DRN.isiCatatan = (akar = document) => akar.querySelectorAll('[data-catatan]').forEach(el => { el.textContent = DRN.layanan.catatan(el.dataset.catatan); });

/* Validasi formulir: aturan = { namaBidang: nilai => pesanGalat | '' } */
DRN.validasi = (form, aturan) => {
  let pertama = null;
  for (const [nama, cek] of Object.entries(aturan)) {
    const el = form.elements[nama];
    const pesan = cek(el.type === 'checkbox' ? el.checked : el.value.trim());
    const kotak = form.querySelector(`[data-galat="${nama}"]`);
    if (kotak) kotak.textContent = pesan;
    el.setAttribute('aria-invalid', pesan ? 'true' : 'false');
    if (pesan && !pertama) pertama = el;
  }
  if (pertama) pertama.focus();
  return !pertama;
};
