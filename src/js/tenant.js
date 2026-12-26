import { $, $$, D, esc, finePointer, hasGsap, lenis, logoTone, off, reduced, tenantImg, ver } from './core.js';
import { lockNav, nav } from './navbar.js';
import { lazyWatch } from './konten.js';

// Tenant marquee + grid
const tenants = D.tenants.map(([name, file, tone]) => ({ name, tone, src: tenantImg(file) }));
// tanpa logo → nama brand sebagai teks di kotaknya
const logoHtml = (t) => (t.src
  ? `<img class="lazy-img" data-src="${esc(t.src)}" alt="" decoding="async">`
  : `<b class="logo-teks" aria-hidden="true">${esc(t.name)}</b>`);
$('#tenantCount').dataset.count = tenants.length;
const marquee = $('#tenantMarquee');
const rows = [[], [], []];
tenants.forEach((t, i) => rows[i % 3].push(t));
// Tiap tenant (slider & daftar) adalah link ke denah: klik → gulir ke denah
// lalu tendanya dipilih otomatis (handler di blok DENAH, setelah selectBooth).
// Label "Tenda 34–36" diambil dari D.placements.
const pad2 = (n) => String(n).padStart(2, '0');
export const boothsOf = {};
(D.placements || []).forEach(([name, from, to = from]) => {
  (boothsOf[name] = boothsOf[name] || []).push(from === to ? pad2(from) : `${pad2(from)}–${pad2(to)}`);
});
// salinan kedua di tiap baris hanya untuk loop marquee: disembunyikan dari
// pembaca layar & urutan Tab supaya tiap tenant tidak terbaca dua kali
// D.sembunyi 'brand': lokasi tenda belum fix → logo bukan tautan ke denah
const linkOn = !off.has('brand');
const tile = (t, dup) => (linkOn
  ? `<a href="#denah" class="logo-tile${t.tone === 'dark' ? ' is-dark' : ''}" data-tenant-link="${esc(t.name)}" data-cursor="Lokasi"`
    + (dup ? ' tabindex="-1" aria-hidden="true">' : ` aria-label="${esc(t.name)} — lihat lokasi di denah">`)
    + `${logoHtml(t)}</a>`
  : `<div class="logo-tile${t.tone === 'dark' ? ' is-dark' : ''}"${dup ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(t.name)}"`}>`
    + `${logoHtml(t)}</div>`);
marquee.innerHTML = rows.map((r, i) => {
  const tiles = r.map((t) => tile(t, false)).join('') + r.map((t) => tile(t, true)).join('');
  return `<div class="logo-row${i % 2 ? ' rev' : ''}" style="--dur:${70 + i * 12}s">${tiles}</div>`;
}).join('');
lazyWatch(marquee);

const grid = $('#tenantGrid');
grid.innerHTML = tenants.map((t) => `
    <li data-name="${esc(t.name.toLowerCase())}">${linkOn ? `<a href="#denah" data-tenant-link="${esc(t.name)}" data-cursor="Lokasi" aria-label="${esc(t.name)} — lihat lokasi di denah">` : '<div>'}<div class="ph${t.tone === 'dark' ? ' is-dark' : ''}">${logoHtml(t)}</div><span>${esc(t.name)}${boothsOf[t.name] ? `<small>Tenda ${boothsOf[t.name].join(', ')}</small>` : ''}</span>${linkOn ? '</a>' : '</div>'}</li>`).join('');
lazyWatch(grid);

// Latar kotak logo menyesuaikan logonya: logoTone (core.js).
const fitBg = (img) => {
  const box = img.parentElement;
  if (!box || box.classList.contains('is-dark') || !img.naturalWidth) return;
  box.style.backgroundColor = logoTone(img);
};
[marquee, grid].forEach((root) => root.addEventListener('load', (e) => {
  if (e.target.tagName === 'IMG') fitBg(e.target);
}, true));
const toggle = $('#tenantToggle');
const all = $('#tenantAll');
toggle.addEventListener('click', () => {
  const open = all.hidden;
  all.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  toggle.querySelector('span').textContent = open ? 'Sembunyikan' : 'Lihat Semua Brand';
  if (open) {
    if (hasGsap && !reduced) gsap.fromTo($$('li', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .012, ease: 'power3.out', clearProps: 'transform,opacity' });
    // Fokus otomatis hanya di perangkat ber-keyboard fisik (tidak memunculkan keyboard di HP)
    if (finePointer) $('#tenantSearch').focus({ preventScroll: true });
  }
  if (hasGsap) ScrollTrigger.refresh();
  // Anchor: buka → ke daftar brand, tutup → kembali ke awal section
  const target = open ? all : $('#tenant');
  const offset = -(nav.offsetHeight + 28);
  requestAnimationFrame(() => {
    lockNav(1400);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1, onComplete: () => lockNav(250) });
    else scrollTo({ top: target.getBoundingClientRect().top + scrollY + offset, behavior: reduced ? 'auto' : 'smooth' });
  });
});
// Tombol "Sembunyikan Brand" mengambang: tampil selama daftar brand terlihat
// tapi tombol aslinya (di kepala section) sudah tergulir lewat
const hideBtn = $('#tenantHide');
if (hideBtn) {
  let allIn = false, toggleIn = true;
  const sync = () => {
    const on = !all.hidden && allIn && !toggleIn;
    hideBtn.classList.toggle('is-in', on);
    hideBtn.tabIndex = on ? 0 : -1; // tersembunyi = tidak bisa difokus Tab
  };
  new IntersectionObserver(([en]) => { allIn = en.isIntersecting; sync(); }).observe(all);
  new IntersectionObserver(([en]) => { toggleIn = en.isIntersecting; sync(); }).observe(toggle);
  toggle.addEventListener('click', () => requestAnimationFrame(sync));
  // Mentok di akhir section: tombol fixed tidak boleh melewati batas bawah section
  // (naik bersama gulir lewat margin-bawah, tanpa mengganggu translate show/hide).
  const sec = all.closest('section') || all;
  let stop = 0, ticking = false;
  const clamp = () => {
    ticking = false;
    if (!hideBtn.classList.contains('is-in')) { if (stop) { stop = 0; hideBtn.style.marginBottom = ''; } return; }
    const base = hideBtn.getBoundingClientRect().bottom + stop; // tepi bawah tanpa dorongan
    const next = Math.max(0, Math.round(base - (sec.getBoundingClientRect().bottom - 24)));
    if (next !== stop) { stop = next; hideBtn.style.marginBottom = next ? `${next}px` : ''; }
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(clamp); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  new MutationObserver(queue).observe(hideBtn, { attributes: true, attributeFilter: ['class'] });
  hideBtn.addEventListener('click', () => { if (!all.hidden) toggle.click(); });
}
$('#tenantSearch').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  let shown = 0;
  $$('li', grid).forEach((li) => { const hit = !q || li.dataset.name.includes(q); li.classList.toggle('is-hidden', !hit); shown += hit; });
  $('#tenantEmpty').hidden = shown > 0;
});

// Partners
// Satu tile logo. marq: varian marquee (lebih kecil). dup: salinan untuk loop
// (disembunyikan dari pembaca layar & urutan Tab agar tak terbaca dua kali).
const plogo = ([n, s, tone], marq, dup) => {
  const url = D.links && D.links[n]; // logo dengan tautan di D.links → link ke situsnya
  const cls = `plogo${marq ? ' plogo--m' : ''}${dup ? ' plogo--dup' : ''}${tone === 'dark' ? ' plogo--dark' : ''}`;
  const img = `<img class="lazy-img" data-src="${esc(ver(s))}" alt="${dup ? '' : esc(n)}" decoding="async">`;
  return url
    ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(n)} — buka situs" data-cursor="Buka"${dup ? ' tabindex="-1" aria-hidden="true"' : ''}>${img}</a>`
    : `<div class="${cls}" title="${esc(n)}"${dup ? ' aria-hidden="true"' : ''}>${img}</div>`;
};
$('#partners').innerHTML = D.partners.map((g, gi) => {
  // grup dengan banyak logo (marquee: true) → auto-slide; lainnya → grid statis
  const body = g.marquee
    ? `<div class="plist plist--marquee"><div class="ptrack" style="--dur:${g.logos.length * 4}s">${g.logos.map((l) => plogo(l, true, false)).join('')}${g.logos.map((l) => plogo(l, true, true)).join('')}</div></div>`
    : `<div class="plist">${g.logos.map((l) => plogo(l, false, false)).join('')}</div>`;
  return `
    <div class="pgroup${gi === 0 ? ' pgroup--main' : ''}">
      <h3>${esc(g.group)}</h3>
      ${body}
    </div>`;
}).join('');
lazyWatch($('#partners'));
// Latar tile marquee menyesuaikan logonya (logoTone) — logo berlatar hitam/abu
// menyatu dengan kotak, tak jadi persegi mencolok di atas putih.
$('#partners').addEventListener('load', (e) => {
  const img = e.target;
  if (img.tagName !== 'IMG') return;
  const box = img.closest('.plogo--m');
  if (box && !box.classList.contains('plogo--dark') && img.naturalWidth) box.style.backgroundColor = logoTone(img);
}, true);

// Hotline
if (D.hotline) { $('#hotline').href = D.hotline.wa; $('#locWa').href = D.hotline.wa; $('#hotlineLabel').textContent = D.hotline.label; }
