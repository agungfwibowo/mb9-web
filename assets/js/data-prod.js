/* =========================================================
   DATA KONTEN (PRODUKSI) — edit di sini tanpa menyentuh HTML/JS lain.
   Data contoh/uji untuk pengembangan lokal ada di data-dev.js.
   ========================================================= */
window.MB9 = {
  /* SEMBUNYIKAN SEMENTARA (permintaan panitia — data belum fix).
     'jadwal'  → section Jadwal + menu, link "Lihat jadwal", tautan layanan → jadwal.
     'asatidz' → section Asatidz + menu.
     'brand'   → nama/logo tenant di denah (denah, layout & nomor tenda tetap;
                 tenda Rasyaad TV tetap). Daftar Brand Peserta tetap tampil,
                 tapi logonya tidak menjadi tautan ke tenda di denah.
     'interaktif' → denah interaktif (peta SVG + tombol Interaktif/Gambar Asli):
                 langsung tampil Gambar Asli, legend kategori tetap sebagai keterangan.
     Berlaku juga di /ringkas/ dan di data-dev.js (contoh). Hapus nama dari
     daftar ini untuk menampilkannya kembali. */
  sembunyi: ['asatidz'],

  // Jam buka harian (WIB). Countdown otomatis: mulai = hari pertama jam open, selesai = hari terakhir jam close
  hours: { open: '08:00', close: '21:00' },

  // Waktu sholat (WIB, Medan) — untuk keterangan kartu jeda di jadwal (Durasi).
  // PERKIRAAN akhir Desember; samakan dengan jadwal resmi Kemenag/masjid setempat.
  sholat: { dzuhur: '12.15', ashar: '15.40', maghrib: '18.20', isya: '19.35' },

  // Dipakai tombol "Simpan ke Kalender" (.ics & Google Calendar)
  event: {
    title: 'Muslim Berdedikasi 9',
    venue: 'Komplek Lapangan Asrama Haji Medan',
    desc: 'Islamic Family Festival — kajian ilmiah, layanan sosial gratis, lomba, bazar & foodcourt.',
  },

  hotline: { label: '0812-5555-7120', wa: 'https://wa.me/6281255557120' },

  // Cukup key + iso (YYYY-MM-DD); nama hari & tanggal dibentuk otomatis di main.js
  days: [
    { key: 'd1', iso: '2026-12-23' },
    { key: 'd2', iso: '2026-12-24' },
    { key: 'd3', iso: '2026-12-25' },
    { key: 'd4', iso: '2026-12-26' },
    { key: 'd5', iso: '2026-12-27' },
  ],

  /* JADWAL — InsyaAllah menyusul.
     Isi per hari dengan format:
     d1: [ { time: '08.00 - 21.00', title: 'Open Gate Bazar & Foodcourt', note: '', tag: 'kajian|layanan|lomba|talkshow' }, ... ]
     akhwat (opsional): true → acara khusus muslimah, ditandai warna pink.
     ustadz (opsional): id dari ASATIDZ (atau daftar id: ['a', 'b']) → nama pengisi
       tampil sebagai keterangan; bila note juga diisi, keduanya disambung ' · '.
     Tampilan Tabel mengikuti URUTAN BARIS di sini (per periode Pagi/Siang/…),
     jadi cukup pindah baris untuk mengubah urutan.
     group (opsional): acara yang berjalan bersamaan — di Tabel ditandai garis
     biru di kiri. Dipilih manual (kurasi), bukan dihitung dari jam.
     order (opsional): paksa urutan di Tabel tanpa memindah baris. Angka kecil
     tampil duluan; tanpa order = 0. Tampilan Durasi tetap diurut menurut jam.
     tenda (opsional): nomor tenda yang dipakai acara itu PADA HARI ITU, mis.
       tenda: 5 (atau [5, 6]) → tautan "Tenda 05" ke denah, dan tooltip tenda 05
       menampilkan acara + jamnya. Tenda layanan boleh bergantian: Donor Darah di
       tenda 05 hari ke-1, acara lain di tenda 05 hari ke-3. Tenda tenant tetap
       memakai placements (tenda: 'Nama Tenant' atau judul = nama tenant).
     Selama kosong, tab hari menampilkan status "InsyaAllah menyusul". */
  jadwal: {
    d1: [
      { time: '08.00 - 21.00', title: 'Open Gate Bazar dan Foodcourt' },
      { time: '08.00 - 09.30', title: 'Babak Grand Final Musabaqah Hifdzul Qur\'an', note: 'Kategori Ikhwan: Tahfidz Juz 1-5, Tahfidz Juz 1-10, Tahfidz Juz 1-20 & Tahfidz Juz 1-30', tag: 'lomba' },
      { time: '08.00 - 10.00', title: 'Workshop Crafty Date Macrame', note: 'by DiArt Project' },
      { time: '08.30 - 13.00', title: 'Pemeriksaan Kesehatan Mata', tag: 'layanan' },
      { time: '08.00 - 17.00', title: 'Khitanan Massal', tag: 'layanan' },
      { time: '08.30 - 17.30', title: 'Kids Zone', tag: 'layanan' },
      { time: '10.00 - 12.00', title: 'Kajian Muslimah', note: 'Ustadzah Ummu Hany (Akhwat)', tag: 'kajian', akhwat: true },
      { time: '10.00 - 14.00', title: 'Pemeriksaan Gizi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Donor Darah', note: 'Ikhwan', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Pemeriksaan Kesehatan Kulit', note: 'Akhwat', tag: 'layanan', akhwat: true },
      { time: '10.00 - 16.00', title: 'Pemeriksaan Kesehatan Umum & Gigi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 17.00', title: 'Bekam', tag: 'layanan' },
      { time: '13.00 - 15.30', title: 'Kajian Ilmiah', note: 'Ustadz Arif Masuku (Umum)', tag: 'kajian' },
      { time: '16.00 - 18.00', title: 'Kajian Ilmiah', note: 'Ustadz Ali Nur Medan (Umum)', tag: 'kajian' },
      { time: '19.00 - 20.00', title: 'Kajian Ilmiah', note: 'Ustadz Abu Saif Wahyudi (Umum)', tag: 'kajian' },
    ],
    d2: [
      { time: '08.00 - 21.00', title: 'Open Gate Bazar dan Foodcourt' },
      { time: '08.00 - 09.30', title: 'Babak Grand Final Musabaqah Hifdzul Qur\'an', note: 'Kategori Ikhwan: Tilawah, Tahfidz Juz 30, Tahfidz Juz 29-30 & Tahfidz Juz 28-30', tag: 'lomba' },
      { time: '08.00 - 10.00', title: 'Lomba Memasak (Cooking Championship)', tag: 'lomba' },
      { time: '08.30 - 13.00', title: 'Pemeriksaan Kesehatan Mata', tag: 'layanan' },
      { time: '08.00 - 17.00', title: 'Khitanan Massal', tag: 'layanan' },
      { time: '08.30 - 17.30', title: 'Kids Zone', tag: 'layanan' },
      { time: '10.00 - 12.00', title: 'Kajian Muslimah', note: 'Ustadzah Ummu Hany (Akhwat)', tag: 'kajian', akhwat: true },
      { time: '10.00 - 14.00', title: 'Pemeriksaan Gizi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Donor Darah', note: 'Ikhwan', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Pemeriksaan Kesehatan Kulit', note: 'Akhwat', tag: 'layanan', akhwat: true },
      { time: '10.00 - 15.00', title: 'Perlombaan Adzan', note: 'Tingkat TK & SD', tag: 'lomba' },
      { time: '10.00 - 16.00', title: 'Pemeriksaan Kesehatan Umum & Gigi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 17.00', title: 'Bekam', tag: 'layanan' },
      { time: '13.00 - 15.30', title: 'Kajian Ilmiah', note: 'Ustadz Muhammad Permana (Umum)', tag: 'kajian' },
      { time: '16.00 - 18.00', title: 'Pembukaan', note: 'Walikota Medan' },
      { time: '16.00 - 18.00', title: 'Kajian Ilmiah', note: 'Ustadz Ali Nur Medan (Umum)', tag: 'kajian' },
      { time: '19.00 - 20.00', title: 'Kajian Ilmiah', note: 'Ustadz Nuruddin Al Bukhori (Umum)', tag: 'kajian' },
      { time: '19.00 - 20.00', title: 'Talkshow: Fenomena LGBT & Infeksi Menular Seksual', tag: 'talkshow' },
    ],
    d3: [
      { time: '08.00 - 21.00', title: 'Open Gate Bazar dan Foodcourt' },
      { time: '08.00 - 09.30', title: 'Babak Grand Final Musabaqah Hifdzul Qur\'an', note: 'Kategori Akhwat: Tahfidz Juz 1-5, Tahfidz Juz 1-10, Tahfidz Juz 1-20 & Tahfidz Juz 1-30', tag: 'lomba', akhwat: true },
      { time: '08.00 - 10.00', title: 'Manual Brew Competition', note: 'by Koffiee Kart', tag: 'lomba' },
      { time: '08.30 - 13.00', title: 'Pemeriksaan Kesehatan Mata', tag: 'layanan' },
      { time: '08.30 - 17.30', title: 'Kids Zone', tag: 'layanan' },
      { time: '10.00 - 12.00', title: 'Kajian Muslimah', note: 'Ustadzah Ummu Hany (Akhwat)', tag: 'kajian', akhwat: true },
      { time: '10.00 - 14.00', title: 'Pemeriksaan Gizi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Donor Darah', note: 'Ikhwan', tag: 'layanan' },
      { time: '13.30 - 17.30', title: 'Nikah Gratis', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Pemeriksaan Kesehatan Kulit', note: 'Akhwat', tag: 'layanan', akhwat: true },
      { time: '10.00 - 16.00', title: 'Pemeriksaan Kesehatan Umum & Gigi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 17.00', title: 'Bekam', tag: 'layanan' },
      { time: '13.00 - 15.30', title: 'Kajian Ilmiah', note: 'Ustadz Dr. Fachri Basyarahiel, M.A. (Umum)', tag: 'kajian' },
      { time: '16.00 - 18.00', title: 'Talkshow & Lelang Umroh', tag: 'talkshow' },
      { time: '19.00 - 20.00', title: 'Kajian Ilmiah', note: 'Ustadz Dr. Fachri Basyarahiel, M.A. (Umum)', tag: 'kajian' },
    ],
    d4: [
      { time: '08.00 - 21.00', title: 'Open Gate Bazar dan Foodcourt' },
      { time: '08.00 - 09.30', title: 'Babak Grand Final Musabaqah Hifdzul Qur\'an', note: 'Kategori Akhwat: Tilawah, Tahfidz Juz 30, Tahfidz Juz 29-30 & Tahfidz Juz 28-30', tag: 'lomba', akhwat: true },
      { time: '08.00 - 10.00', title: 'Kompetisi War Gel Blaster', note: 'Penyisihan', tag: 'lomba' },
      { time: '08.30 - 13.00', title: 'Pemeriksaan Kesehatan Mata', tag: 'layanan' },
      { time: '08.30 - 16.00', title: 'Perlombaan Pidato Bahasa Arab & Bahasa Inggris', note: 'Tingkat SMA', tag: 'lomba' },
      { time: '08.30 - 17.30', title: 'Kids Zone', tag: 'layanan' },
      { time: '10.00 - 12.00', title: 'Kajian Ilmiah', note: 'Ustadz Dr. Fachri Basyarahiel, M.A. (Umum)', tag: 'kajian' },
      { time: '10.00 - 15.00', title: 'Donor Darah', note: 'Ikhwan', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Pemeriksaan Kesehatan Kulit', note: 'Akhwat', tag: 'layanan', akhwat: true },
      { time: '10.00 - 16.00', title: 'Pemeriksaan Kesehatan Umum & Gigi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 17.00', title: 'Bekam', tag: 'layanan' },
      { time: '13.00 - 15.30', title: 'Kajian Ilmiah', note: 'Ustadz Ali Nur Medan (Umum)', tag: 'kajian' },
      { time: '14.00 - 18.00', title: 'Konsultasi Anak', note: 'dr. Mazdalifah Wahab, Mked(ped) Sp.A', tag: 'layanan' },
      { time: '16.00 - 18.00', title: 'Talkshow & Lelang Umroh', tag: 'talkshow' },
      { time: '16.00 - 18.00', title: 'Functional Training For Senior', tag: 'layanan' },
      { time: '19.00 - 20.00', title: 'Kajian Ilmiah', note: 'Ustadz Gigih Surya Nugraha, SH (Umum)', tag: 'kajian' },
    ],
    d5: [
      { time: '08.00 - 21.00', title: 'Open Gate Bazar dan Foodcourt' },
      { time: '08.00 - 10.00', title: 'Kompetisi War Gel Blaster', note: 'Penyisihan', tag: 'lomba' },
      { time: '08.00 - 10.00', title: 'Perlombaan Mewarnai', note: 'Tingkat TK dan SD', tag: 'lomba' },
      { time: '08.00 - 12.00', title: 'Konsultasi Anak', note: 'dr. Mazdalifah Wahab, Mked(ped) Sp.A', tag: 'layanan' },
      { time: '08.00 - 12.00', title: '101 Public Speaking', note: 'Khusus Para Asatidz', tag: 'kajian' },
      { time: '08.30 - 13.00', title: 'Pemeriksaan Kesehatan Mata', tag: 'layanan' },
      { time: '10.00 - 12.00', title: 'Kajian Ilmiah', note: 'Ustadz Gigih Surya Nugraha (Umum)', tag: 'kajian' },
      { time: '10.00 - 15.00', title: 'Donor Darah', note: 'Ikhwan', tag: 'layanan' },
      { time: '10.00 - 15.00', title: 'Pemeriksaan Kesehatan Kulit', note: 'Akhwat', tag: 'layanan', akhwat: true },
      { time: '10.00 - 16.00', title: 'Pemeriksaan Kesehatan Umum & Gigi', note: 'Umum', tag: 'layanan' },
      { time: '10.00 - 17.00', title: 'Bekam', tag: 'layanan' },
      { time: '14.00 - 15.30', title: 'Kajian Ilmiah', note: 'Ustadz Gigih Surya Nugraha, SH (Umum)', tag: 'kajian' },
      { time: '16.00 - 16.30', title: 'Pengumuman & Pembagian Hadiah', note: 'Pemenang Lomba Musabaqah Hifdzul Qur\'an, Pidato, Adzan, Mewarnai, Kreasi Rasa, dan Kompetisi War Gel Blaster', tag: 'lomba' },
      { time: '16.00 - 16.30', title: 'Lucky Draw Umroh Gratis', icon: 'bintang' },
      { time: '16.30 - 18.00', title: 'Penutupan Acara' },
    ],
  },

  /* ASATIDZ — InsyaAllah menyusul.
     Format: { id: 'nama-singkat', name: 'Ustadz ...', role: 'Kajian Ilmiah', photo: 'assets/img/asatidz/nama.webp' }
     id dipakai jadwal (field ustadz) untuk merujuk pengisi acara.
     Ustadzah/akhwat: tambahkan akhwat: true → kartu berlatar pink & bila tidak
     ada jadwal hari ini ditaruh paling kanan. */
  asatidz: [],

  /* LAYANAN — butir (items) yang acaranya ada di JADWAL otomatis jadi tautan ke
     sesi terdekat yang belum selesai (hari ini, atau hari berikutnya), dicocokkan lewat kata pertama butir ("Bekam (Khusus Ikhwan)" ↔ "Bekam").
     Kalau kata pertamanya tidak cocok, tulis sebagai objek dengan kata kunci sendiri:
     { text: 'Cek Gula Darah', cari: 'pemeriksaan' } */
  layanan: [
    {
      title: 'Layanan Medis & Kesehatan',
      icon: 'medis',
      items: [
        'Pemeriksaan Kesehatan Umum & Gigi',
        'Pemeriksaan Dermatologis (Kulit) & Gizi',
        { text: 'Pemeriksaan Kesehatan Mata', cari: 'mata' },
        'Konsultasi Anak',
        'Bekam',
        'Donor Darah',
      ],
    },
    {
      title: 'Layanan Sosial',
      icon: 'sosial',
      items: [
        'Khitanan Massal',
        'Nikah Gratis',
        'Kids Zone',
        'Functional Training For Senior',
      ],
    },
    {
      title: 'Area Bazar & Kuliner',
      icon: 'bazar',
      free: false, // sembunyikan label GRATIS
      text: 'Nikmati beragam pilihan <b>foodcourt</b> dan <b>produk Islami</b> dari puluhan tenant terpilih di Open Gate Bazar & Foodcourt yang dibuka sepanjang hari (08.00 - 21.00 WIB).',
    },
  ],

  // [nama, file?, 'dark'?] — file di img/tenant, atau 'folder/file' di img/.
  // Tanpa file (logo belum ada) → kotaknya berisi nama brand.
  tenants: [
    ['Abaya Nafisah', 'abaya-nafisaah.webp'], ['Abayabaruku', 'abayabaruku.webp', 'dark'], ["Adiani Syar'i", 'adiani-syar-i.webp'],
    ['AKA Travel', 'aka-travel.webp'], ['Akhwatgoods.id', 'akhwatgoods-id.webp'], ['Al Hijaab', 'al-hijaab.webp'],
    ['Alfa Fitness', 'alfa-fitness.webp'], ['Alkahfi Tour & Travel', 'alkahfi-tour-travel.webp'], ['Amiin Travel', 'org/amiin-travel.webp'], ['An Noor Kitchen', 'an-noor-kitchen.webp'], ['Annurwear', 'annurwear.webp', 'dark'],
    ['Arbaqi', 'arbaqi-honey.webp'], ['Ayam Jukut Juragan', 'ayam-jukut-juragan.webp'], ['Baba Ari', 'baba-ari.webp'],
    ['Baraka Coffee Truck', 'baraka.webp'], ['Baz Store', 'baz-store.webp'], ['Boksa Bakso', 'boksa-bakso.webp'],
    ['Boksa Drink', 'boksa-drink.webp'], ['Buah Segar Medan', 'buah-segar-medan.webp'], ['Burger Kejam Tembung', 'burger-kejam.webp'],
    ['Cerita Cireng', 'cerita-cireng.webp'], ['Churros Faama.eat', 'churros-faama-eat.webp'], ['Dessert by Wedrinkeat', 'wedrinkeat.webp'], ['Dimsum Qoqom', 'dimsum-qoqom.webp'],
    ['Es Teh Poci', 'es-teh-poci-dispora.webp'], ['Es Teh Poci Letdsu', 'es-teh-poci-letdsu.webp'], ['Fastab Coffee', 'fastab-coffee.webp'], ['Fresh Juice Smoothies', 'fresh-juice-smoothies.webp'],
    ['GNG Shop', 'gng-shop.webp'], ['Goodfriends Co. & Coffee', 'goodfriends-co-coffee.webp'], ['Hamdalah Kitchen', 'hamdalah-kitchen.webp'], ['Hanya Pagi', 'sponsor/hanya-pagi.webp'], ['Hiru Koffee', 'hiru-koffee.webp'],
    ['House of Hurriyyah', 'house-of-hurriyyah.webp'], ['Itam.id', 'itam-id.webp'], ['Jajanan Umi Rina', 'jajanan-umi-rina.webp'], ['Jalan Bareng Kita Tour & Travel', 'jbk-wisata.webp'],
    ['Jawara Dimsum', 'jawara-dimsum.webp'], ['Jejak Lapar', 'jejak-lapar.webp'], ['Juragan Dimsum', 'juragan-dimsum.webp'],
    ['Jus.True', 'justrue.webp'], ['Kalila Dailywear', 'kalila-dailywear.webp'], ["Kalila Syar'i", 'kalila-syar-i.webp', 'dark'],
    ['Khansa Stores', 'khansa-stores.webp'], ['Khazanah Store', 'khazanah-store.webp'], ['Kitchyurie', 'kitchyurie.webp'],
    ['Koaki.idn', 'koaki-idn.webp'], ['Kopikuh', 'kopikuh.webp'], ['Kuna Patisserie', 'kuna-patisserie.webp'],
    ['Lagilah', 'lagilah.webp'], ['Little Maryamm', 'little-maryamm.webp'], ['Lupis Abu Razqa', 'lupis-abu-razqa.webp'],
    ['Mabit Management', 'sponsor/mabit-management.webp'], ['Mabit Tour', 'mabit-tour.webp'], ['Mahabbah Cake & Cookies', 'mahabbah-cake-cookies.webp'], ['Mamawiwa', 'mamawiwa.webp', 'dark'], ['Martabak Ardhy', 'martabak-ardhy.webp'],
    ['Mango Time', 'mango-time.webp'], ['MauLagi Cake & Dessert', 'maulagi-cake-dessert.webp'], ['Maya Salon Muslimah', 'maya-salon-muslimah.webp'],
    ['Mecca Luxury', 'mecca-luxury.webp'], ['Mie Ayam Abah Shafwah', 'mie-ayam-abah-shafwah.webp'], ['Miqot Medan', 'org/miqot.webp'], ['Muda Burger', 'muda-burger.webp'],
    ['Mumtaz Store', 'mumtaz-store.webp'], ['Nasi Lemak Malaysia Bangbro', 'nasi-lemak-malaysia-bangbro.webp'], ['Nasgor Basmati Rafka', 'nasgor-basmati-rafka.webp'], ['Nasgor Tiarbah', 'nasgor-tiarbah.webp'],
    ['Nasgor Wagyu Khalid', 'nasgor-wagyu-khalid.webp'], ['NIMERA', 'nimera.webp'], ['Omarabic', 'omarabic.webp'], ['Onbenk Smoothies', 'onbenk-smoothies.webp'],
    ['Pempek Nabil', 'pempek-nabil.webp'], ['Piknik Halal Tour', 'piknik-halal-tour.webp'], ['Poltekkes dr. Rusdi', 'poltekkes-dr-rusdi.webp'], ['Rafka Store', 'rafka-store.webp'], ['Ranuna', 'ranuna.webp'],
    ['Rasa Coffee', 'rasa-coffee.webp'], ['Rasyaad TV', 'rasyaad-tv.webp'], ['Rihlah Store', 'rihlah-store.webp'], ['Risol Mimi', 'risol-mimi.webp'], ['RS Sufina Aziz', 'org/rsu-sufina-aziz.webp'],
    ['Samase - Shahih Gallery', 'samase-shahih-gallery.webp'], ['Segerinajaa', 'segerinajaa.webp'], ['Shaffat Arabian Perfume', 'shaffat-parfum-arab-medan.webp'],
    ['Shawarma Al Masri', 'shawarma-al-masri.webp'], ['Shockelat', 'shockelat.webp'], ['Sirun Kebab', 'sirun-kebab.webp'], ['Sumotakomie Steak', 'sumotakomie-steak.webp'],
    ['SJP Haji & Umroh (PT. Solusindo Jaya Pratama)', 'sponsor/indonesia-mengaji.webp'], ['SnD Kitchenette', 'snd-kitchenette.webp'], ['Sundae Halalicious', 'sundae-halalicious.webp'], ['Teras Mbonk Drinks', 'teras-mbonk-drinks.webp'],
    ['Toko Kopi Sei Tuan', 'toko-kopi-sei-tuan.webp'], ['UMMECC', 'ummecc.webp'], ['Uwais Tour', 'uwais-tour.webp'], ['Warung Tiga Sekawan', 'warung-tiga-sekawan.webp'],
    ['Warung Ummu Aisyah', 'warung-ummu-aisyah.webp'],
    ['Youvieshop', 'youvieshop.webp'], ['YS (Yossi Soselisa)', 'yossi-soselisa.webp'], ['Yuriz.co.id', 'yuriz.webp'], ['Zayn Briyani', 'zayn-briyani.webp'],
  ],
  // Pemilik tenda yang TIDAK ingin ditampilkan di slider/daftar tenant (format
  // sama dengan tenants). Kosong: semua nama di dokumen panitia ada di tenants.
  boothOwners: [],
  // Pemilik tenda yang tetap tampil di denah walau 'brand' disembunyikan
  brandTetap: ['Rasyaad TV'],
  // Tautan situs — tampil di tooltip tenda terpilih & menjadikan logo
  // dengan nama yang sama di section penyelenggara (partners) sebagai link.
  links: {
    'Rasyaad TV': 'https://www.rasyaad.tv/',
    'Lajnah Dakwah Medan': 'https://www.facebook.com/lajnahdakwahmedan/',
    'Hanya Pagi': 'https://hanyapagi.com/',
    'SJP Wisata Tour & Travel': 'https://sjpwisata.com/',
    'SJP Haji & Umroh (PT. Solusindo Jaya Pratama)': 'https://sjpwisata.com/', // nama tendanya di denah
    'Uwais Tour': 'https://www.instagram.com/uwais.tour/',
    'SesuaiSunnah.com': 'https://sesuaisunnah.com/',
    'Medan Mengaji': 'https://www.instagram.com/medanmengaji/',
    'Masjid Al Muwahhidin': 'https://masjidmuwahhidin.com/',
    'Solidaritas Ambil Bagian': 'https://www.instagram.com/_sab.official/',
  },
  // Penempatan tenant di denah: [nama, tenda awal, tenda akhir?].
  // Sumber: dokumen panitia "Daftar Nomor Tenda Bazar MB9 (FAZIA TENDA)".
  // Nama WAJIB sama persis dengan daftar tenants / boothOwners di atas.
  // Satu tenda dua brand: tulis dua baris dengan nomor yang sama (urutan = urutan tampil).
  // Deretan hanya untuk tenda yang bersebelahan; tenda berjauhan: beberapa baris
  // (mis. Boksa di 78 & 86).
  placements: [
    // Subsidi
    ['Warung Ummu Aisyah', 1], ['Amiin Travel', 2], ['Miqot Medan', 3], ['Hamdalah Kitchen', 4],
    ['Fresh Juice Smoothies', 4], ['Shockelat', 5], ['Zayn Briyani', 6], ['Jejak Lapar', 7], ['Arbaqi', 8],
    ['Alfa Fitness', 9], ['Nasi Lemak Malaysia Bangbro', 10], ['Sumotakomie Steak', 11],
    ['Onbenk Smoothies', 11], ['Piknik Halal Tour', 12, 14],
    // Non-Food
    ['House of Hurriyyah', 15, 16], ['Rihlah Store', 17, 18], ['Ranuna', 17, 18], ['AKA Travel', 19],
    ['Mabit Management', 54], ['Mabit Tour', 55], ['Uwais Tour', 56], ['Youvieshop', 57],
    ['SJP Haji & Umroh (PT. Solusindo Jaya Pratama)', 58, 59], ['Khazanah Store', 60, 61], ['Abaya Nafisah', 62], ['Yuriz.co.id', 63],
    ['Jalan Bareng Kita Tour & Travel', 64], ['Khansa Stores', 65], ['Baz Store', 65], ['Annurwear', 66],
    ['Itam.id', 66], ['Mecca Luxury', 67], ['Samase - Shahih Gallery', 68], ['Shaffat Arabian Perfume', 87],
    ['Little Maryamm', 87], ['Rafka Store', 88], ['Mumtaz Store', 89], ['Al Hijaab', 90], ['Koaki.idn', 91],
    ['Abayabaruku', 92], ['Maya Salon Muslimah', 93], ["Adiani Syar'i", 94, 95],
    // Food (31–32 Rasyaad TV, 33 tenda sekolah)
    ['Baraka Coffee Truck', 20], ['Buah Segar Medan', 21], ['Goodfriends Co. & Coffee', 22], ['Risol Mimi', 23],
    ['Segerinajaa', 23], ['Muda Burger', 24], ['Toko Kopi Sei Tuan', 25], ['Sundae Halalicious', 26],
    ['Es Teh Poci', 27], ['Lupis Abu Razqa', 27], ['Warung Tiga Sekawan', 28], ['MauLagi Cake & Dessert', 29],
    ['Kitchyurie', 30], ['Rasyaad TV', 31, 32], ['RS Sufina Aziz', 33], ['Poltekkes dr. Rusdi', 33],
    ['Burger Kejam Tembung', 34], ['Ayam Jukut Juragan', 35], ['Jus.True', 35], ['Nasgor Tiarbah', 36],
    ['Lagilah', 37], ['Jawara Dimsum', 38], ['SnD Kitchenette', 39], ['Pempek Nabil', 40],
    ['An Noor Kitchen', 41], ['Es Teh Poci Letdsu', 41], ['Mamawiwa', 42], ['Dessert by Wedrinkeat', 43],
    ['Sirun Kebab', 44], ['Teras Mbonk Drinks', 44], ['GNG Shop', 45], ['Kuna Patisserie', 46],
    ['Rasa Coffee', 46], ['Jajanan Umi Rina', 47], ['Mie Ayam Abah Shafwah', 47], ['Hiru Koffee', 48],
    ['Nasgor Wagyu Khalid', 49], ['Omarabic', 49], ['Churros Faama.eat', 50], ['Nasgor Basmati Rafka', 51],
    ['Shawarma Al Masri', 52], ['Cerita Cireng', 52], ['Fastab Coffee', 53], ['Mahabbah Cake & Cookies', 53],
    // VIP / sponsor
    ['NIMERA', 69, 70], ['YS (Yossi Soselisa)', 71], ['Hanya Pagi', 72, 73], ['Martabak Ardhy', 74],
    ['Akhwatgoods.id', 75], ['UMMECC', 76, 77], ['Boksa Drink', 78], ['Boksa Bakso', 78],
    ['Alkahfi Tour & Travel', 79, 80], ['Kopikuh', 81], ['Baba Ari', 81], ["Kalila Syar'i", 82],
    ['Kalila Dailywear', 82], ['Dimsum Qoqom', 83], ['Juragan Dimsum', 84], ['Mango Time', 85],
    ['Boksa Drink', 86], ['Boksa Bakso', 86],
  ],

  partners: [
    {
      group: 'Dipersembahkan Oleh',
      logos: [
        ['Lajnah Dakwah Medan', 'assets/img/org/logo-lajnah.webp'],
        ['Rasyaad TV', 'assets/img/org/logo-rasyaad-tv.webp'],
      ],
    },
    {
      group: 'Sponsor',
      logos: [
        ['Hanya Pagi', 'assets/img/sponsor/hanya-pagi.webp'],
        ['SJP Wisata Tour & Travel', 'assets/img/sponsor/indonesia-mengaji.webp'],
        ['Mabit Management', 'assets/img/sponsor/mabit-management.webp'],
        ['Sanobar Foundation', 'assets/img/sponsor/sanobar-foundation.webp'],
        ['Dimsum Qoqom', 'assets/img/sponsor/dimsum-qoqom.webp', 'dark'], // transparan + tulisan putih
        // HIDE: tidak ada di folder "Logo Sponsor" baru (pindah ke folder Logo Tenant)
        // ['Uwais Tour', 'assets/img/sponsor/uwais-tour.webp'],
      ],
    },
    {
      group: 'Didukung Oleh',
      marquee: true, // banyak logo → tampil auto-slide (lihat tenant.js)
      logos: [
        ['SesuaiSunnah.com', 'assets/img/org/logo-sesuaisunnah.webp'],
        ['Medan Mengaji', 'assets/img/org/logo-medangmengaji.webp'],
        ['Masjid Al Muwahhidin', 'assets/img/org/logo-masjid-al-muwahhidin.webp'],
        ['Solidaritas Ambil Bagian', 'assets/img/org/logo-sab-hitam.webp'],
        ['Amiin Travel', 'assets/img/org/amiin-travel.webp'],
        ['Alfa Fitness', 'assets/img/org/alfa-fitness.webp'],
        ['Babykha House', 'assets/img/org/babykha-house.webp'],
        ['Di Art Projects', 'assets/img/org/di-art-projects.webp'],
        ['Trihenna', 'assets/img/org/trihenna.webp'],
        ['KBBN', 'assets/img/org/kbbn.webp'],
        ['Koffie Kaart', 'assets/img/org/koffie-kaart.webp'],
        ['SMEC', 'assets/img/org/smec.webp'],
        ['Miqot', 'assets/img/org/miqot.webp'],
        ['Mitra Media Premier', 'assets/img/org/mitra-media-premier.webp'],
        ['Pelangi Advertising', 'assets/img/org/pelangi-advertising.webp'],
        ['Piknik Halal Tour', 'assets/img/org/piknik-halal-tour.webp'],
        ['PMI Medan', 'assets/img/org/pmi-medan.webp'],
        ['RSU Sufina Aziz', 'assets/img/org/rsu-sufina-aziz.webp'],
        ['Maulaa Wedding', 'assets/img/org/maulaa-wedding.webp'],
        ['Yuriz', 'assets/img/org/yuriz.webp'],
        ['Ziijah', 'assets/img/org/ziijah.webp'],
        ['Oksi Rayi', 'assets/img/org/oksi-rayi.webp'],
        ['MSM — Makeup Syari Medan', 'assets/img/org/msm-makeup-syari-medan.webp'],
        ['Islamic Bride', 'assets/img/org/islamic-bride.webp'],
        ['Make up Nafiran', 'assets/img/org/make-up-nafiran.webp'],
        ['Henna by Ochatouch', 'assets/img/org/henna-by-ochatouch.webp'],
      ],
    },
  ],
};
