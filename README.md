# Muslim Berdedikasi 9 — Situs Informasi Acara

Situs statis (tanpa backend, tanpa form) untuk **Muslim Berdedikasi 9**, Festival Islam & Keluarga
di Komplek Lapangan Asrama Haji Medan, 23–27 Desember 2026.

Produksi: <https://www.muslimberdedikasi.com/>

## Struktur

```
index.html              Halaman utama (satu halaman, semua section)
privasi/index.html      Ketentuan Layanan & Kebijakan Privasi → diakses di /privasi/
ringkas/index.html      Tampilan Sederhana (huruf besar, untuk orang tua) → /ringkas/, isi dari data-*.js
assets/css/style.css    HASIL BUILD dari src/css (jangan diedit langsung) + style.css.map
assets/js/data-prod.js  Data konten produksi (jadwal, tenant, sponsor, dll.)
assets/js/data-dev.js   Data uji, aktif selain di muslimberdedikasi.com (menimpa data-prod.js)
assets/js/main.js       HASIL BUILD dari src/js (jangan diedit langsung) + main.js.map
assets/js/privasi.js    Penanda tombol navigasi di halaman Ketentuan & Privasi (tidak dibundel)
assets/js/ringkas.js    Isi & ukuran huruf halaman Tampilan Sederhana (tidak dibundel)
assets/js/akhir.js      Modal hari terakhir & penutup acara, di index & ringkas (tidak dibundel)
src/css/                Sumber CSS per bagian, entry: src/css/main.css
  base/                 Token :root, reset, noise, kursor, tipografi, util kecil
  components/           Preloader, tombol, nav, menu bagikan, tombol mengambang, toast
  sections/             Satu file per section halaman (hero, jadwal, asatidz, denah, …)
  layout/               Responsive, hero-fit, layar pendek (sengaja dimuat paling akhir)
src/js/                 Sumber JS per fitur (ES module), entry: src/js/main.js
  core.js               Helper DOM ($, esc, …), data hari, state lintas modul (lenis)
  navbar.js             Sembunyi/tampil navbar, progress bar, lockNav
  konten.js kalender.js bagikan.js a2hs.js koneksi.js
  jadwal.js asatidz.js tenant.js marquee.js denah.js countdown.js
  menu.js lenis.js footer.js totop.js cursor.js teks.js intro.js hemat.js grain.js
  ringkas-hint.js       Gelembung petunjuk ke Tampilan Sederhana (tombol Aa, layar ≤1080px)
  sw-register.js
assets/fonts/           Font self-hosted (Public Sans, Roboto Mono, subset Noto Sans Mono)
assets/img/             Gambar & logo (org/, sponsor/, tenant/, logo/)
tools/peta-lokasi.py    Pembuat assets/img/peta-lokasi.svg dari data OpenStreetMap (lihat di bawah)
tools/osm/              Data OSM mentah hasil unduhan — di-.gitignore
sw.js                   Service worker — cache offline untuk dipakai di lokasi acara
manifest.webmanifest    Manifest PWA (bisa dipasang ke layar utama)
.github/workflows/deploy.yml  Deploy otomatis ke GitHub Pages
.well-known/security.txt  Kontak pelaporan celah keamanan (RFC 9116)
robots.txt, sitemap.xml SEO
bahan/                  Materi mentah dari panitia — di-.gitignore, tidak ikut deploy
```

Library pihak ketiga dimuat dari CDN: GSAP + ScrollTrigger, qrcode-generator (cdnjs), Lenis (jsDelivr).

## Menjalankan secara lokal

