/* Motif Nusantara dalam SVG: kawung, megamendung, pucuk rebung. */
(() => {
  let n = 0;
  const uid = p => `${p}-${++n}`;

  const kawungIsi = (w, c, o = 1) => {
    const h = w / 2;
    return `<g fill="none" stroke="${c}" stroke-width="${w / 28}" opacity="${o}">
      <ellipse cx="${h / 2}" cy="${h / 2}" rx="${w * .3}" ry="${w * .13}" transform="rotate(45 ${h / 2} ${h / 2})"/>
      <ellipse cx="${h * 1.5}" cy="${h / 2}" rx="${w * .3}" ry="${w * .13}" transform="rotate(-45 ${h * 1.5} ${h / 2})"/>
      <ellipse cx="${h / 2}" cy="${h * 1.5}" rx="${w * .3}" ry="${w * .13}" transform="rotate(-45 ${h / 2} ${h * 1.5})"/>
      <ellipse cx="${h * 1.5}" cy="${h * 1.5}" rx="${w * .3}" ry="${w * .13}" transform="rotate(45 ${h * 1.5} ${h * 1.5})"/>
      <circle cx="${h}" cy="${h}" r="${w * .045}" fill="${c}"/></g>`;
  };

  const songketIsi = (a = '#e8b54a', b = '#f6dc96') => `
    <path d="M0 2h40M0 24h40" stroke="${a}" stroke-width="1.5"/>
    <path d="M2 22 20 5l18 17Z" fill="none" stroke="${a}" stroke-width="2"/>
    <path d="M9 22 20 11.500 31 22Z" fill="${a}"/>
    <path d="m20 15 4 4-4 3-4-3Z" fill="${b}"/>
    <circle cx="0" cy="9" r="2.200" fill="${b}"/><circle cx="40" cy="9" r="2.200" fill="${b}"/>`;

  const awanPath = 'M-60 18C-74 18-76-3-56-5-60-26-30-32-21-17-17-42 25-42 28-15 40-30 68-20 57-3 76-1 74 19 57 18 42 18 34 28 14 23 0 33-26 31-35 21-44 25-52 23-60 18Z';

  DRN.motif = {
    uid,
    /* awan megamendung berlapis */
    awan(x, y, s = 1, warna = ['#1d2d50', '#34507f', '#6d8cc0', '#b9cbe6', '#fffcf6']) {
      return `<g transform="translate(${x} ${y}) scale(${s})">${warna.map((c, i) => {
        const k = 1 - i * (.8 / warna.length);
        return `<path d="${awanPath}" fill="${c}" transform="translate(0 ${i * 1.6}) scale(${k})"/>`;
      }).join('')}</g>`;
    },
    kawung(x, y, w, h, c, o = .18, ukuran = 40) {
      const id = uid('kw');
      return `<defs><pattern id="${id}" width="${ukuran}" height="${ukuran}" patternUnits="userSpaceOnUse">${kawungIsi(ukuran, c)}</pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})" opacity="${o}"/>`;
    },
    songket(x, y, w, dasar = '#7e2433', skala = 1) {
      const id = uid('sk');
      return `<defs><pattern id="${id}" width="40" height="26" patternUnits="userSpaceOnUse" patternTransform="translate(${x} ${y}) scale(${skala})">${songketIsi()}</pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${26 * skala}" fill="${dasar}"/><rect x="${x}" y="${y}" width="${w}" height="${26 * skala}" fill="url(#${id})"/>`;
    },
    /* pasang motif sebagai latar CSS */
    pasangCSS() {
      const url = (w, h, isi) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${isi}</svg>`)}")`;
      const r = document.documentElement.style;
      r.setProperty('--motif-songket', url(40, 26, songketIsi()));
      r.setProperty('--motif-kawung-gelap', url(64, 64, kawungIsi(64, '#fffcf6', .07)));
      r.setProperty('--motif-kawung-terang', url(64, 64, kawungIsi(64, '#fffcf6', .13)));
    }
  };
})();
