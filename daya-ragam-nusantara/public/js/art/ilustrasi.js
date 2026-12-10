/* Ilustrasi budaya (SVG, 400x300). Kunci ilustrasi sama dengan "id" pada data budaya.
   Untuk memakai foto asli, isi properti "foto" pada data. */
(() => {
  const M = () => DRN.motif;
  const G = '#3a2117', EMAS = '#e8b54a', EMAS2 = '#f6dc96', PUTIH = '#fffcf6',
    TERA = '#c4572f', NAVY = '#1d2d50', COK = '#6b3d26', DAUN = '#3f6a55', MARUN = '#7e2433', KULIT = '#e9ad80';
  const garis = `stroke="${G}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`;
  const ulang = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const tebal = (d, w, c) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="${w + 4.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* latar: langit polos, motif kawung, matahari, tanah */
  const latar = (langit, tanah, o = {}) => `<rect width="400" height="300" fill="${langit}"/>${M().kawung(0, 0, 400, 300, o.motif || COK, o.opasitas ?? .1)}
    ${o.matahari === false ? '' : `<circle cx="${o.mx || 318}" cy="${o.my || 72}" r="44" fill="${o.warnaMatahari || EMAS2}"/>`}
    ${tanah ? `<path d="M0 248q100-18 200-6t200-4v62H0Z" fill="${tanah}"/>` : ''}`;
  const bayang = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .13}" fill="#000" opacity=".16"/>`;

  /* tokoh sederhana; titik (0,0) berada di telapak kaki */
  function orang(x, y, s, o = {}) {
    const { baju = TERA, bawah = COK, rambut = '#251510', sanggul = false, tutup = '', kiri = 'M-20-105Q-38-82-34-60', kanan = 'M20-105Q38-82 34-60', ekstra = '', bentuk = 'biasa' } = o;
    const tangan = d => { const a = d.match(/-?\d+(\.\d+)?/g); return `<circle cx="${a[a.length - 2]}" cy="${a[a.length - 1]}" r="6.500" fill="${KULIT}" ${garis}/>`; };
    const torso = bentuk === 'bodo' ? `<path d="M-40-114h80l-6 56h-68Z" fill="${baju}" ${garis}/>`
      : bentuk === 'rompi' ? `<path d="M-20-112h40l5 52h-50Z" fill="${KULIT}" ${garis}/><path d="M-22-112h14l5 56h-24ZM22-112H8l-5 56h24Z" fill="${baju}" ${garis}/>`
      : `<path d="M-22-112q22-10 44 0l5 54h-54Z" fill="${baju}" ${garis}/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-14-14v12M14-14v12" stroke="${KULIT}" stroke-width="11"/><ellipse cx="-15" cy="0" rx="11" ry="4.500" fill="${G}"/><ellipse cx="15" cy="0" rx="11" ry="4.500" fill="${G}"/>
      ${sanggul ? `<circle cx="22" cy="-153" r="14" fill="${rambut}" ${garis}/>` : ''}
      <path d="M-25-62h50l8 52q-33 8-66 0Z" fill="${bawah}" ${garis}/>
      <path d="m-26-34 20-20M-28-16l40-40M0-14l28-28" stroke="${EMAS}" stroke-width="2.500"/>
      ${torso}
      <circle cx="0" cy="-136" r="25" fill="${KULIT}" ${garis}/>
      <path d="M-25-138c-2-22 10-31 25-31s27 9 25 31c-9-3-15-10-17-17-8 10-20 16-33 17Z" fill="${rambut}" ${garis}/>
      <circle cx="-9" cy="-133" r="2.800" fill="${G}"/><circle cx="9" cy="-133" r="2.800" fill="${G}"/><path d="M-7-123q7 7 14 0" fill="none" ${garis}/>
      ${tutup}${ekstra}
      ${tebal(kiri, 9, baju)}${tebal(kanan, 9, baju)}${tangan(kiri)}${tangan(kanan)}</g>`;
  }

  /* kain terbentang untuk motif tekstil */
  const kain = (dasar, motif, rumbai = EMAS) => {
    const id = M().uid('kn');
    return `<defs><clipPath id="${id}"><path d="M52 40q74-14 148 0t148 0v212q-74 14-148 0t-148 0Z"/></clipPath></defs>
    <path d="M62 52q74-14 148 0t148 0v212q-74 14-148 0t-148 0Z" fill="#000" opacity=".14"/>
    <g clip-path="url(#${id})"><rect x="40" y="20" width="320" height="260" fill="${dasar}"/>${motif}
      <g fill="#000" opacity=".09"><path d="M105 20h38v260h-38zM250 20h38v260h-38z"/></g><path d="M200 20h26v260h-26z" fill="#fff" opacity=".08"/></g>
    <path d="M52 40q74-14 148 0t148 0v212q-74 14-148 0t-148 0Z" fill="none" ${garis}/>
    ${ulang(24, i => { const x = 60 + i * 12.2; const y = 252 + Math.sin(i / 23 * Math.PI * 2) * -9; return `<path d="M${x} ${y + 1}v16" stroke="${rumbai}" stroke-width="3" stroke-linecap="round"/>`; })}`;
  };

  const piring = (isi, alas = '#7a4a2e') => `${latar(alas, '', { matahari: false, motif: PUTIH })}
    ${M().songket(0, 0, 400, MARUN, 1.1)}${M().songket(0, 272, 400, MARUN, 1.1)}
    <ellipse cx="206" cy="172" rx="150" ry="94" fill="#000" opacity=".2"/>
    <ellipse cx="200" cy="162" rx="150" ry="94" fill="${PUTIH}" ${garis}/><ellipse cx="200" cy="159" rx="122" ry="73" fill="none" stroke="${NAVY}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${isi}`;
  const daunPisang = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-46 0Q0-30 46 0 0 30-46 0Z" fill="${DAUN}" ${garis}/><path d="M-40 0h80" stroke="#8fb59a" stroke-width="2"/></g>`;
  const cabai = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 0q18-13 40 2-22 8-40-2Z" fill="#c42f22" ${garis}/><path d="M-20 0q-8-3-9-9" fill="none" stroke="${DAUN}" stroke-width="4" stroke-linecap="round"/></g>`;

  const kuda = (x, y, s, warna, baju) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${tebal('M-34-30-52-4-46 14', 8, warna)}${tebal('M-16-28-14-2-30 10', 8, warna)}${tebal('M28-28 50-8 42 12', 8, warna)}${tebal('M44-34 70-24 78-4', 8, warna)}
    <path d="M-42-52q-26 2-34 30 18-4 34-14Z" fill="${G}"/>
    <path d="M-46-46q4-18 34-14t44-4l22-34 12-2 20 18-4 10-20-6-8 36q-12 20-44 18t-44-2-12-20Z" fill="${warna}" ${garis}/>
    <path d="M52-98q-18 8-26 36" stroke="${G}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="62" cy="-86" r="2.800" fill="${G}"/>
    <path d="M-16-60h34l-6 24h-22Z" fill="${MARUN}" ${garis}/>
    ${tebal('M0-62 14-44 8-28', 9, COK)}
    <path d="M-14-104h24l6 44h-32Z" fill="${baju}" ${garis}/><circle cx="-2" cy="-118" r="14" fill="${KULIT}" ${garis}/><path d="M-17-122q15-20 31 0l-2 6h-28Z" fill="${MARUN}" ${garis}/>
    ${tebal('M2-94 22-100 28-118', 7, KULIT)}<path d="M-34-142 82-96" stroke="${COK}" stroke-width="4.500" stroke-linecap="round"/></g>`;

  const gadang = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${ulang(8, i => `<path d="M${-112 + i * 32} -26V0" stroke="${G}" stroke-width="8"/>`)}
    <path d="M-132-92h264l-12 68h-240Z" fill="${TERA}" ${garis}/>
    <path d="M-132-92h264l-3 14h-258Z" fill="${EMAS}" ${garis}/>
    ${ulang(8, i => i === 3 || i === 4 ? '' : `<rect x="${-112 + i * 29}" y="-68" width="18" height="30" rx="2" fill="${NAVY}" stroke="${EMAS}" stroke-width="2.500"/>`)}
    <path d="M-18-24v-48h36v48Z" fill="${COK}" ${garis}/>
    <path d="M-176-172Q-138-96-92-120-66-132-58-160-34-112 0-112T58-160Q66-132 92-120 138-96 176-172 166-100 134-90H-134Q-166-100-176-172Z" fill="#33251f" ${garis}/>
    <path d="M-44-96Q-18-120-8-150 4-130 0-128 12-134 18-150 24-116 46-96Z" fill="#4a352b" ${garis}/>
    <path d="M-134-90H134" stroke="${EMAS}" stroke-width="5"/>
    <path d="M-176-172v-12M176-172v-12M-58-160v-12M58-160v-12" stroke="${EMAS}" stroke-width="4" stroke-linecap="round"/></g>`;

  const tongkonan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${ulang(5, i => `<path d="M${-68 + i * 34} -30V0" stroke="${G}" stroke-width="9"/>`)}
    <path d="M-80-98H80l-6 70H-74Z" fill="${MARUN}" ${garis}/>
    ${ulang(4, i => ulang(2, j => `<g transform="translate(${-70 + i * 37} ${-90 + j * 31})"><rect width="29" height="25" fill="${G}"/><path d="M14.500 2 27 12.500 14.500 23 2 12.500Z" fill="${EMAS}"/><circle cx="14.500" cy="12.500" r="4" fill="${TERA}"/></g>`))}
    <path d="M-168-196Q-116-120 0-128T168-196Q150-112 96-92H-96Q-150-112-168-196Z" fill="#3b2a22" ${garis}/>
    <path d="M-150-158Q-96-100 0-108T150-158" fill="none" stroke="${EMAS}" stroke-width="4"/>
    <path d="M0-92V0" stroke="${COK}" stroke-width="11"/>${ulang(4, i => `<path d="M0 ${-74 + i * 18}q-24 2-27-15M0 ${-74 + i * 18}q24 2 27-15" fill="none" stroke="${PUTIH}" stroke-width="5" stroke-linecap="round"/>`)}</g>`;

  const A = {
    kebaya: () => latar('#f4dfc4', '#c99a6a') + bayang(200, 270, 120) +
      orang(150, 268, 1.28, { baju: '#b4325a', bawah: '#51291c', sanggul: true, ekstra: `<path d="M0-108v48" stroke="${EMAS2}" stroke-width="4"/><circle cx="0" cy="-92" r="4.500" fill="${EMAS}"/>` }) +
      orang(262, 268, 1.28, { baju: '#2f6f73', bawah: '#7a3f22', sanggul: true, ekstra: `<path d="M-18-110 20-62" stroke="${EMAS}" stroke-width="9"/>` }),
    'ulee-balang': () => latar('#e7d3b0', '#8fa583') + bayang(200, 270, 125) +
      orang(145, 268, 1.28, { baju: '#241a22', bawah: MARUN, tutup: `<path d="M-22-155l6-34h32l6 34Z" fill="${MARUN}" ${garis}/><path d="M-18-168h36" stroke="${EMAS}" stroke-width="5"/><path d="M-16-180h32" stroke="${DAUN}" stroke-width="5"/><circle cy="-193" r="5" fill="${EMAS}" ${garis}/>`, ekstra: `<path d="M-24-66h50" stroke="${EMAS}" stroke-width="8"/><path d="M6-72l16-14" stroke="${EMAS2}" stroke-width="6" stroke-linecap="round"/>` }) +
      orang(262, 268, 1.28, { baju: '#a5262f', bawah: '#241a22', sanggul: true, tutup: ulang(5, i => `<circle cx="${-20 + i * 10}" cy="${-163 - (i === 2 ? 8 : i % 2 ? 5 : 0)}" r="5" fill="${EMAS}" ${garis}/>`), ekstra: `<path d="M-14-108Q0-72 14-108" fill="none" stroke="${EMAS}" stroke-width="5"/>` }),
    'baju-bodo': () => latar('#f7dccd', '#c4885f') + bayang(200, 270, 130) +
      [[135, '#d6457f', '#2f5d50'], [265, '#e08a1e', '#6d2c63']].map(([x, b, s]) => orang(x, 268, 1.3, { bentuk: 'bodo', baju: b, bawah: s, sanggul: true, tutup: `<path d="M-20-158q20-20 40 0" fill="none" stroke="${EMAS}" stroke-width="5"/>`, ekstra: `<path d="M-16-110Q0-76 16-110M-22-110Q0-60 22-110" fill="none" stroke="${EMAS}" stroke-width="3.500"/><path d="M-12-58v50M10-58v50M-28-34h56" stroke="${EMAS2}" stroke-width="1.500"/>`, kiri: 'M-34-104Q-46-80-36-62', kanan: 'M34-104Q46-80 36-62' })).join(''),
    'king-baba': () => latar('#dfe3c8', '#5f7f56') + bayang(200, 270, 90) +
      orang(200, 268, 1.4, { bentuk: 'rompi', baju: '#9a6a3d', bawah: '#8a2f24', tutup: `${[-28, 0, 28].map(a => `<g transform="rotate(${a} 0 -150)"><path d="M0-166q-9-24 0-44 9 20 0 44Z" fill="${PUTIH}" ${garis}/><path d="M0-192q-5-8 0-18 5 10 0 18Z" fill="${G}"/></g>`).join('')}<path d="M-25-153h50v10h-50Z" fill="${MARUN}" ${garis}/>`, ekstra: `${ulang(3, i => `<path d="m-17 ${-100 + i * 16} 5 5-5 5-5-5ZM17 ${-100 + i * 16}l5 5-5 5-5-5Z" fill="${EMAS}"/>`)}<path d="M-11-112 0-92l11-20" fill="none" stroke="${PUTIH}" stroke-width="4" stroke-dasharray="2 5" stroke-linecap="round"/>`, kiri: 'M-20-105Q-46-92-46-66', kanan: 'M20-105Q46-92 46-66' }),

    saman: () => latar('#f0d9b5', '', { matahari: false }) + `<path d="M0 218h400v82H0Z" fill="${MARUN}"/>${M().songket(0, 218, 400, '#5e1a26')}` +
      [62, 131, 200, 269, 338].map((x, i) => orang(x, 266 + (i % 2) * 4, .98, { baju: '#201a24', bawah: i % 2 ? '#a5262f' : DAUN, tutup: `<path d="M-26-148q26-24 52 0l-4 6q-22-12-44 0Z" fill="${i % 2 ? EMAS : TERA}" ${garis}/>`, ekstra: `<path d="M-18-106 0-74l18-32" fill="none" stroke="${EMAS}" stroke-width="5"/><path d="M-22-68h44" stroke="${TERA}" stroke-width="5"/>`, kiri: i % 2 ? 'M-20-104Q-44-112-38-142' : 'M-20-104Q-34-76-8-76', kanan: i % 2 ? 'M20-104Q44-112 38-142' : 'M20-104Q34-76 8-76' })).join(''),
    pendet: () => latar('#f6d7bd', '#b9774f') + `<g fill="${COK}" opacity=".5"><path d="M30 255V110l14-14 8-30 8 30 14 14v145ZM370 255V130l-14-14-8-30-8 30-14 14v125Z"/></g>` + bayang(200, 272, 90) +
      orang(200, 270, 1.35, { baju: EMAS, bawah: '#1f6b62', sanggul: true, tutup: `${ulang(7, i => `<circle cx="${-24 + i * 8}" cy="${-160 - Math.sin(i / 6 * Math.PI) * 12}" r="6" fill="${i % 2 ? '#fff' : '#f08aa0'}" ${garis}/>`)}`, ekstra: `<path d="M-20-100h40M-24-64h48" stroke="${MARUN}" stroke-width="9"/><path d="M-6-60 -14-8" stroke="#d6457f" stroke-width="10"/>`, kiri: 'M-20-104Q-56-98-62-124', kanan: 'M20-104Q50-70 62-98' }) +
      `<g transform="translate(284 136)"><path d="M-26 0h52q-4 22-26 22T-26 0Z" fill="#b9b9c4" ${garis}/>${ulang(6, i => `<circle cx="${-20 + i * 8}" cy="${-5 - (i % 2) * 6}" r="7" fill="${['#e8566f', EMAS, '#fff'][i % 3]}" ${garis}/>`)}</g>` +
      ulang(9, i => `<ellipse cx="${60 + i * 36}" cy="${60 + (i * 53) % 150}" rx="5" ry="3" fill="${i % 2 ? '#e8566f' : PUTIH}" transform="rotate(${i * 40} ${60 + i * 36} ${60 + (i * 53) % 150})"/>`),
    piring: () => latar('#ecd2a8', '#9c5f3c') + gadang(200, 262, .5) + bayang(200, 274, 100) +
      orang(200, 272, 1.34, { baju: '#a5262f', bawah: '#241a22', tutup: `<path d="M-30-150Q-40-185-8-168 0-180 8-168 40-185 30-150Z" fill="${EMAS}" ${garis}/>`, ekstra: `<path d="M-20-108 20-66" stroke="${EMAS}" stroke-width="9"/>`, kiri: 'M-20-104Q-56-92-66-120', kanan: 'M20-104Q58-112 60-146' }) +
      [[111, 105], [281, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="10" fill="${PUTIH}" ${garis}/><ellipse cx="${x}" cy="${y - 1}" rx="20" ry="5" fill="none" stroke="${NAVY}" stroke-width="2.500"/><path d="M${x - 44} ${y - 14}q8-10 20-12M${x + 24} ${y - 26}q14 2 20 12" fill="none" stroke="${PUTIH}" stroke-width="3" stroke-linecap="round"/>`).join(''),
    reog: () => latar('#f3d9a8', '#a8693f') + bayang(200, 274, 120) +
      `<g transform="translate(200 172)">${ulang(21, i => { const a = -112 + i * 11.2; return `<g transform="rotate(${a})"><path d="M0-40q-15-62 0-112 15 50 0 112Z" fill="${DAUN}" ${garis}/><ellipse cy="-124" rx="9" ry="14" fill="${EMAS}"/><ellipse cy="-122" rx="5.500" ry="9" fill="${NAVY}"/><ellipse cy="-120" rx="2.500" ry="4" fill="#4fc0b0"/></g>`; })}
      <circle r="56" fill="${MARUN}" ${garis}/>
      <path d="M-52-18-64-54-26-44q26-14 52 0l38-10-12 36q18 26 0 52-20 30-52 30t-52-30q-18-26 0-52Z" fill="#e99a2c" ${garis}/>
      <path d="M-38-30q10 6 16 2M38-30q-10 6-16 2M-46 2h16M46 2H30M0-44v18" stroke="${G}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="-20" cy="-10" r="11" fill="${PUTIH}" ${garis}/><circle cx="20" cy="-10" r="11" fill="${PUTIH}" ${garis}/><circle cx="-20" cy="-9" r="5" fill="${G}"/><circle cx="20" cy="-9" r="5" fill="${G}"/>
      <path d="m-11 8h22L0 20Z" fill="${G}"/><path d="M-32 28q32-12 64 0-4 34-32 34t-32-34Z" fill="#8d1f1f" ${garis}/><path d="m-26 28 6 14 8-16M26 28l-6 14-8-16" fill="${PUTIH}" ${garis}/></g>` +
      `<path d="M168 236h64l12 38h-88Z" fill="#241a22" ${garis}/><path d="M162 254h76" stroke="${TERA}" stroke-width="7"/>`,

    'rumah-gadang': () => latar('#cfe0e0', '#7e9c62') + `<path d="m-20 250 110-110 90 110ZM250 250l90-90 90 90Z" fill="#8fb0a8"/>` + bayang(200, 260, 170) + gadang(200, 258, 1),
    tongkonan: () => latar('#f2ddc2', '#7f9a5c') + `<path d="m-20 255 130-95 110 95ZM220 255l120-110 90 110Z" fill="#a9b996"/>` + bayang(200, 264, 130) + tongkonan(200, 262, 1.04),
    joglo: () => latar('#f5e2c0', '#b58a5c') + bayang(200, 264, 170) +
      `<path d="M42 240h316v18H42Z" fill="#9d8a7a" ${garis}/><path d="M24 258h352v12H24Z" fill="#827063" ${garis}/>
      <path d="M92 158h216v82H92Z" fill="${COK}" ${garis}/><path d="M172 176h56v64h-56Z" fill="#3b2013" ${garis}/><path d="M200 176v64" stroke="${EMAS}" stroke-width="2.500"/>
      ${[66, 110, 150, 242, 282, 326].map(x => `<path d="M${x} 154h10v86h-10Z" fill="#8a5330" ${garis}/><path d="M${x - 2} 232h14v9h-14Z" fill="${EMAS}" ${garis}/>`).join('')}
      <path d="M26 160 98 118h204l72 42Z" fill="#a8482a" ${garis}/><path d="M104 118l42-62h108l42 62Z" fill="#8e3a1c" ${garis}/><path d="M146 56q54 12 108 0" fill="none" ${garis}/>
      <path d="M142 54h116v8H142Z" fill="${G}"/><path d="M142 56q-14-6-12-18 6 10 18 10ZM258 56q14-6 12-18-6 10-18 10Z" fill="${EMAS}" ${garis}/>
      ${ulang(10, i => `<path d="M${116 + i * 19} 66${i < 5 ? 'l-22 50' : 'l22 50'}" stroke="#b95b37" stroke-width="2" opacity=".7"/>`)}
      <path d="M26 160h348" stroke="${EMAS}" stroke-width="4"/>`,
    honai: () => latar('#d5e5de', '#6f8f55') + `<path d="m-30 250 130-150 120 150ZM180 250l140-170 120 170Z" fill="#8aa89c"/>` +
      [[286, 244, .62], [158, 262, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${bayang(0, 2, 110)}<path d="M-76-64h152l-4 64H-72Z" fill="#8a5a34" ${garis}/>${ulang(9, i => `<path d="M${-64 + i * 16} -62v60" stroke="#5b371e" stroke-width="3"/>`)}<path d="M-20 0v-34a20 20 0 0 1 40 0V0Z" fill="#27160d" ${garis}/><path d="M-108-58C-104-122-60-164 0-166s104 42 108 108q-14 12-27 0-13 13-27 0-13 13-27 0-13 13-27 0-13 13-27 0-13 13-27 0-13 12-27 0Z" fill="#c49a52" ${garis}/>${ulang(13, i => `<path d="M0-162Q${(i - 6) * 16}-120 ${(i - 6) * 17}-66" fill="none" stroke="#8d682f" stroke-width="2.500"/>`)}<path d="M-6-164q6-18 12 0" fill="#c49a52" ${garis}/></g>`).join(''),

    angklung: () => latar('#f4e3bd', '#a97c4f', { matahari: false }) + bayang(200, 268, 150) +
      `${ulang(6, i => { const x = 78 + i * 49, h = 150 - i * 17; return `<g><rect x="${x - 15}" y="${222 - h}" width="17" height="${h}" rx="8" fill="#d9ad5f" ${garis}/><path d="M${x - 15} ${222 - h + 18}q9 6 17-14v14Z" fill="#8a6331"/><rect x="${x + 5}" y="${222 - h * .66}" width="13" height="${h * .66}" rx="6" fill="#e7c47c" ${garis}/><path d="M${x - 15} ${190}h17M${x + 5} 204h13" stroke="#8a6331" stroke-width="3"/><path d="M${x - 6} ${222 - h}V52" stroke="#8a6331" stroke-width="4"/></g>`; })}
      <path d="M46 52h312M46 232h312M56 36v232M348 36v232" stroke="${G}" stroke-width="14" stroke-linecap="round"/><path d="M46 52h312M46 232h312M56 36v232M348 36v232" stroke="#b6813f" stroke-width="9" stroke-linecap="round"/>
      ${[52, 232].map(y => [56, 348].map(x => `<circle cx="${x}" cy="${y}" r="9" fill="${MARUN}" ${garis}/>`).join('')).join('')}`,
    sasando: () => latar('#f3d8bd', '#9b6a48') + bayang(200, 272, 100) +
      `<g transform="translate(200 150)">${ulang(19, i => { const a = -117 + i * 13; return `<path transform="rotate(${a})" d="M0 0-22-128q22 18 44 0Z" fill="${i % 2 ? '#c9a052' : '#ddb96a'}" ${garis}/>`; })}
      <path d="M-96 20Q-70 108 0 108T96 20Q40 70 0 68T-96 20Z" fill="#c49445" ${garis}/>
      <rect x="-24" y="-96" width="48" height="206" rx="12" fill="#9a672f" ${garis}/>
      ${ulang(9, i => `<path d="M${-32 + i * 8} -66 ${-18 + i * 4.500} 84" stroke="${PUTIH}" stroke-width="1.600"/><circle cx="${-18 + i * 4.500}" cy="${40 + (i % 3) * 13}" r="3.500" fill="${EMAS2}" ${garis}/>`)}
      <path d="M-30-82h60M-30 90h60" stroke="${MARUN}" stroke-width="9" stroke-linecap="round"/></g>`,
    gamelan: () => latar('#7e2433', '#4d2018', { matahari: false, motif: EMAS2, opasitas: .16 }) +
      `<path d="M42 252V62q74-36 148 0v190" fill="none" stroke="${G}" stroke-width="18"/><path d="M42 252V62q74-36 148 0v190" fill="none" stroke="#b6702f" stroke-width="12"/>
      <path d="M88 62v34M144 62v34" stroke="${EMAS2}" stroke-width="3"/><circle cx="116" cy="148" r="63" fill="#c88f2f" ${garis}/><circle cx="116" cy="148" r="46" fill="${EMAS}" ${garis}/><circle cx="116" cy="148" r="17" fill="${EMAS2}" ${garis}/>
      <path d="M208 210h176l-14 42H222Z" fill="#a85c2a" ${garis}/>${ulang(6, i => `<rect x="${216 + i * 27}" y="${168 + i * 3}" width="21" height="${50 - i * 4}" rx="4" fill="${EMAS}" ${garis}/><circle cx="${226.5 + i * 27}" cy="${177 + i * 3}" r="2.500" fill="${G}"/>`)}
      ${ulang(3, i => `<g transform="translate(${236 + i * 62} 120)"><path d="M-28 20q0-32 28-32t28 32q-28 14-56 0Z" fill="#d9a33c" ${garis}/><ellipse cy="-14" rx="10" ry="7" fill="${EMAS2}" ${garis}/></g>`)}
      <path d="M214 142h172" stroke="#b6702f" stroke-width="9" stroke-linecap="round"/><path d="m262 64 70 44" stroke="${EMAS2}" stroke-width="6" stroke-linecap="round"/><circle cx="262" cy="64" r="13" fill="${TERA}" ${garis}/>`,
    tifa: () => latar('#e9cfa8', '#7d8f52') + [[262, 262, .78, TERA], [158, 270, 1.08, MARUN]].map(([x, y, s, w]) => `<g transform="translate(${x} ${y}) scale(${s})">${bayang(0, 0, 66)}<path d="M-50-208q22 76 8 108-8 24-8 100 50 18 100 0 0-76-8-100-14-32 8-108Z" fill="#8a512b" ${garis}/><ellipse cy="-208" rx="50" ry="15" fill="#eaddc0" ${garis}/>${ulang(5, i => `<path d="M${-45 + i * 18} -196l9 30 9-30" fill="none" stroke="${EMAS2}" stroke-width="2.500"/>`)}<path d="M-43-166q43 15 86 0v18q-43 15-86 0Z" fill="${w}" ${garis}/><path d="M-47-56q47 18 94 0v22q-47 18-94 0Z" fill="${G}"/>${ulang(6, i => `<path d="m${-40 + i * 15} ${-42 + Math.sin(i / 5 * 3.14) * 7} 7-9 8 9" fill="none" stroke="${PUTIH}" stroke-width="3"/>`)}</g>`).join(''),
    kolintang: () => latar('#dbe6e2', '#9c744f') + bayang(200, 268, 170) +
      `<path d="M62 190 48 266M338 190l14 76M70 232h260" stroke="${G}" stroke-width="11" stroke-linecap="round"/>
      <path d="M34 132h332l-22 66H56Z" fill="${COK}" ${garis}/>${ulang(12, i => { const x = 48 + i * 26; const h = 108 - i * 4.4; return `<rect x="${x}" y="${164 - h / 2}" width="20" height="${h}" rx="5" fill="${i % 2 ? '#d99c5b' : '#e6b272'}" ${garis}/><circle cx="${x + 10}" cy="${172 - h / 2}" r="2.500" fill="${G}"/><circle cx="${x + 10}" cy="${156 + h / 2}" r="2.500" fill="${G}"/>`; })}
      ${[[96, 62, 146, 118, TERA], [212, 36, 218, 112, NAVY], [316, 66, 274, 128, DAUN]].map(([a, b, c, d, w]) => `<path d="M${a} ${b} ${c} ${d}" stroke="${G}" stroke-width="6" stroke-linecap="round"/><circle cx="${c}" cy="${d}" r="12" fill="${w}" ${garis}/>`).join('')}`,

    rendang: () => piring(daunPisang(122, 130, 24, 1.2) + daunPisang(280, 192, 18) + [[166, 140, -14], [224, 130, 18], [196, 178, 4], [250, 164, -22], [146, 180, 26]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-34-12q10-18 38-13t30 22-18 24-42 0-8-33Z" fill="#5a2b16" ${garis}/><path d="M-20-8q16-8 32 0M-18 8q12 6 26 1" fill="none" stroke="#8e4a24" stroke-width="4" stroke-linecap="round"/><circle cx="10" cy="-5" r="2.500" fill="#c9803c"/></g>`).join('') + cabai(205, 108, -16) + cabai(262, 136, 40) + cabai(152, 214, 12)),
    gudeg: () => piring(daunPisang(200, 160, -8, 2.3) + `<path d="M118 150q4-40 48-36t40 34-30 36-58-34Z" fill="#8a4a22" ${garis}/>${ulang(10, i => `<path d="m${132 + (i * 23) % 64} ${132 + (i * 17) % 40} 14 6" stroke="#b9703a" stroke-width="4" stroke-linecap="round"/>`)}
      <ellipse cx="252" cy="134" rx="27" ry="33" fill="#a8642f" transform="rotate(30 252 134)" ${garis}/><ellipse cx="244" cy="122" rx="7" ry="10" fill="#c98a50" transform="rotate(30 244 122)"/>
      <path d="M214 180q8-28 40-16l34 24-12 18-24-6q-34 6-38-20Z" fill="#d99a4a" ${garis}/>
      ${ulang(7, i => `<path d="M${150 + (i % 4) * 22} ${190 + Math.floor(i / 4) * 16}q8-12 18-2t-6 14Z" fill="#c4452a" ${garis}/>`)}` + cabai(190, 108, -8), '#6f3f27'),
    papeda: () => piring(`<ellipse cx="163" cy="158" rx="72" ry="55" fill="#d9cdbb" ${garis}/><path d="M104 160q-8-34 34-42 20-18 46-2 38 4 36 38-6 38-58 36t-58-30Z" fill="#f4f1ea" ${garis}/><path d="M126 148q18-20 40-8M150 176q28 10 44-16" fill="none" stroke="#cfd6d6" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="276" cy="168" rx="52" ry="42" fill="#e3a823" ${garis}/><path d="M246 168q26-30 54-8l18-14v38l-18-14q-28 22-54-2Z" fill="#b9bfb4" ${garis}/><circle cx="258" cy="164" r="3" fill="${G}"/>${daunPisang(292, 142, -30, .36)}
      <path d="M92 78 150 138M108 70l52 62" stroke="${G}" stroke-width="9" stroke-linecap="round"/><path d="M92 78 150 138M108 70l52 62" stroke="#b6813f" stroke-width="5" stroke-linecap="round"/>` + cabai(300, 190, 24), '#36503f'),
    coto: () => piring(`<circle cx="170" cy="160" r="76" fill="#b4502c" ${garis}/><circle cx="170" cy="157" r="60" fill="#8b5526" ${garis}/>${ulang(8, i => `<rect x="${134 + (i * 31) % 64}" y="${124 + (i * 23) % 56}" width="17" height="14" rx="5" fill="#5d321c" transform="rotate(${i * 33} ${142 + (i * 31) % 64} ${131 + (i * 23) % 56})"/>`)}${ulang(14, i => `<circle cx="${132 + (i * 41) % 80}" cy="${118 + (i * 29) % 76}" r="3" fill="${i % 3 ? '#7da454' : EMAS2}"/>`)}
      ${[[268, 132, 20], [282, 188, -16]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-23" y="-23" width="46" height="46" rx="7" fill="#c5b45c" ${garis}/><path d="M-23-6 6-23M-23 14 23-14M-8 23l31-18M-23-14 14 23M-6-23l29 30" stroke="#7d7a34" stroke-width="3"/></g>`).join('')}
      <path d="M214 214 190 178" stroke="${PUTIH}" stroke-width="11" stroke-linecap="round"/>`, '#5b3526'),

    megamendung: () => `<rect width="400" height="300" fill="#e9d9bd"/>` + kain('#a82d2a', ulang(4, r => ulang(4, c => M().awan(62 + c * 108 + (r % 2) * 54, 56 + r * 66, .78, ['#14213f', '#23407a', '#4a6fb0', '#8fb0dc', '#e9f1fb']))), NAVY),
    ulos: () => `<rect width="400" height="300" fill="#e7d6bb"/>` + kain('#6e1c26', [[52, 20, '#1c1418'], [78, 5, PUTIH], [90, 12, '#1c1418'], [112, 3, EMAS], [136, 30, '#8f2733'], [174, 4, PUTIH], [188, 24, '#1c1418'], [222, 4, PUTIH], [244, 30, '#8f2733'], [284, 3, EMAS], [298, 12, '#1c1418'], [318, 5, PUTIH], [328, 20, '#1c1418']].map(([x, w, c]) => `<rect x="${x}" y="20" width="${w}" height="260" fill="${c}"/>`).join('') + [151, 259, 200].map(x => ulang(13, i => `<path d="m${x} ${36 + i * 19} 9 8-9 8-9-8Z" fill="${PUTIH}"/><circle cx="${x}" cy="${44 + i * 19}" r="2.500" fill="#1c1418"/>`)).join('') + `<rect y="44" x="40" width="320" height="7" fill="${PUTIH}"/><rect y="240" x="40" width="320" height="7" fill="${PUTIH}"/>`, PUTIH),
    songket: () => `<rect width="400" height="300" fill="#ead9bb"/>` + kain('#8c1f33', ulang(5, r => ulang(7, c => { const x = 64 + c * 46, y = 52 + r * 34; return `<path d="m${x} ${y} 12 12-12 12-12-12Z" fill="none" stroke="${EMAS}" stroke-width="3"/><circle cx="${x}" cy="${y + 12}" r="3.500" fill="${EMAS2}"/><circle cx="${x + 23}" cy="${y + 29}" r="2.500" fill="${EMAS}"/>`; })) + M().songket(40, 24, 320, '#5e1423', 1.1) + M().songket(40, 218, 320, '#5e1423', 1.7)),
    'tenun-sumba': () => `<rect width="400" height="300" fill="#ecdcc0"/>` + kain('#1f2c4d', [34, 106, 194, 232].map((y, i) => `<rect x="40" y="${y}" width="320" height="${i === 1 ? 82 : 8}" fill="${i === 1 ? '#7e2e22' : PUTIH}"/>`).join('') + ulang(4, i => { const x = 92 + i * 74; return `<g transform="translate(${x} 148)" fill="none" stroke="${PUTIH}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-22-6h32l8-20 12 6M-22-6l-6 28M-12-6l2 28M2-6l-2 28M10-6l10 28M-22-6l-10-12M-6-8v-18"/><circle cx="-6" cy="-32" r="4" fill="${PUTIH}"/></g>`; }) + [78, 214].map(y => ulang(13, i => `<path d="m${56 + i * 25} ${y - 14} 11 13-11 13-11-13Z" fill="${EMAS2}" opacity=".85"/><circle cx="${56 + i * 25}" cy="${y - 1}" r="3.500" fill="#7e2e22"/>`)).join(''), '#7e2e22'),
    kawung: () => `<rect width="400" height="300" fill="#d9c29c"/>` + kain('#4a2a18', M().kawung(40, 20, 320, 260, '#f3d9a4', 1, 62), '#4a2a18'),

    ngaben: () => latar('#f6cfae', '#8f8a52', { mx: 78, my: 90 }) + bayang(236, 270, 90) +
      `<path d="M196 270h84l-8-52h-68Z" fill="${MARUN}" ${garis}/>${ulang(6, i => { const w = 100 - i * 12, y = 198 - i * 29; return `<rect x="${238 - w * .26}" y="${y}" width="${w * .52}" height="22" fill="${EMAS}" ${garis}/><path d="M${238 - w / 2} ${y + 4}Q238 ${y - 20} ${238 + w / 2} ${y + 4}Q238 ${y - 4} ${238 - w / 2} ${y + 4}Z" fill="#2f241f" ${garis}/>`; })}<path d="M238 34v-16" stroke="${EMAS}" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(102 246)"><path d="M-48-4v26M-22-4v26M20-4v26M44-4v26" stroke="${G}" stroke-width="11" stroke-linecap="round"/><path d="M-58-40q4-22 46-16t40-8q8-30 34-24t18 28-20 22q-8 44-58 42T-58-40Z" fill="#241a1c" ${garis}/><path d="M42-86q-20-10-16-26 4 14 24 16M68-88q22-6 22-24-8 14-28 14" fill="${EMAS}" ${garis}/><circle cx="58" cy="-66" r="4" fill="${EMAS2}"/><path d="M-30-46h46l-8 40h-30Z" fill="${EMAS}" ${garis}/><path d="M-26-30h38" stroke="${MARUN}" stroke-width="5"/></g>`,
    'rambu-solo': () => latar('#ead0b0', '#8d9558') + tongkonan(262, 242, .66) +
      `${[40, 84].map((x, i) => `<path d="M${x} 262V50" stroke="${COK}" stroke-width="5"/><path d="M${x} ${52 + i * 16}h30l-8 40 8 40-30-10Z" fill="${i ? '#201a1c' : '#a5262f'}" ${garis}/>`).join('')}
      <g transform="translate(160 262)">${bayang(0, 4, 80)}<path d="M-46-14v18M-20-14v18M24-14v18M48-14v18" stroke="${G}" stroke-width="13" stroke-linecap="round"/><path d="M-62-48q10-28 52-24t60 6q22 4 18 30t-40 34q-60 8-82-6t-8-40Z" fill="#3c3438" ${garis}/><path d="M34-72q-6 40 20 56t40-12-4-48Z" fill="#4a4045" ${garis}/><path d="M40-66Q-2-70 4-106q10 26 44 24M82-72q40-2 36-42-8 28-40 26" fill="${EMAS2}" ${garis}/><circle cx="54" cy="-52" r="3.500" fill="${PUTIH}"/><circle cx="76" cy="-54" r="3.500" fill="${PUTIH}"/><ellipse cx="72" cy="-24" rx="19" ry="12" fill="#6b5a5c" ${garis}/></g>`,
    pasola: () => latar('#f5d9a4', '#b9964c', { mx: 200, my: 80 }) + `<path d="M0 246q60-60 150-30 90-50 250 10v30H0Z" fill="#c9ab5e"/>` + bayang(115, 264, 80) + bayang(295, 258, 70) + kuda(112, 250, .94, '#6b3d26', '#c4452a') + `<g transform="translate(590 0) scale(-1 1)">${kuda(292, 246, .82, '#d8cbb8', NAVY)}</g>`,
    sekaten: () => latar('#f4ddb4', '#b07b4c', { matahari: false }) + `<path d="M24 232V132l62-40 62 40v100ZM252 232V132l62-40 62 40v100Z" fill="#c9a27a" opacity=".6"/>` + bayang(200, 270, 120) +
      `<path d="M138 232h124l-14 34h-96Z" fill="${MARUN}" ${garis}/><path d="M142 244h116" stroke="${EMAS}" stroke-width="5"/>
      <path d="M200 36 272 232H128Z" fill="#7d9a45" ${garis}/>${ulang(7, r => ulang(r + 2, c => { const y = 68 + r * 25, w = (y - 36) * .72, x = 200 - w / 2 + c * (w / (r + 1)); return `<circle cx="${x}" cy="${y}" r="8" fill="${[('#c4452a'), EMAS, PUTIH, '#4f7a36'][(r + c) % 4]}" ${garis}/>`; }))}
      <path d="M200 36V18" stroke="${COK}" stroke-width="5"/><circle cx="200" cy="18" r="8" fill="${TERA}" ${garis}/>
      ${[[70, EMAS], [330, EMAS]].map(([x, w]) => `<path d="M${x} 262V140" stroke="${COK}" stroke-width="5"/><path d="M${x - 40} 150q40-48 80 0Z" fill="${w}" ${garis}/><path d="M${x - 40} 150h80" stroke="${DAUN}" stroke-width="6" stroke-dasharray="4 5"/>`).join('')}`,
    tabuik: () => latar('#bfd9e0', '', { warnaMatahari: '#fbe6a8' }) + `<path d="M0 214q50-14 100 0t100 0 100 0 100 0v50H0Z" fill="#3d7f95"/><path d="M0 250q100-14 200 0t200-2v52H0Z" fill="#e2c58e"/>
      <path d="M200 268V54" stroke="${COK}" stroke-width="9"/>
      ${[[40, 44, MARUN], [70, 66, EMAS], [100, 50, DAUN]].map(([y, w, c]) => `<path d="M200 ${y - 22} ${200 + w / 2 + 12} ${y + 8}H${188 - w / 2}Z" fill="${c}" ${garis}/><rect x="${200 - w / 2}" y="${y + 8}" width="${w}" height="20" fill="${PUTIH}" ${garis}/>`).join('')}
      <path d="M144 134h112l-12 40h-88Z" fill="#a5262f" ${garis}/>${[-1, 1].map(k => `<g transform="translate(200 156) scale(${k} 1)"><path d="M40-4q56-48 82-30-24 4-24 18 18-2 24 4-26 6-28 18 14 0 16 8-34 14-70-2Z" fill="${EMAS}" ${garis}/></g>`).join('')}
      <ellipse cx="200" cy="196" rx="52" ry="24" fill="#2d2a3a" ${garis}/><path d="M166 212v36M234 212v36" stroke="${G}" stroke-width="14" stroke-linecap="round"/><circle cx="200" cy="146" r="13" fill="${KULIT}" ${garis}/>
      <path d="M152 254h96v16h-96Z" fill="${EMAS}" ${garis}/><circle cx="200" cy="14" r="7" fill="${EMAS}" ${garis}/>`,

    panggung: () => latar('#cfe0e0', '', { matahari: true, mx: 200, my: 110, warnaMatahari: '#f6cf7a' }) + `<path d="m-20 240 110-100 90 100ZM240 240l90-90 90 90Z" fill="#8fb0a8"/>` + gadang(104, 238, .46) + tongkonan(306, 238, .42) + `<path d="M0 232q100-18 200-4t200-6v78H0Z" fill="${TERA}"/>` + M().awan(70, 56, .7) + M().awan(336, 44, .6) + M().songket(0, 274, 400),
    duo: () => A.panggung() + ['dara', 'daru'].map((n, i) => { const x = 62 + i * 126; return bayang(x + 75, 270, 56) + (DRN.data.situs.maskot[n] ? `<image href="${DRN.data.situs.maskot[n]}" x="${x}" y="48" width="150" height="225"/>` : `<g transform="translate(${x} 48) scale(.75)">${DRN.maskotIsi(n, i ? 'tunjuk' : 'lambai')}</g>`); }).join(''),
    komunitas: () => latar('#f2dcba', '#a8744c') + M().awan(66, 64, .8) +
      [['#2f6f73', 70], ['#b4325a', 156], [NAVY, 244], [TERA, 330]].map(([c, x], i) => orang(x, 268, .98 + (i % 2) * .08, { baju: c, sanggul: i % 2 === 1, kiri: 'M-20-104Q-44-110-40-142', kanan: i === 3 ? 'M20-105Q38-82 34-60' : 'M20-104Q34-84 42-92' })).join(''),
    digital: () => latar('#1d2d50', '', { motif: EMAS2, matahari: false }) + M().awan(70, 70, .9) + M().awan(340, 238, 1.1) +
      `<rect x="136" y="28" width="128" height="244" rx="22" fill="${G}"/><rect x="144" y="40" width="112" height="220" rx="12" fill="${PUTIH}"/>${M().songket(144, 54, 112)}<rect x="154" y="90" width="92" height="68" rx="9" fill="${TERA}"/><path d="m190 108 28 16-28 16Z" fill="${PUTIH}"/><path d="M154 172h92M154 186h66" stroke="${COK}" stroke-width="6" stroke-linecap="round"/><rect x="154" y="202" width="42" height="40" rx="8" fill="${EMAS}"/><rect x="204" y="202" width="42" height="40" rx="8" fill="${DAUN}"/>
      <circle cx="96" cy="170" r="30" fill="${TERA}"/><path d="M96 184c-22-13-14-34 0-22 14-12 22 9 0 22Z" fill="${PUTIH}"/><circle cx="308" cy="108" r="30" fill="${EMAS}"/><path d="M293 96h30v20h-16l-10 9v-9h-4Z" fill="${NAVY}"/>`
  };

  DRN.art = (kunci, label = '') => {
    const f = A[kunci] || A.komunitas;
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="Ilustrasi ${DRN.esc(label)}"` : 'aria-hidden="true"'}>${f()}</svg>`;
  };
  DRN.gambar = item => item.foto ? `<img src="${item.foto}" alt="${DRN.esc(item.nama || item.judul)}" loading="lazy" decoding="async" data-sv="${DRN.esc(item.gambar || item.id)}">` : DRN.art(item.gambar || item.id, item.nama || item.judul);

  /* panggung utama di Beranda */
  DRN.panggung = () => {
    const tokoh = (nama, x) => DRN.data.situs.maskot[nama]
      ? `<image href="${DRN.data.situs.maskot[nama]}" x="${x}" y="208" width="200" height="300"/>`
      : `<g transform="translate(${x} 208)">${DRN.maskotIsi(nama, nama === 'dara' ? 'lambai' : 'tunjuk')}</g>`;
    return `<svg viewBox="0 0 600 540" role="img" aria-label="DARA dan DARU di antara rumah adat Nusantara dan awan megamendung">
      <path d="M30 540V270a270 262 0 0 1 540 0v270Z" fill="${NAVY}"/>
      ${(() => { const id = M().uid('lk'); return `<defs><clipPath id="${id}"><path d="M30 540V270a270 262 0 0 1 540 0v270Z"/></clipPath></defs><g clip-path="url(#${id})">${M().kawung(30, 0, 540, 540, EMAS2, .13, 52)}
      <circle cx="300" cy="222" r="128" fill="#f0b95c"/><circle cx="300" cy="222" r="156" fill="none" stroke="#f0b95c" stroke-width="2" stroke-dasharray="3 12" stroke-linecap="round"/>
      <path d="M30 420 150 262l110 150 90-120 130 130 90-80v200H30Z" fill="#3f6a55"/>
      ${gadang(148, 424, .64)}${tongkonan(466, 424, .6)}
      <path d="M30 430q140-34 270-8t270-12v130H30Z" fill="#c4572f"/><path d="M30 478q150-24 280 0t260-8v70H30Z" fill="#a8432a"/>
      ${M().awan(92, 166, 1.15, [PUTIH, '#b9cbe6', '#6d8cc0', '#34507f'])}${M().awan(506, 108, .95, [PUTIH, '#b9cbe6', '#6d8cc0', '#34507f'])}${M().awan(300, 62, .7, [PUTIH, '#b9cbe6', '#6d8cc0'])}</g>`; })()}
      <ellipse cx="204" cy="501" rx="74" ry="10" fill="#000" opacity=".2"/><ellipse cx="398" cy="501" rx="74" ry="10" fill="#000" opacity=".2"/>
      ${tokoh('dara', 104)}${tokoh('daru', 298)}
      ${M().songket(30, 514, 540)}</svg>`;
  };

  DRN.logo = () => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="${TERA}"/>${[0, 90, 180, 270].map(a => `<ellipse cx="24" cy="13" rx="6.500" ry="11" fill="${a % 180 ? EMAS2 : PUTIH}" transform="rotate(${a + 45} 24 24)"/>`).join('')}<circle cx="24" cy="24" r="6" fill="${NAVY}"/><circle cx="24" cy="24" r="2.200" fill="${EMAS}"/></svg>`;
})();
