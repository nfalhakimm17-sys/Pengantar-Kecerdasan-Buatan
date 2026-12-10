/* Maskot DARA & DARU (gambar vektor sementara).
   Untuk memakai aset asli dari video: simpan PNG di assets/maskot/ lalu isi DRN.data.situs.maskot. */
(() => {
  const G = '#3a2117';                      // warna garis tepi
  const KULIT = '#f2bd92';
  const lengan = (d, warna) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${warna}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tangan = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="${KULIT}" stroke="${G}" stroke-width="3"/>`;

  const wajah = iris => `
    <ellipse cx="78" cy="99" rx="8.500" ry="11" fill="${G}"/><ellipse cx="122" cy="99" rx="8.500" ry="11" fill="${G}"/>
    <circle cx="81" cy="95" r="3.600" fill="#fff"/><circle cx="125" cy="95" r="3.600" fill="#fff"/>
    <circle cx="76" cy="104" r="1.800" fill="${iris}"/><circle cx="120" cy="104" r="1.800" fill="${iris}"/>
    <path d="M68 82q10-6 19-1M113 81q10-5 19 1" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="65" cy="115" rx="9" ry="5.500" fill="#e9806c" opacity=".55"/><ellipse cx="135" cy="115" rx="9" ry="5.500" fill="#e9806c" opacity=".55"/>
    <path d="M88 117q12 16 24 0Z" fill="#8d2f2a" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>`;

  const POSE = {
    lambai: { kiri: 'M70 168Q52 188 54 214', tkiri: [54, 218], kanan: 'M130 168Q163 168 171 134', tkanan: [173, 128] },
    diam:   { kiri: 'M70 168Q52 188 54 214', tkiri: [54, 218], kanan: 'M130 168Q148 188 146 214', tkanan: [146, 218] },
    tunjuk: { kiri: 'M70 168Q40 172 25 154', tkiri: [21, 150], kanan: 'M130 168Q148 188 146 214', tkanan: [146, 218] }
  };

  function dara(p) {
    const bunga = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="${-r}" rx="${r * .62}" ry="${r}" fill="#fff8e8" stroke="${G}" stroke-width="1.600" transform="rotate(${a})"/>`).join('')}<circle r="${r * .6}" fill="#e8a62d"/></g>`;
    return `
      <circle cx="148" cy="45" r="26" fill="#2a1712" stroke="${G}" stroke-width="3"/>
      <path d="M100 26c-46 0-66 34-64 76 1 24 6 40 16 48l14-18h68l14 18c10-8 15-24 16-48 2-42-18-76-64-76Z" fill="#2a1712" stroke="${G}" stroke-width="3"/>
      <path d="M72 262h22v22H72zM106 262h22v22h-22z" fill="${KULIT}" stroke="${G}" stroke-width="3"/>
      <ellipse cx="81" cy="287" rx="17" ry="8" fill="#d99e2b" stroke="${G}" stroke-width="3"/><ellipse cx="119" cy="287" rx="17" ry="8" fill="#d99e2b" stroke="${G}" stroke-width="3"/>
      <path d="M68 206h64l9 64q-41 10-82 0Z" fill="#51291c" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="#e8b54a" stroke-width="3" fill="none" stroke-linecap="round"><path d="m68 232 16-16M72 260l36-38M92 267l34-37M118 266l16-17M100 214v52"/></g>
      <path d="M66 164q34-20 68 0l6 48q-40 12-80 0Z" fill="#c4572f" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M84 156 100 196l16-40Z" fill="#f6dc96" stroke="${G}" stroke-width="2.500" stroke-linejoin="round"/>
      <path d="M84 156 100 200v18M116 156l-16 44" fill="none" stroke="#f6dc96" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="196" r="5.500" fill="#e8a62d" stroke="${G}" stroke-width="2"/>
      <path d="M70 165 128 214l-4 40 16-4 2-42-55-52Z" fill="#e8b54a" stroke="${G}" stroke-width="2.500" stroke-linejoin="round"/>
      ${lengan(p.kiri, '#c4572f')}${lengan(p.kanan, '#c4572f')}${tangan(...p.tkiri)}${tangan(...p.tkanan)}
      <circle cx="42" cy="104" r="9" fill="${KULIT}" stroke="${G}" stroke-width="3"/><circle cx="158" cy="104" r="9" fill="${KULIT}" stroke="${G}" stroke-width="3"/>
      <circle cx="41" cy="114" r="4" fill="#e8b54a" stroke="${G}" stroke-width="1.500"/><circle cx="159" cy="114" r="4" fill="#e8b54a" stroke="${G}" stroke-width="1.500"/>
      <ellipse cx="100" cy="96" rx="57" ry="55" fill="${KULIT}" stroke="${G}" stroke-width="3"/>
      <path d="M43 94C40 54 64 34 100 34s60 20 57 60c-13-6-24-18-28-32-15 20-48 33-86 32Z" fill="#2a1712" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      ${wajah('#a7663f')}
      ${bunga(144, 47, 8)}${bunga(160, 62, 5.5)}`;
  }

  function daru(p) {
    return `
      <path d="M70 244h25v40H70zM105 244h25v40h-25z" fill="#26324f" stroke="${G}" stroke-width="3"/>
      <ellipse cx="80" cy="287" rx="19" ry="8" fill="#51291c" stroke="${G}" stroke-width="3"/><ellipse cx="120" cy="287" rx="19" ry="8" fill="#51291c" stroke="${G}" stroke-width="3"/>
      <path d="M66 204h68l5 48q-39 9-78 0Z" fill="#8a4a25" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="#f0c76a" stroke-width="3" fill="none" stroke-linecap="round"><path d="m68 236 24-24M78 253l40-40M104 254l30-30M126 254l9-9"/></g>
      <path d="M64 164q36-20 72 0l3 50q-39 11-78 0Z" fill="#1d2d50" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 155 100 172l14-17Z" fill="#fff8e8" stroke="${G}" stroke-width="2.500" stroke-linejoin="round"/>
      <path d="M100 172v46" stroke="#e8b54a" stroke-width="3"/>
      <g fill="#e8b54a" stroke="${G}" stroke-width="1.500"><circle cx="107" cy="180" r="4"/><circle cx="107" cy="193" r="4"/><circle cx="107" cy="206" r="4"/></g>
      <path d="M72 184h16" stroke="#e8b54a" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 211q38 11 76 0v10q-38 11-76 0Z" fill="#e8b54a" stroke="${G}" stroke-width="2.500" stroke-linejoin="round"/>
      ${lengan(p.kiri, '#1d2d50')}${lengan(p.kanan, '#1d2d50')}${tangan(...p.tkiri)}${tangan(...p.tkanan)}
      <circle cx="43" cy="101" r="9" fill="${KULIT}" stroke="${G}" stroke-width="3"/><circle cx="157" cy="101" r="9" fill="${KULIT}" stroke="${G}" stroke-width="3"/>
      <ellipse cx="100" cy="96" rx="56" ry="54" fill="${KULIT}" stroke="${G}" stroke-width="3"/>
      <path d="M44 92c1-12 4-20 10-26l8 16-6 20ZM156 92c-1-12-4-20-10-26l-8 16 6 20Z" fill="#2a1712"/>
      <path d="M42 80C38 40 66 22 100 22s62 18 58 58c-18-12-38-16-58-12-20-4-40 0-58 12Z" fill="#5b2f1c" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 68C80 50 62 50 48 60M100 68c20-18 38-18 52-8M100 68V26" fill="none" stroke="#f0c76a" stroke-width="2.600" stroke-linecap="round"/>
      <g fill="#f0c76a"><circle cx="70" cy="42" r="3.500"/><circle cx="130" cy="42" r="3.500"/><circle cx="84" cy="55" r="2.500"/><circle cx="116" cy="55" r="2.500"/><circle cx="55" cy="68" r="2.500"/><circle cx="145" cy="68" r="2.500"/></g>
      <path d="m100 59 8 10-8 8-8-8Z" fill="#e8b54a" stroke="${G}" stroke-width="2"/>
      ${wajah('#7d4a2c')}`;
  }

  const gambar = { dara, daru };
  DRN.maskotIsi = (nama, pose = 'lambai') => gambar[nama](POSE[pose]);
  DRN.maskot = (nama, { pose = 'lambai', kelas = '' } = {}) => {
    const label = nama === 'dara' ? 'DARA, maskot perempuan berkebaya terakota' : 'DARU, maskot laki-laki berblangkon dan beskap biru';
    const aset = DRN.data.situs.maskot[nama];
    if (aset) return `<img class="maskot ${kelas}" src="${aset}" alt="${label}">`;
    return `<svg class="maskot ${kelas}" viewBox="0 0 200 300" role="img" aria-label="${label}">${DRN.maskotIsi(nama, pose)}</svg>`;
  };
})();