JS ditulis per modul di `src/js/` dan CSS per bagian di `src/css/`, lalu dibundel
[esbuild](https://esbuild.github.io/) menjadi `assets/js/main.js` dan `assets/css/style.css`
(diminify + source map). Sekali saja: `npm install`. Lalu:

```bash
npm run build   # sekali
npm run watch   # build ulang otomatis tiap file src/js atau src/css berubah
```

Urutan import di `src/js/main.js` = urutan eksekusi; modul hanya boleh meng-import modul yang
dimuat lebih awal. Urutan `@import` di `src/css/main.css` = urutan cascade, jadi jangan diacak.
`assets/js/main.js` dan `assets/css/style.css` ikut di-commit (agar bisa dibuka lokal tanpa build),
dan workflow deploy selalu mem-build ulang dari `src/`.

Jalankan server statis dari root proyek, misalnya:

```bash
python3 -m http.server 5501
# atau ekstensi Live Server di VS Code (port 5501)
```

Buka <http://localhost:5501/>. Service worker hanya aktif di `localhost` atau HTTPS.

### Peta lokasi

Peta di section Lokasi adalah SVG statis yang dibuat dari data OpenStreetMap. Untuk membuat ulang:

```bash
python3 tools/peta-lokasi.py ambil   # unduh data OSM → tools/osm/*.json (sekali / bila ingin data baru)
python3 tools/peta-lokasi.py         # bangun assets/img/peta-lokasi.svg dari tools/osm/*.json
```

Atribusi OpenStreetMap wajib tetap tampil di halaman (`.peta__osm` di `index.html`).

## Deploy (GitHub Pages)

Situs terbit otomatis lewat GitHub Actions ([deploy.yml](.github/workflows/deploy.yml)) setiap ada
push ke `main`. Bisa juga dijalankan manual: tab **Actions** → *Deploy GitHub Pages* → *Run workflow*.
Hanya file situs yang diterbitkan; README dan `.github/` tidak ikut.

Setup awal (sekali saja):

1. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push ke `main` (atau jalankan workflow manual). Situs tampil di
   `https://agungfwibowo.github.io/mb9-web/`.
3. Domain sendiri: di **Settings → Pages → Custom domain** isi `www.muslimberdedikasi.com`.
   Lalu di **pengelola DNS domain** (registrar tempat domain dibeli, bukan GitHub) buat record:
   - `CNAME` `www` → `agungfwibowo.github.io`
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

   Setelah DNS aktif (bisa sampai 24 jam), centang **Enforce HTTPS**.

Catatan: GitHub Pages gratis untuk repo **public**. Untuk repo private butuh akun GitHub Pro/Team.

## Merilis perubahan

0. Bila mengubah `src/js` atau `src/css`: `npm run build`.
1. Naikkan `VERSION` di [sw.js](sw.js) (mis. `mb9-1.1.396` → `mb9-1.1.397`).
2. Samakan semua `?v=` di [index.html](index.html) dengan angka versi tersebut
   (`style.css`, `data-prod.js`, `data-dev.js`, `main.js`, `akhir.js`), `privasi.js` di [privasi/index.html](privasi/index.html), serta `data-prod.js`, `data-dev.js`, `ringkas.js`, `akhir.js` di [ringkas/index.html](ringkas/index.html). Cache lama otomatis dibuang saat worker baru aktif.
3. Perbarui `<lastmod>` di [sitemap.xml](sitemap.xml) bila konten berubah.

Menambah halaman baru: buat sebagai `nama/index.html` (agar URL-nya `/nama/` tanpa `.html`),
pakai path aset `../assets/...`, lalu tambahkan `'./nama/'` ke daftar `CORE` di `sw.js` dan ke sitemap.

## Checklist sebelum tayang

- [ ] Hapus `<meta name="robots" content="noindex, nofollow">` di `index.html` dan `privasi/index.html`.
      `ringkas/index.html` ikut terindeks & masuk sitemap sampai acara selesai (judul diawali nama acara);
      sesudahnya boleh diberi `noindex, follow` & dikeluarkan dari sitemap (lihat komentar di head-nya).
- [ ] Pastikan domain memakai HTTPS.
- [ ] Buka situs dan cek Console browser: tidak boleh ada
      error `Content Security Policy`. Uji juga peta, menu Bagikan/QR, dan mode offline.

## Privasi

Situs ini murni informasi: tidak ada form, akun, analytics, maupun pixel iklan. `localStorage`/
`sessionStorage` hanya untuk preferensi tampilan dan disimpan di perangkat pengunjung.
Detailnya ada di [privasi/index.html](privasi/index.html).

**Bila nanti menambah** analytics (Google Analytics, Meta Pixel), embed pihak ketiga baru, atau
pengumpulan data apa pun, perbarui halaman privasi dan tanggal berlakunya. Untuk analytics atau
pixel juga dibutuhkan banner persetujuan (UU PDP No. 27/2022). Jangan lupa menambahkan domain
barunya ke CSP.

## Keamanan

### Security header

GitHub Pages tidak bisa mengatur header HTTP, jadi CSP dan Referrer-Policy dipasang lewat tag
`<meta>` di `<head>` setiap halaman. HTTPS/HSTS diurus GitHub (aktifkan *Enforce HTTPS*).
Yang tidak bisa lewat meta: perlindungan anti-iframe (`frame-ancestors`/`X-Frame-Options`) dan
`X-Content-Type-Options`. Kalau dibutuhkan, taruh situs di belakang Cloudflare (gratis) dan
pasang header di sana.

### CSP dan script inline

CSP mengizinkan satu `<script>` inline di `<head>` `index.html` lewat hash `sha256-…`.
**Setiap kali isi script itu diubah**, hitung ulang hash-nya dan ganti nilainya di tag CSP `<meta>` `index.html`:

```bash
python3 -c "import re,hashlib,base64;s=re.sub(r'<!--.*?-->','',open('index.html').read(),flags=re.S);[print('sha256-'+base64.b64encode(hashlib.sha256(m.encode()).digest()).decode()) for m in re.findall(r'<script>(.*?)</script>',s,re.S)]"
```

Bila menambah library CDN atau embed dari domain baru, tambahkan domainnya ke direktif yang sesuai
(`script-src`, `connect-src`, `frame-src`, `img-src`).

### security.txt

Field `Expires` di [.well-known/security.txt](.well-known/security.txt) wajib diperpanjang sebelum
tanggalnya lewat (maksimal 1 tahun ke depan). Saat ini berlaku sampai **6 Oktober 2027**.
