/* ---------------------------------------------------------
   CORE — helper DOM, preferensi pengguna, data hari acara, dan state
   yang dipakai lintas modul.
   --------------------------------------------------------- */
export const D = window.MB9;
// Versi rilis (dari ?v= di tag <script>, ikut naik tiap rilis) ditempel ke URL
// logo → logo yang diganti dengan nama file sama langsung tampil versi baru,
// tidak tertahan cache browser/service worker.
const REL = (document.querySelector('script[src*="?v="]')?.src.match(/[?&]v=([^&#]+)/) || [])[1] || '';
export const ver = (u) => (REL && u && !/[?&]v=/.test(u) ? `${u}${u.includes('?') ? '&' : '?'}v=${REL}` : u);
// logo tenant: 'x.webp' → img/tenant/x.webp, 'org/x.webp' → img/org/x.webp; tanpa file → ''
export const tenantImg = (file) => (file ? ver(`assets/img/${file.includes('/') ? file : `tenant/${file}`}`) : '');
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const root = document.documentElement;
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const hasGsap = !!(window.gsap && window.ScrollTrigger);
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// tautan yang dibagikan tidak perlu menampilkan "index.html" — cukup domain/path
export const stripIndex = (p) => p.replace(/\/index\.html$/, '/');

// Fitur yang disembunyikan sementara (D.sembunyi di data-prod.js). Datanya
// dikosongkan di sini — sebelum modul lain membaca — supaya semua turunannya
// ikut hilang (tautan layanan → jadwal, acara di tooltip tenda, nama tenant di
// denah, poster QR, …). Elemen HTML bertanda data-fitur="…" disembunyikan lewat
// kelas .off-<fitur> di <html> (base/fitur.css). DOM-nya tetap ada: modul
// jadwal/asatidz/tenant saling bergantung dan tetap berjalan dengan data kosong.
export const off = new Set(D.sembunyi || []);
if (off.has('jadwal')) D.jadwal = Object.fromEntries(D.days.map((d) => [d.key, []]));
if (off.has('asatidz')) D.asatidz = [];
if (off.has('brand')) {
  // daftar brand tetap tampil; hanya penempatannya di denah yang dikosongkan
  const keep = new Set(D.brandTetap || []); // mis. Rasyaad TV
  D.placements = (D.placements || []).filter(([n]) => keep.has(n));
}
off.forEach((f) => root.classList.add(`off-${f}`));
// elemen (atau induknya) milik fitur yang disembunyikan?
export const isOff = (el) => {
  const f = el && el.closest('[data-fitur]');
  return !!f && f.dataset.fitur.split(' ').some((k) => off.has(k));
};
// Nomor menu mobile & nomor section (sec-num) diurutkan ulang tanpa celah
if (off.size) {
  let i = 0;
  $$('#mobileMenu a[href^="#"]').forEach((a) => {
    const small = $('small', a);
    if (!small || isOff(a)) return;
    const num = String(++i).padStart(2, '0');
    small.textContent = num;
    const sec = document.getElementById(a.getAttribute('href').slice(1));
    const sn = sec && $('.sec-num', sec);
    if (sn) sn.textContent = num;
  });
}

// Instance Lenis (smooth scroll). Dibuat di lenis.js, tapi dipakai modul yang
// berjalan lebih dulu (bagikan, jadwal, denah, …) — selalu di dalam callback,
// jadi cukup live binding: null sampai setLenis() dipanggil.
export let lenis = null;
export const setLenis = (l) => { lenis = l; };

// Lengkapi days dari iso: short "Rabu", date "23 Des", year "2026", full "Rabu, 23 Desember 2026"
const HARI = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const fillDay = (d) => {
  const [y, m, dd] = d.iso.split('-').map(Number);
  const short = HARI[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()];
  return { ...d, short, year: y, date: `${dd} ${BULAN[m - 1].slice(0, 3)}`, full: `${short}, ${dd} ${BULAN[m - 1]} ${y}` };
};
D.days = D.days.map(fillDay);

// Tanggal, hari, jam & lokasi di HTML ([data-mb9="…"]) diisi dari data —
// teks bawaan di HTML hanya cadangan (tanpa JS / untuk mesin pencari).
// Selalu tanggal ASLI (data-prod.js): data-dev.js menyimpannya di prodDays
// sebelum mengubah hari ke-1 menjadi hari ini.
const evDays = (D.prodDays || D.days).map(fillDay);
if (evDays.length) {
  const parts = (iso) => { const [y, m, d] = iso.split('-').map(Number); return { y, m, d }; };
  const a = parts(evDays[0].iso), b = parts(evDays[evDays.length - 1].iso);
  const sameMonth = a.m === b.m && a.y === b.y;
  const mon = (p) => BULAN[p.m - 1];
  const range = (sep, fmt) => (sameMonth ? `${a.d}${sep}${b.d}` : `${a.d} ${fmt(mon(a))}${sep}${b.d} ${fmt(mon(b))}`);
  const hrs = (sep) => (D.hours ? `${D.hours.open.replace(':', '.')}${sep}${D.hours.close.replace(':', '.')} WIB` : '');
  const venue = (D.event && D.event.venue) || '';
  const short3 = (t) => t.slice(0, 3);
  const val = {
    range: range(' – ', short3),
    monthYear: `${(sameMonth ? mon(b) : `${short3(mon(a))} – ${short3(mon(b))}`).toUpperCase()}<br>${b.y}`,
    daySpan: `${evDays[0].short} – ${evDays[evDays.length - 1].short}`,
    hours: hrs(' – '),
    hoursTight: hrs('–'),
    venue,
    dates: `${range('–', (t) => t)}${sameMonth ? ` ${mon(b)}` : ''} ${b.y}`,
    menuDates: `${range(' — ', short3)}${sameMonth ? ` ${short3(mon(b))}` : ''} ${b.y}`.toUpperCase(),
  };
  $$('[data-mb9]').forEach((el) => {
    const v = val[el.dataset.mb9];
    if (!v) return;
    if (el.dataset.mb9 === 'monthYear') el.innerHTML = v; else el.textContent = v;
  });
  $$('[data-mb9-aria="menuAria"]').forEach((el) => {
    // jadwal disembunyikan → tanggal & tempat di menu mengarah ke Lokasi
    if (off.has('jadwal')) el.setAttribute('href', '#lokasi');
    el.setAttribute('aria-label', `Lihat ${off.has('jadwal') ? 'lokasi' : 'jadwal'} acara — ${range(' sampai ', (t) => t)}${sameMonth ? ` ${mon(b)}` : ''} ${b.y}, ${venue}`);
  });
}

// Deep link (#denah dll): lompatan bawaan browser terjadi saat HTML selesai
// di-parse — sebelum konten dari data-prod.js dirender dan sebelum ScrollTrigger
// memasang pin-spacer layanan/asatidz yang menambah ribuan piksel. Posisinya
// jadi basi dan pengunjung mendarat jauh di atas target. Maka: hash ditahan,
// halaman dimulai dari atas (preloader + intro hero tetap jalan), lalu
// setelah layout final digulir ke target lewat jalur yang sama dengan klik
// anchor. Hash dilepas dari URL sementara agar browser tidak melompat lagi
// sendiri saat event load; dipasang kembali setelah tiba.
export const bootHash = (() => {
  const h = location.hash;
  if (!/^#[A-Za-z][\w-]*$/.test(h) || h === '#home' || !document.getElementById(h.slice(1))) return null;
  // section yang disembunyikan (mis. tautan #jadwal lama) → buang hash, mulai dari atas
  if (isOff(document.getElementById(h.slice(1)))) { history.replaceState(null, '', location.pathname + location.search); return null; }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  history.replaceState(null, '', location.pathname + location.search);
  scrollTo(0, 0);
  return h;
})();
// Link tenant yang dibagikan: ?tenant=rasa-coffee atau ?tenda=38. Diproses
// sama seperti deep link: mulai dari atas, lalu setelah intro meluncur ke
// tendanya (di tengah layar) dan langsung dipilih. Lihat focusBooth().
export const bootBooth = (() => {
  const q = new URLSearchParams(location.search);
  const v = (q.get('tenant') || q.get('tenda') || '').trim();
  if (!v) return null;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  return v;
})();
// Apakah pengunjung MENGGULIR SENDIRI selama preloader/intro? Dicatat dari
// input nyata, bukan dari scrollY: saat reload, browser memulihkan posisi
// scroll terakhir setelah skrip ini jalan — kalau dibaca dari scrollY,
// pemulihan itu dikira guliran pengunjung dan lompatan ke tujuan batal.
export let userScrolled = false;
// Selama deep link berjalan (preloader → luncur → koreksi posisi), snap hero
// (perangkat sentuh, lenis.js) ditahan lewat .snap-boot — kalau tidak, guliran
// bisa ditarik kembali ke hero dan tujuan tak pernah tercapai. Dilepas saat
// pengunjung mengambil alih, atau oleh hemat.js setelah koreksi terakhir.
export const releaseBootSnap = () => root.classList.remove('snap-boot');
if (bootHash || bootBooth) {
  root.classList.add('snap-boot');
  const mark = () => { userScrolled = true; releaseBootSnap(); };
  addEventListener('wheel', mark, { passive: true, once: true });
  addEventListener('touchmove', mark, { passive: true, once: true });
  // klik/ketuk apa pun (mis. tautan jadwal di tooltip tenda) = pengunjung mengambil
  // alih → koreksi posisi saat load tidak boleh menarik balik ke tujuan awal
  addEventListener('pointerdown', mark, { passive: true, once: true });
  addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) mark(); });
}

if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  // HP: abaikan resize kecil akibat address bar muncul/hilang agar ScrollTrigger tidak refresh terus
  ScrollTrigger.config({ ignoreMobileResize: true });
  root.classList.add('gsap-ready');
}
// Latar kotak logo menyesuaikan logonya (dibaca dari piksel lewat canvas):
// tepi logo berwarna solid → kotak memakai warna itu (logo menyatu tanpa
// bingkai); tepi transparan → hitam bila bagian putih logo lebih banyak dari
// bagian hitamnya (mis. tulisan putih), selain itu putih.
// Logo bertanda 'dark' di data tetap hitam. Hasil disimpan per file — salinan
// marquee & daftar brand tidak dihitung ulang.
const toneCache = new Map();
const sampleBg = (img) => {
  const N = 40;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, N, N);
  const px = ctx.getImageData(0, 0, N, N).data;
  const at = (x, y) => { const i = (y * N + x) * 4; return [px[i], px[i + 1], px[i + 2], px[i + 3]]; };
  const edge = [];
  for (let i = 0; i < N; i++) edge.push(at(i, 0), at(i, N - 1), at(0, i), at(N - 1, i));
  const solid = edge.filter((p) => p[3] > 220);
  if (solid.length > edge.length * .85) {
    const avg = [0, 1, 2].map((k) => solid.reduce((t, p) => t + p[k], 0) / solid.length);
    const spread = solid.reduce((t, p) => t + Math.abs(p[0] - avg[0]) + Math.abs(p[1] - avg[1]) + Math.abs(p[2] - avg[2]), 0) / solid.length;
    return spread < 40 ? `rgb(${avg.map(Math.round).join(',')})` : '';
  }
  // tepi transparan: pilih latar yang paling sedikit "menelan" piksel logo —
  // piksel nyaris putih hilang di latar putih, nyaris hitam hilang di hitam
  let putih = 0, hitam = 0;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 128) continue;
    const lum = .2126 * px[i] + .7152 * px[i + 1] + .0722 * px[i + 2];
    if (lum > 225) putih++;
    else if (lum < 40) hitam++;
  }
  return putih > hitam ? 'var(--ink)' : '';
};
// Hasil per file (salinan logo & QR tidak dihitung ulang). '' = putih.
export const logoTone = (img) => {
  const key = img.currentSrc || img.src;
  if (!toneCache.has(key)) {
    try { toneCache.set(key, sampleBg(img)); } catch (_) { toneCache.set(key, ''); }
  }
  return toneCache.get(key);
};
