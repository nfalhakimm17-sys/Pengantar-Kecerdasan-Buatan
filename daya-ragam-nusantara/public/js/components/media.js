/* Media viewer: pemutar video animasi, galeri, carousel media sosial, dan poster. */
(() => {
  const { esc, ikon } = DRN;
  const lama = a => 2.6 + a.t.length * .055;
  const total = x => x.adegan.reduce((s, a) => s + lama(a), 0);
  const mmss = d => `${Math.floor(d / 60)}:${String(Math.floor(d % 60)).padStart(2, '0')}`;
  let berhenti = null;

  /* Video dari platform lain: disematkan (embed), tidak diunduh. Mendukung YouTube dan TikTok; yang lain berupa tautan. */
  const urai = u => {
    let l; try { l = new URL(u); } catch (e) { return null; }
    if (!/^https:$/.test(l.protocol)) return null;
    const h = l.hostname.replace(/^(www|m|vm|vt)\./, '');
    let m;
    if (h === 'youtu.be') m = l.pathname.slice(1);
    else if (h === 'youtube.com') m = l.searchParams.get('v') || (l.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/) || [])[1];
    if (m && /^[\w-]{6,}$/.test(m)) return { nama: 'YouTube', url: u, src: `https://www.youtube-nocookie.com/embed/${m}`, rasio: '16 / 9' };
    if (h === 'tiktok.com') { const t = l.pathname.match(/\/video\/(\d+)/); if (t) return { nama: 'TikTok', url: u, src: `https://www.tiktok.com/embed/v2/${t[1]}`, rasio: '9 / 16', sempit: true }; }
    return { nama: h, url: u, src: '' };
  };
  DRN.urai = urai;
  const pemutarLuar = x => {
    const v = urai(x.embed); if (!v) return null;
    const bingkai = v.src ? `<div class="layar-luar${v.sempit ? ' sempit' : ''}" style="aspect-ratio:${v.rasio}"><iframe src="${esc(v.src)}" title="${esc(x.judul)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : '';
    return { html: `${bingkai}<p class="sumber-luar">Video dari ${esc(v.nama)}. <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Tonton di ${esc(v.nama)}</a>${x.kanal ? ` · Kanal: ${esc(x.kanal)}` : ''}. Hak cipta tetap milik pembuatnya.</p>` };
  };

  function pemutar(x) {
    if (x.embed) { const l = pemutarLuar(x); if (l) return l; }
    if (x.pengenalan && DRN.data.situs.videoPengenalan) return { html: `<div class="layar"><video controls playsinline src="${DRN.data.situs.videoPengenalan}"></video></div>` };
    const html = `<div class="layar">${x.adegan.map((a, i) => `<div class="adegan ${i ? '' : 'aktif'}">${DRN.art(a.g).replace('<svg ', '<svg class="latar" ')}${DRN.maskot(a.s, { pose: a.s === 'dara' ? 'lambai' : 'tunjuk', kelas: `pemandu ${a.s}` })}</div>`).join('')}</div>
      <p class="teks-adegan" aria-live="polite"></p>
      <div class="kendali"><button class="ikon-btn" type="button" data-v="main" aria-label="Putar">${ikon('main')}</button>
      <button class="ikon-btn" type="button" data-v="sebelum" aria-label="Adegan sebelumnya">${ikon('kiri')}</button><button class="ikon-btn" type="button" data-v="lanjut" aria-label="Adegan berikutnya">${ikon('panah')}</button>
      <label class="sr" for="geser-video">Posisi video</label><input id="geser-video" type="range" min="0" max="${total(x).toFixed(1)}" step="0.1" value="0">
      <span class="waktu"></span><button class="btn btn-lembut btn-kecil" type="button" data-v="suara" aria-pressed="false">${ikon('suara')}Narasi suara</button></div>`;
    const pasang = d => {
      const q = s => d.querySelector(s);
      const adegan = [...d.querySelectorAll('.adegan')], layar = q('.layar'), teks = q('.teks-adegan'), range = q('input[type=range]');
      const T = total(x); let t = 0, jalan = false, aktif = -1, jam = null, suara = false;
      const mulaiAdegan = i => x.adegan.slice(0, i).reduce((s, a) => s + lama(a), 0);
      const indeks = w => { let s = 0; for (let i = 0; i < x.adegan.length; i++) { s += lama(x.adegan[i]); if (w < s - .001) return i; } return x.adegan.length - 1; };
      const bisu = () => { try { speechSynthesis.cancel(); } catch (e) {} };
      const ucap = () => {
        bisu(); if (!suara || !jalan) return;
        const a = x.adegan[aktif], u = new SpeechSynthesisUtterance(a.t);
        u.lang = 'id-ID'; u.pitch = a.s === 'dara' ? 1.35 : .8;
        const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith('id')); if (v) u.voice = v;
        speechSynthesis.speak(u);
      };
      const lukis = () => {
        const i = indeks(t);
        if (i !== aktif) {
          aktif = i; adegan.forEach((el, n) => el.classList.toggle('aktif', n === i));
          teks.innerHTML = `<b>${x.adegan[i].s.toUpperCase()}:</b> ${esc(x.adegan[i].t)}`; ucap();
        }
        range.value = t; q('.waktu').textContent = `${mmss(t)} / ${mmss(T)}`;
      };
      const tombol = () => { const b = q('[data-v=main]'); const selesai = t >= T; b.innerHTML = ikon(jalan ? 'jeda' : selesai ? 'ulang' : 'main'); b.setAttribute('aria-label', jalan ? 'Jeda' : selesai ? 'Putar ulang' : 'Putar'); layar.classList.toggle('jalan', jalan); };
      const jeda = () => { jalan = false; clearInterval(jam); bisu(); tombol(); };
      const main = () => {
        if (t >= T) { t = 0; aktif = -1; }
        jalan = true; tombol(); lukis(); ucap(); let lalu = Date.now();
        clearInterval(jam);
        jam = setInterval(() => {
          const kini = Date.now(); let baru = t + (kini - lalu) / 1000; lalu = kini;
          /* tahan pergantian adegan sampai narasi selesai */
          const batas = mulaiAdegan(aktif) + lama(x.adegan[aktif]);
          if (suara && window.speechSynthesis && speechSynthesis.speaking && baru >= batas) baru = batas - .01;
          t = Math.min(baru, T); lukis(); if (t >= T) jeda();
        }, 100);
      };
      const lompat = i => { t = mulaiAdegan(Math.max(0, Math.min(i, x.adegan.length - 1))); lukis(); tombol(); };
      d.querySelector('.kendali').addEventListener('click', e => {
        const b = e.target.closest('[data-v]'); if (!b) return;
        const v = b.dataset.v;
        if (v === 'main') jalan ? jeda() : main();
        if (v === 'sebelum') lompat(aktif - 1);
        if (v === 'lanjut') lompat(aktif + 1);
        if (v === 'suara') {
          if (!window.speechSynthesis) return DRN.toast('Peramban ini belum mendukung narasi suara.');
          suara = !suara; b.setAttribute('aria-pressed', suara); ucap();
          DRN.toast(suara ? 'Narasi aktif. Suara mengikuti perangkatmu.' : 'Narasi dimatikan');
        }
      });
      range.addEventListener('input', () => { t = +range.value; lukis(); tombol(); });
      lukis(); tombol();
      return () => { clearInterval(jam); bisu(); };
    };
    return { html, pasang };
  }

  function geser(x, isi) {
    const html = `<div class="geser" tabindex="0" aria-label="Geser untuk melihat halaman lain">${isi}</div>
      <div class="kendali" style="justify-content:center"><button class="ikon-btn" type="button" data-g="-1" aria-label="Sebelumnya">${ikon('kiri')}</button><span class="waktu" aria-live="polite">1 / ${x.slide.length}</span><button class="ikon-btn" type="button" data-g="1" aria-label="Berikutnya">${ikon('panah')}</button></div>`;
    const pasang = d => {
      const g = d.querySelector('.geser'), label = d.querySelector('.kendali .waktu'); let i = 0;
      const ke = n => { i = (n + x.slide.length) % x.slide.length; g.scrollTo({ left: i * g.clientWidth, behavior: 'smooth' }); label.textContent = `${i + 1} / ${x.slide.length}`; };
      d.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => ke(i + +b.dataset.g)));
      let tunda; g.addEventListener('scroll', () => { clearTimeout(tunda); tunda = setTimeout(() => { i = Math.round(g.scrollLeft / g.clientWidth); label.textContent = `${i + 1} / ${x.slide.length}`; }, 90); });
      d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); ke(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); ke(i - 1); } });
    };
    return { html, pasang };
  }

  const bungkus = (teks, n) => teks.split(' ').reduce((b, k) => { const t = b[b.length - 1]; if (t && (t + ' ' + k).length <= n) b[b.length - 1] = t + ' ' + k; else b.push(k); return b; }, []);
  function poster(x) {
    const F = "font-family=\"'Bricolage Grotesque', Arial, sans-serif\"", F2 = "font-family=\"'Plus Jakarta Sans', Arial, sans-serif\"";
    const judul = bungkus(x.kepala, 17);
    let y = 150 + judul.length * 54 + 300;
    const poin = x.poin.map(p => { const baris = bungkus(p, 40); const g = `<circle cx="58" cy="${y - 6}" r="8" fill="#d99e2b"/>${baris.map((b, i) => `<text x="80" y="${y + i * 27}" ${F2} font-size="21" font-weight="600" fill="#43291d">${esc(b)}</text>`).join('')}`; y += baris.length * 27 + 18; return g; }).join('');
    const atasGambar = 100 + judul.length * 54;
    return `<svg class="lembar" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 850" width="600" height="850" role="img" aria-label="${esc(x.judul)}">
      <rect width="600" height="850" fill="#f6eedf"/>${DRN.motif.songket(0, 0, 600)}${DRN.motif.songket(0, 824, 600)}
      ${judul.map((b, i) => `<text x="300" y="${104 + i * 54}" ${F} font-size="48" font-weight="800" text-anchor="middle" fill="#1d2d50">${esc(b)}</text>`).join('')}
      <g transform="translate(110 ${atasGambar})">${DRN.art(x.ilustrasi).replace('<svg ', '<svg width="380" height="285" ')}<rect width="380" height="285" fill="none" stroke="#43291d" stroke-width="3"/></g>
      ${poin}
      <text x="300" y="778" ${F} font-size="22" font-weight="800" text-anchor="middle" fill="#b4502c">DAYA RAGAM NUSANTARA</text>
      <text x="300" y="803" ${F2} font-size="14" font-weight="600" text-anchor="middle" fill="#7a5c48">${DRN.data.situs.tagline}</text></svg>`;
  }
  function unduhPNG(svg, nama) {
    const sumber = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 1700; c.getContext('2d').drawImage(img, 0, 0, 1200, 1700);
      c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); DRN.toast('Poster diunduh'); });
    };
    img.onerror = () => DRN.toast('Poster gagal dibuat. Coba peramban lain.');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sumber);
  }

  function buka(id, saatTutup) {
    const x = DRN.data.konten.find(k => k.id === id); if (!x) return false;
    let v, tambahan = '';
    if (x.tipe === 'video') v = pemutar(x);
    else if (x.tipe === 'galeri') v = geser(x, x.slide.map(([g, c]) => `<figure><div class="bingkai">${DRN.art(g, c)}</div><figcaption>${esc(c)}</figcaption></figure>`).join(''));
    else if (x.tipe === 'sosial') {
      v = geser(x, x.slide.map(([g, j, t]) => `<figure><div class="pos">${DRN.art(g)}<div><h3>${esc(j)}</h3><p>${esc(t)}</p></div></div></figure>`).join(''));
      tambahan = `<div class="caption-kotak">${esc(x.caption)}</div><button class="btn btn-utama btn-kecil" type="button" data-m="caption">${ikon('salin')}Salin caption</button>`;
    } else {
      v = { html: poster(x) };
      tambahan = `<div class="baris" style="justify-content:center;margin-top:16px">${DRN.pratinjau ? '' : `<button class="btn btn-utama btn-kecil" type="button" data-m="unduh">${ikon('unduh')}Unduh PNG</button>`}<button class="btn ${DRN.pratinjau ? 'btn-utama' : 'btn-lembut'} btn-kecil" type="button" data-m="teks">${ikon('salin')}Salin teks materi</button></div>${DRN.pratinjau ? '<p class="petunjuk" style="text-align:center;margin-top:10px">Unduh PNG tersedia saat website dijalankan dari berkas proyek.</p>' : ''}`;
    }
    const d = DRN.dialog({ judul: x.judul, lebar: x.tipe === 'video' || x.tipe === 'galeri', saatTutup: () => { berhenti && berhenti(); berhenti = null; saatTutup && saatTutup(); },
      isi: `${v.html}<p style="margin-top:16px">${esc(x.deskripsi)}</p>${tambahan}<div class="baris" style="margin-top:12px"><button class="btn btn-garis btn-kecil" type="button" data-m="bagi">${ikon('bagi')}Bagikan</button></div>` });
    berhenti = (v.pasang && v.pasang(d)) || null;
    d.addEventListener('click', e => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      if (b.dataset.m === 'caption') DRN.salin(x.caption, 'Caption disalin');
      if (b.dataset.m === 'teks') DRN.salin(`${x.kepala}\n\n${x.poin.map(p => '• ' + p).join('\n')}\n\nDAYA RAGAM NUSANTARA`, 'Teks materi disalin');
      if (b.dataset.m === 'unduh') unduhPNG(d.querySelector('.lembar'), x.id);
      if (b.dataset.m === 'bagi') DRN.bagikan(x.judul, x.deskripsi, 'media-' + x.id);
    });
    return true;
  }
  DRN.media = { buka, durasiTeks: x => x.embed ? 'Video' : x.pengenalan && DRN.data.situs.videoPengenalan ? 'Video' : mmss(total(x)) };
})();
