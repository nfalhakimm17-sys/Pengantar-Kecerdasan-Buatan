DRN.menu = [['beranda', 'Beranda'], ['jelajah', 'Jelajah Budaya'], ['cerita', 'Cerita Daerah'], ['konten', 'Konten Digital'], ['komunitas', 'Komunitas'], ['tentang', 'Tentang Kami']];
DRN.logoLengkap = () => `<a class="logo" href="#beranda" aria-label="Daya Ragam Nusantara, ke Beranda">${DRN.logo()}<span class="logo-teks">DAYA RAGAM<small>NUSANTARA</small></span></a>`;

DRN.pasangNavbar = el => {
  el.innerHTML = `<div class="wadah nav-isi">${DRN.logoLengkap()}
    <nav aria-label="Menu utama"><ul class="menu" id="menu-utama">${DRN.menu.map(([id, n]) => `<li><a href="#${id}" data-menu="${id}">${n}</a></li>`).join('')}</ul></nav>
    <button class="ikon-btn" type="button" data-aksi="cari" aria-label="Cari di seluruh website">${DRN.ikon('cari')}</button>
    <button class="ikon-btn tombol-menu" type="button" aria-expanded="false" aria-controls="menu-utama" aria-label="Buka menu">${DRN.ikon('menu')}</button></div>`;
  const tombol = el.querySelector('.tombol-menu'), menu = el.querySelector('.menu');
  const atur = buka => {
    menu.classList.toggle('buka', buka);
    tombol.setAttribute('aria-expanded', buka);
    tombol.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
    tombol.innerHTML = DRN.ikon(buka ? 'tutup' : 'menu');
  };
  tombol.addEventListener('click', () => atur(!menu.classList.contains('buka')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) atur(false); });
  document.addEventListener('click', e => { if (!e.composedPath().includes(el)) atur(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('buka')) { atur(false); tombol.focus(); } });
  DRN.tutupMenu = () => atur(false);
};
DRN.tandaiMenu = id => document.querySelectorAll('[data-menu]').forEach(a => a.dataset.menu === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
