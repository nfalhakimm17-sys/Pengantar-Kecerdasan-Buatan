#!/usr/bin/env python3
"""Gabungkan website menjadi satu berkas HTML mandiri (tanpa internet).
Jalankan:  python3 tools/build.py
Hasil   :  dist/daya-ragam-nusantara.html   (buka dengan klik dua kali)
           dist/pratinjau.html              (versi untuk halaman pratinjau online)
"""
import base64, mimetypes, pathlib, re

PROYEK = pathlib.Path(__file__).resolve().parent.parent
AKAR = PROYEK / 'public'
baca = lambda p: (AKAR / p).read_text(encoding='utf-8')

def data_uri(path, tipe=None):
    tipe = tipe or mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
    return f'data:{tipe};base64,' + base64.b64encode(path.read_bytes()).decode()

indeks = baca('index.html')
css = ''
for nama in re.findall(r'href="(css/[^"]+)"', indeks):
    css += baca(nama) + '\n'
css = re.sub(r"url\('\.\./(assets/fonts/[^']+)'\)", lambda m: f"url('{data_uri(AKAR / m[1], 'font/woff2')}')", css)

js = ''
for nama in re.findall(r'<script src="(js/[^"]+)"', indeks):
    js += baca(nama) + '\n'
# gambar yang dirujuk dari data (maskot, foto) ikut ditanam
def tanam(m):
    f = AKAR / m[2]
    return m[1] + (data_uri(f) if f.is_file() else m[2]) + m[1]
js = re.sub(r"(['\"])(assets/[^'\"]+\.(?:png|jpe?g|webp|svg))\1", tanam, js)
js = js.replace('</script', '<\\/script')

badan = re.search(r'<body>(.*?)<!-- Urutan', indeks, re.S)[1]
judul = '<title>Daya Ragam Nusantara</title>'
(PROYEK / 'dist').mkdir(exist_ok=True)
kepala = indeks.split('<link rel="stylesheet"')[0]
(PROYEK / 'dist/daya-ragam-nusantara.html').write_text(
    f'{kepala}<style>\n{css}</style>\n</head>\n<body>{badan}<script>\n{js}</script>\n</body>\n</html>\n', encoding='utf-8')
(PROYEK / 'dist/pratinjau.html').write_text(
    f'{judul}\n<meta name="claude:viewport-fit-sides" content="cover">\n<style>\n{css}</style>\n{badan}<script>window.DRN={{pages:{{}},data:{{}},pratinjau:true}};\n{js}</script>\n', encoding='utf-8')
for f in sorted((PROYEK / 'dist').iterdir()):
    print(f.name, round(f.stat().st_size / 1024), 'KB')
