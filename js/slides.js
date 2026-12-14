/* Isi 23 slide. Angka & struktur diagram mengikuti materi Bab 12 (PPTX dosen / Chaffey). */

/* ====== UBAH IDENTITAS KELOMPOK DI SINI ====== */
const GROUP = {
  name: 'Kelompok 6',
  members: [
    ['Syaif Firdaus Nuzula', '23420082'],
    ['Muhammad Ilhami Yudis H.S.', '23420097'],
    ['Mochamad Radit Safta Afreazal', '23420105'],
    ['Jovant Arryzona Putra Pramudya', '24420114'],
  ],
};

/* ====== helper ====== */
const C = 'assets/cutouts/';
const img = (n, cls = '', style = '') => `<img src="${C}${n}.png" alt="" class="px ${cls}" style="${style}">`;
/* sprite: pembungkus = animasi masuk (bounce), gambar = idle bobbing */
const spr = (n, h, o = {}) => `<figure class="spr ${o.cls || ''}" style="--d:${o.d ?? 900}ms;${o.style || ''}">${o.bubble ? `<figcaption>${o.bubble}</figcaption>` : ''}${img(n, '', `height:${h}px`)}</figure>`;
const rv = d => `rv" style="--d:${d}ms`;
const head = (no, title, sub, stat) => `
  <div class="s-head s-${stat}"><span class="s-no">${no}</span><div><h2>${title}</h2><p>${sub}</p></div><span class="badge b-${stat}">${{ tech: 'TECH', usab: 'USABILITY', aes: 'AESTHETIC', mkt: 'MARKETING', risk: 'PANIC / RISK' }[stat]}</span></div>`;
const prose = (ps, extra = '') => `<article class="panel prose ${rv(180)}">${ps.map(p => `<p>${p}</p>`).join('')}${extra}</article>`;
const hud = (title, body, d = 360, cls = '') => `<div class="panel hudwin ${cls} ${rv(d)}"><h3>${title}</h3><div class="hw-body">${body}</div></div>`;
/* bar animasi: w = persen panjang */
const bar = (label, w, val, color, cls = '') => `<div class="bar ${cls}"><span class="bl">${label}</span><span class="bt"><i class="fill" data-w="${w}" style="background:${color}"></i></span><b>${val}</b></div>`;
const roster = () => GROUP.members.map(([n, id]) => `<li><span>${n}</span><b>${id}</b></li>`).join('');

const TECH = '#2EC4B6', USAB = '#2ECC71', AES = '#9B5DE5', MKT = '#FF9F1C', RISK = '#E71D36';

/* ====== data diagram ====== */
const PHASES = ['Plan', 'Analysis', 'Design', 'Develop', 'Test', 'Release'];
const cycle = vertical => PHASES.map((p, i) => `<i class="ph ph${i}">${vertical ? `<em>${p}</em>` : p}</i>`).join('');

const TESTS = [
  ['Developer tests', 'Pengujian pada tingkat kode program oleh pengembang untuk memverifikasi tiap modul.'],
  ['Feasibility testing', 'Pengujian pendekatan baru di awal proyek untuk memastikan kelayakan pengalaman pengguna.'],
  ['Module / component tests', 'Pengujian black-box guna memastikan tiap modul menghasilkan output yang tepat dari input tertentu.'],
  ['Integration testing', 'Pengujian interaksi serta pertukaran data antarkelompok modul yang saling terhubung.'],
  ['System testing', 'Pengujian menyeluruh terhadap interaksi seluruh modul di dalam sistem terpadu.'],
  ['Database transaction testing', 'Memastikan koneksi ke basis data berhasil dan setiap transaksi dieksekusi secara akurat.'],
  ['Performance / capacity testing', 'Mengukur kecepatan serta ketahanan respons sistem ketika menerima beban trafik tinggi.'],
  ['Usability & accessibility testing', 'Memastikan sistem mudah digunakan, mengikuti desain berpusat pengguna, dan memenuhi aksesibilitas.'],
  ['Acceptance tests', 'Validasi akhir untuk memastikan sistem layak diterima oleh pihak yang memesannya.'],
  ['Content / copy testing', 'Menguji kelayakan serta daya tarik naskah situs dari sudut pandang pemasaran.'],
];

/* indikator 1–5 di bawah ini ilustrasi relatif dari uraian Tabel 12.2, bukan angka buku */
const CUTOVER = [
  ['Immediate cutover', 'Berpindah langsung dari sistem lama ke baru pada satu tanggal.', 'Proses paling cepat dengan biaya terendah', 'Risiko tinggi; gangguan besar bila terjadi error serius', 5, 1, 5],
  ['Parallel running', 'Sistem lama dan baru berjalan bersamaan dalam satu periode.', 'Risiko gangguan lebih rendah dari immediate cutover', 'Lebih lambat dan berbiaya operasional lebih tinggi', 2, 4, 2],
  ['Phased implementation', 'Modul sistem baru diaktifkan bertahap dan berurutan.', 'Kompromi seimbang antara metode 1 dan 2', 'Sulit secara teknis karena ketergantungan antarmodul', 3, 3, 3],
  ['Pilot system', 'Uji coba implementasi dilakukan terbatas sebelum rilis luas.', 'Penting untuk peluncuran skala nasional / multinasional', 'Harus dikombinasikan dengan metode migrasi lain', 2, 3, 2],
  ['Perpetual beta', 'Fungsionalitas baru dirilis modular secara berkelanjutan.', 'Dipakai penyedia layanan on-demand seperti mesin pencari', 'Error lolos berdampak luas, namun cepat diperbarui', 4, 2, 4],
];
const pips = (n, color) => `<span class="pips">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'fill' : 'off'}" ${i <= n ? 'data-w="100"' : ''} style="--c:${color}"></i>`).join('')}</span>`;

const FEEDS = [
  ['1', 'Blog rutin di hub', 'Tagging menaikkan visibilitas artikel pada topik relevan'],
  ['2', 'RSS Feed', 'Umpan otomatis ke Feedburner lengkap dengan analitik'],
  ['3', 'Twitter perusahaan', 'Twitterfeed + interaksi manual; share dilacak via bitly'],
  ['4', 'Halaman Facebook', 'Pantau Facebook Insights; app lain memengaruhi EdgeRank'],
  ['5', 'LinkedIn / Google+', 'LinkedIn Insights; Hootsuite bertag Google Analytics'],
  ['6', 'Email Newsletter', 'Artikel terpopuler berkala, dilacak Google Analytics'],
];

const REVIEW = [
  ['Brand Manager', 'menulis naskah', '1', 'marketer'], ['Web Manager', 'meninjau naskah', '2', 'developer'], ['Marketing Manager', 'meninjau naskah', '2', 'manager'],
  ['Legal Dept', 'meninjau naskah', '2', 'rival'], ['Test site', 'naskah diterapkan', '3,4', 'ico-globe'], ['Brand Manager', 'meninjau test site', '5', 'marketer'],
  ['Web Manager', 'meninjau test site', '5', 'developer'], ['Test site', 'naskah diperbarui', '6', 'ico-globe'], ['LIVE', 'naskah baru tayang', '6', 'ico-boost'],
];

const ATTR = [ /* [x%, y%, hambatan, fase] posisi mengikuti Gambar 12.8 */
  [5.6, 92.5, 'Salah target audiens', 0], [8.4, 88.7, 'Pesan pemasaran tidak jelas', 0], [15.9, 78.7, 'Halaman lambat dimuat', 0],
  [25.6, 65.8, 'Tampilan tidak menarik', 1], [33, 56, 'Navigasi situs kikuk', 1], [43, 42.5, 'Tak ada info stok real-time', 1],
  [46.2, 38.2, 'Pemilihan produk menyulitkan', 2], [58.8, 29.1, 'Harga tidak kompetitif', 2], [62, 26.5, 'Ongkos kirim mahal', 2],
  [74, 18.4, 'Validasi kartu gagal', 3], [86.5, 11.5, 'Tak ada notifikasi email', 3], [90.5, 8.6, 'Pengiriman gagal', 3],
];
const PHASE_NAMES = ['Acquisition', 'First impressions', 'Product selection', 'Payment & fulfilment'];

const COMBOS = [ /* Gambar 12.16 */
  ['1', ['V3', 'V2', 'V4', 'V3', 'V1'], 14.11], ['2', ['V3', 'V3', 'V4', 'Def', 'Def'], 14.09], ['3', ['V6', 'V3', 'V4', 'Def', 'Def'], 11.15],
  ['4', ['V3', 'V3', 'V2', 'Def', 'V3'], 10.57], ['Default', ['V3', 'V2', 'Def', 'Def', 'Def'], 0],
];
const MAXY = { A: 'Judul tarif & instruksi pilihan', B: 'Opsi perjalanan & asuransi', C: 'Informasi syarat & bagasi', D: 'Tombol Continue', E: 'Tabel pilihan harga' };
/* posisi hotspot pada gambar asli 800×606: [x, y, w, h] */
const HOT = { A: [22, 44, 246, 54], B: [24, 298, 124, 24], C: [24, 426, 498, 10], D: [424, 527, 106, 48], E: [22, 102, 500, 28] };

/* ====== SLIDES ====== */
const SLIDES = [
/* 1 */ { stage: 1, short: 'Cover — Press Start', cls: 'cover', tip: 'Selamat datang! Mari pelajari bagaimana layanan bisnis digital diluncurkan dan dioptimalkan.', html: `
  <div class="cover-left">
    ${img('logo', `logo ${rv(80)}`)}
    <div class="panel cover-card ${rv(260)}">
      <span class="kicker">STRATEGI E-BISNIS</span>
      <h1><small>CHAPTER 12</small>DIGITAL BUSINESS SERVICE IMPLEMENTATION AND OPTIMISATION</h1>
      <h4>Implementasi dan Optimalisasi Layanan Bisnis Digital</h4>
    </div>
    <button type="button" class="start ${rv(620)}" data-go="1">▶ START PRESENTATION</button>
  </div>
  <div class="cover-right">
    ${spr('founders', 520, { d: 520, cls: 'hero' })}
    <div class="desk">${spr('pc-red', 150, { d: 780 })}${spr('pc-green', 160, { d: 880 })}${spr('ico-coins', 90, { d: 980, cls: 'pulse' })}</div>
  </div>` },

/* 2 */ { stage: 1, short: 'Anggota Kelompok 6', tip: 'Perkenalan tim penyusun materi Chapter 12 dari Kelompok 6.', html: `
  ${head('02', 'Anggota Kelompok 6', 'Tim penyusun presentasi · Strategi E-Bisnis Chapter 12', 'tech')}
  <div class="team-stage">
    <div class="panel hudwin team-card ${rv(220)}">
      <h3>TIM PENYUSUN · ${GROUP.name.toUpperCase()}</h3>
      <div class="hw-body team-grid">
        ${GROUP.members.map(([n, id], i) => {
          const cols = [TECH, USAB, AES, MKT];
          return `<div class="member-box ${rv(320 + i * 90)}" style="border-top-color:${cols[i]}"><span class="m-no" style="background:${cols[i]}">0${i + 1}</span><div><b>${n}</b><small>NPM ${id}</small></div></div>`;
        }).join('')}
      </div>
    </div>
  </div>
  ${spr('founders', 190, { style: 'left:28px;bottom:0', d: 650 })}
  ${spr('team-trio', 168, { style: 'right:28px;bottom:0', d: 780, bubble: 'Siap presentasi!' })}` },

/* 3 */ { stage: 1, short: 'Pengantar Chapter 12 & hasil belajar', tip: 'Rancangan sistem baru memberi manfaat nyata saat berhasil diluncurkan secara aman dan terus disempurnakan.', html: `
  ${head('03', 'Implementasi &amp; Optimalisasi Layanan Digital', 'Pengantar Chapter 12 dan hasil belajar', 'tech')}
  <div class="grid g-55">
    ${prose([
      'Implementasi layanan bisnis digital mewujudkan rancangan sistem menjadi aplikasi yang siap digunakan pelanggan (<i>Go-Live</i>). Proses ini mencakup pengadaan perangkat lunak, pengujian berlapis, serta perpindahan terkendali dari sistem lama.',
      'Setelah aplikasi beroperasi, perusahaan tetap perlu menjaga mutu konten agar relevan bagi pelanggan. Visibilitas di mesin pencari dan pengukuran kinerja juga terus dijalankan sebagai dasar penyempurnaan layanan secara berkelanjutan.'
    ])}
    <div class="col">
      ${hud('QUEST MAP CHAPTER 12', `<div class="quest">${[['1', 'AKUISISI', TECH], ['2', 'UJI', USAB], ['3', 'MIGRASI', RISK], ['4', 'KELOLA', AES], ['5', 'UKUR', MKT]].map(([n, t, col], i) => `<div class="qnode ${rv(380 + i * 90)};border-top-color:${col}"><small>QUEST ${n}</small><b>${t}</b></div>`).join('')}</div>`, 320)}
      ${hud('3 HASIL BELAJAR', `<ol class="goals"><li><b style="background:${TECH}">1</b><span>Menyusun rencana untuk <em>meminimalkan risiko</em> pada fase peluncuran aplikasi bisnis digital.</span></li><li><b style="background:${AES}">2</b><span>Menentukan proses <em>optimalisasi sistem</em> bisnis digital yang efektif.</span></li><li><b style="background:${MKT}">3</b><span>Merancang pengukuran &amp; peningkatan efektivitas aplikasi <em>sisi penjualan</em> dengan <em>web analytics</em>.</span></li></ol>`, 480, 'grow')}
    </div>
  </div>
  ${spr('founder-f', 146, { style: 'right:26px;bottom:0', bubble: 'Blueprint siap!' })}
  ${spr('whiteboard', 112, { style: 'right:200px;bottom:0', d: 1050 })}` },

/* 4 */ { stage: 1, short: 'Masalah manajemen & ruang lingkup', tip: 'Empat pertanyaan strategis manajemen menjadi peta jalan seluruh proses implementasi hingga evaluasi.', html: `
  ${head('04', 'Masalah Manajemen &amp; Ruang Lingkup Implementasi', 'Apa yang harus diputuskan manajer sebelum dan sesudah peluncuran?', 'tech')}
  <div class="grid g-45">
    ${prose([
      'Keberhasilan implementasi e-business bergantung pada keputusan manajerial sebelum aplikasi diluncurkan. Manajer perlu menyiapkan langkah pengendalian risiko kegagalan sistem, memilih platform yang sesuai kebutuhan bisnis, serta mengatur peralihan dari sistem lama tanpa mengganggu pelayanan pelanggan.',
      'Sesudah peluncuran, pemantauan tetap dijalankan untuk menilai apakah layanan digital sudah bekerja sesuai target perusahaan. Keenam modul di sebelah kanan merangkum cakupan utama yang perlu dikelola pada tahap ini.'
    ])}
    <div class="col">
      ${hud('CEO MANAGEMENT BRIEFING', `<div class="brief">${['Tindakan apa yang dapat meminimalkan <b>risiko implementasi</b>?', 'Bagaimana memilih <b>sistem yang paling tepat</b>?', 'Bagaimana mencapai <b>transisi</b> dari sistem lama ke sistem bisnis digital baru?', 'Teknik apa yang tersedia untuk <b>mengukur &amp; mengoptimalkan</b> layanan?'].map((q, i) => `<div class="${rv(450 + i * 130)}"><i>Q${i + 1}</i><span>${q}</span></div>`).join('')}</div>`, 320)}
      ${hud('6 MODUL IMPLEMENTASI', `<div class="mods">${[['Teknik akuisisi', TECH], ['Alat implementasi situs', TECH], ['Manajemen &amp; pembaruan konten', AES], ['Pergantian sistem', RISK], ['Lokalisasi', MKT], ['Evaluasi &amp; pemantauan', USAB]].map(([m, c], i) => `<div class="${rv(900 + i * 90)};border-top-color:${c}">${m}</div>`).join('')}</div>`, 700, 'grow has-spr')}
    </div>
  </div>
  ${spr('ceo', 150, { style: 'right:28px;bottom:0', cls: 'pop', bubble: `${img('ico-question', '', 'height:30px')} ${img('ico-bulb', '', 'height:30px')}` })}` },

/* 5 */ { stage: 1, short: 'Metodologi pengembangan perangkat lunak', tip: 'Semakin pendek siklus iterasinya, semakin cepat tim merespons umpan balik dan perubahan pasar digital.', html: `
  ${head('05', 'Metodologi Pengembangan Perangkat Lunak Alternatif', 'Diadaptasi dari Shore &amp; Warden (2008)', 'tech')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Pada model <b>Waterfall</b>, seluruh tahapan berjalan berurutan selama 3 sampai 24 bulan sehingga umpan balik pengguna baru diterima di akhir proyek. Model <b>Prototyping</b> mempercepat evaluasi tersebut lewat siklus berulang setiap 1 sampai 3 bulan agar rancangan awal dapat segera dikoreksi.'])}
      ${prose(['Pendekatan <b>Agile (XP)</b> memadatkan perencanaan, analisis, desain, pengkodean, hingga pengujian ke dalam <i>timebox</i> satu minggu. Tiap iterasi menghasilkan <i>candidate release</i> sehingga tim pengembang dapat langsung menyesuaikan fitur apabila kebutuhan pasar berubah.'])}
    </div>
    ${hud('TIMELINE KOMPARATIF 3 JALUR <span class="legend">▼ candidate release</span>', `
      <div class="lane"><b>(a) Waterfall</b><div class="track wf">${cycle()}<u style="left:83.33%">▼</u></div><small style="width:83.33%">◀── 3 sampai 24 bulan ──▶</small></div>
      <div class="lane"><b>(b) Prototyping</b><div class="track pt">${[0, 1, 2].map(() => `<div class="cyc">${cycle(true)}</div>`).join('')}<u style="left:33.33%">▼</u><u style="left:66.66%">▼</u><u style="left:99%">▼</u></div><small class="thirds"><span>◀ 1–3 bulan ▶</span><span>◀ 1–3 bulan ▶</span><span>◀ 1–3 bulan ▶</span></small></div>
      <div class="lane"><b>(c) Agile (XP)</b><div class="track ag">${Array.from({ length: 30 }, (_, i) => `<i style="--n:${i}"><s>▼</s><em>Iterasi</em></i>`).join('')}</div>
        <div class="zoom"><span class="zl">1 iterasi =</span><i class="ph ph0">Plan</i><div><i class="ph ph1">Analysis</i><i class="ph ph2">Design</i><i class="ph ph3">Develop</i><i class="ph ph4">Test</i></div><i class="ph ph5">Release</i><span class="zr">◀ timebox 1 minggu ▶</span></div></div>`, 320, 'timeline')}
  </div>
  ${spr('developer', 128, { style: 'right:34px;bottom:0', bubble: 'Sprint!' })}` },

/* 6 */ { stage: 1, short: 'Opsi akuisisi sistem', tip: 'Pilih metode akuisisi dengan menimbang anggaran, kecepatan peluncuran, dan keunikan proses bisnis.', html: `
  ${head('06', 'Opsi Akuisisi Sistem Bisnis Digital', 'Membangun, membeli, berlangganan, atau menyesuaikan?', 'tech')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Sistem <b>Bespoke</b> dibangun dari awal untuk menyesuaikan proses bisnis yang unik, tetapi menuntut biaya serta waktu pengerjaan paling tinggi. Pilihan yang lebih cepat adalah <b>Off-the-Shelf</b>, yaitu membeli paket siap pakai dari vendor yang umumnya dijalankan lewat penyedia layanan aplikasi.'])}
      ${prose(['Pada opsi <b>Hosted SaaS</b>, pengguna cukup masuk memakai akun karena seluruh aplikasi dan basis data dikelola di server pihak ketiga. Adapun pengembangan <b>Tailored</b> memanfaatkan sistem paket sebagai fondasi lalu memodifikasinya agar selaras dengan alur kerja organisasi.'])}
    </div>
    <div class="shop">${[
      ['Bespoke', 'Dibangun dari nol', 'pc-red', 95, 20, 100],
      ['Off-the-Shelf', 'Paket dari vendor', 'pc-white', 45, 75, 35],
      ['Hosted SaaS', 'Di server pihak ketiga', 'server-rack', 30, 95, 25],
      ['Tailored', 'Paket yang dikustomisasi', 'pc-green', 65, 55, 70],
    ].map(([n, d, s, cost, speed, flex], i) => `<div class="panel item ${rv(360 + i * 120)}" data-pick="shop"><h3>${n}</h3><div class="item-art">${img(s)}</div><p>${d}</p>${bar('BIAYA', cost, '', RISK, 'mini')}${bar('CEPAT', speed, '', USAB, 'mini')}${bar('FLEKSIBEL', flex, '', AES, 'mini')}</div>`).join('')}</div>
    <p class="note">TECH UPGRADE SHOP · bar = ilustrasi perbandingan relatif untuk diskusi, bukan data dari buku.</p>
  </div>
  ${spr('ico-coins', 42, { style: 'right:30px;bottom:-6px', cls: 'pulse' })}` },

/* 7 */ { stage: 1, short: 'Membeli CMS & kerangka kerja aplikasi', tip: 'Studi kasus Diageo (5 portal dalam 6 minggu) membuktikan keunggulan kecepatan penerapan CMS siap pakai.', html: `
  ${head('07', 'Keunggulan Membeli CMS &amp; Kerangka Kerja Aplikasi Web', 'Studi kasus Diageo &amp; survei kerangka kerja aplikasi web', 'tech')}
  <div class="grid g-45">
    <div class="col">
      ${prose([
        'Membeli perangkat lunak <b>CMS</b> siap pakai memberi banyak pilihan vendor, fitur bawaan yang rutin diperbarui, serta opsi hosting internal maupun eksternal. Biaya awal dan pembaruannya cenderung lebih rendah, sementara kapasitasnya lebih siap menampung jumlah pengguna yang besar.',
        'Kecepatan penerapan paket ini tampak pada kasus <b>Diageo</b> yang berhasil merilis lima portal dalam enam minggu. Di sisi infrastruktur aplikasi, survei <i>Fortune 1000</i> tahun 2007 oleh Port80 mencatat dominasi platform Microsoft sebesar 51,5 persen.'
      ])}
      <div class="panel highlight has-spr-s ${rv(520)}"><b>DIAGEO</b><div><strong><span data-count="5">0</span> portal</strong> dalam <strong><span data-count="6">0</span> minggu</strong><small>Bukti cepatnya penerapan CMS paket dalam bentuk dasar</small></div></div>
    </div>
    ${hud('FORTUNE 1000 FRAMEWORKS (2007)', `<div class="bars big">
      ${bar('Microsoft<small>ASP.NET, ASP</small>', 51.5 / 55 * 100, '51,5%', TECH)}${bar('Java<small>J2EE, JSP, dll.</small>', 12.7 / 55 * 100, '12,7%', USAB)}${bar('PHP', 6 / 55 * 100, '6,0%', AES)}${bar('ColdFusion', 3.2 / 55 * 100, '3,2%', MKT)}${bar('Perl', 1.9 / 55 * 100, '1,9%', '#FFD147')}${bar('Python', .5, '0,2%', RISK)}</div>
      <p class="src">Sumber: Port80 Software · skala bar 0–55%</p><div class="rig">${spr('server-rack', 150, { d: 1000, style: 'position:static' })}${spr('developer', 135, { d: 1100, style: 'position:static', bubble: '51,5%!' })}</div>`, 320)}
  </div>` },

/* 8 */ { stage: 2, short: 'Pengujian sistem e-commerce', tip: 'Menangkap bug sejak tahap pengujian internal jauh lebih murah daripada kehilangan kepercayaan pelanggan.', html: `
  ${head('08', 'Pengujian Sistem E-Commerce Sebelum Peluncuran', 'Sepuluh jenis pengujian sebelum peluncuran', 'usab')}
  <div class="grid g-34">
    ${prose([
      'Pengujian bertahap dilakukan sebelum situs dibuka untuk publik agar kesalahan teknis tidak dialami langsung oleh pelanggan. Pemeriksaan dimulai dari uji kode pengembang, uji kelayakan pengalaman pengguna, uji modul <i>black-box</i>, hingga pengujian integrasi antarkomponen.',
      'Tahap selanjutnya mengecek ketepatan transaksi basis data serta kecepatan sistem saat menerima beban trafik tinggi. Situs juga diuji kemudahan pakai dan aksesibilitasnya sesuai prinsip <b>Chapter 11</b>, diikuti uji penerimaan pemesan serta uji naskah pemasaran.'
    ])}
    ${hud(`10-STAGE BUG HUNT CHECKLIST ${img('ico-bug', 'inl')}`, `<div class="hunt">${TESTS.map(([n, d], i) => `<div class="${rv(430 + i * 100)}"><i>✔</i><div><b>${i + 1}. ${n}</b><span>${d}</span></div></div>`).join('')}</div>`, 320, 'has-spr-s')}
  </div>
  ${spr('qa', 88, { style: 'right:130px;bottom:0' })}
  ${spr('ico-bug', 54, { style: 'right:44px;bottom:6px', cls: 'wiggle', d: 1200 })}` },

/* 9 */ { stage: 2, short: 'Metode pergantian sistem / migrasi', tip: 'Tentukan metode pergantian sistem berdasarkan tingkat toleransi risiko dan anggaran bisnis.', html: `
  ${head('09', 'Metode Pergantian Sistem / Migrasi', 'Keuntungan dan kelemahan lima metode migrasi', 'risk')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Perpindahan ke sistem baru melalui <b>Immediate cutover</b> berlangsung paling cepat dan murah, namun membawa risiko gangguan terbesar jika muncul error serius. Sebaliknya, <b>Parallel running</b> menjalankan sistem lama dan baru secara bersamaan sehingga jauh lebih aman, walau memakan waktu dan biaya lebih tinggi.'])}
      ${prose(['Sebagai jalan tengah, <b>Phased implementation</b> mengaktifkan modul secara bertahap dan <b>Pilot system</b> melakukan uji coba terbatas sebelum peluncuran luas. Adapun <b>Perpetual beta</b> merilis pembaruan fitur secara modular dan terus-menerus.'])}
    </div>
    ${hud('MATRIKS 5 JALUR MIGRASI', `<table class="tbl cut"><thead><tr><th>Metode</th><th class="good">Keuntungan utama</th><th class="bad">Kelemahan utama</th><th>SPEED</th><th>COST</th><th>PANIC RISK</th></tr></thead><tbody>${CUTOVER.map(([n, d, a, k, sp, co, ri], i) => `<tr class="${rv(430 + i * 110)}" data-pick="cut"><td><b>${i + 1}. ${n}</b><small>${d}</small></td><td>${a}</td><td>${k}</td><td>${pips(sp, TECH)}</td><td>${pips(co, MKT)}</td><td>${pips(ri, RISK)}</td></tr>`).join('')}</tbody></table>`, 320)}
    <p class="note">Indikator SPEED / COST / PANIC RISK adalah ilustrasi relatif dari uraian kelima metode.</p>
  </div>
  ${spr('server-rack', 42, { style: 'right:100px;bottom:-8px' })}
  ${spr('developer', 42, { style: 'right:30px;bottom:-8px', d: 1050 })}` },

/* 10 */ { stage: 3, short: 'SEO & faktor SERP Google', tip: 'Layanan digital yang andal tetap membutuhkan visibilitas SEO agar mudah ditemukan calon pelanggan.', html: `
  ${head('10', 'Optimalisasi Mesin Pencari (SEO) &amp; Faktor SERP Google', 'Bagaimana pelanggan menemukan layanan lewat pencarian organik', 'mkt')}
  <div class="grid g-45">
    ${prose([
      'Layanan digital yang sudah aktif perlu mudah ditemukan calon pelanggan melalui hasil pencarian organik di Google (<i>SERP</i>). Dalam menyusun urutan peringkat situs, mesin pencari menilai lebih dari <b>200 faktor</b> yang terbagi ke dalam beberapa kelompok sinyal.',
      'Optimasi <b>On-Page</b> berfokus pada metadata, isi dokumen, dan penambahan halaman baru di situs sendiri, sedangkan optimasi <b>Off-Page</b> membangun tautan masuk (<i>backlinks</i>) serta tautan internal. Faktor perilaku pengguna dari toolbar dan penyaring spam juga ikut menentukan peringkat akhir.'
    ])}
    ${hud('RADAR 200+ SERP FACTORS', `<div class="radar"><div class="rings"><i></i><i></i><i></i><u></u></div><div class="core"><b><span data-count="200">0</span>+</b><small>FAKTOR</small></div>
      <div class="rn n1 ${rv(560)}"><h5>ON-PAGE</h5>Metadata dokumen<br>Konten dokumen<br>Pembuatan halaman baru</div>
      <div class="rn n2 ${rv(700)}"><h5>OFF-PAGE</h5>Membangun tautan<br>Backlink / inbound link<br>+ tautan internal</div>
      <div class="rn n3 ${rv(840)}"><h5>PERILAKU</h5>Perilaku pengguna<br>Popularitas situs (data toolbar)</div>
      <div class="rn n4 ${rv(980)}"><h5>FILTER SPAM</h5>Penyaring praktik manipulatif</div></div>`, 320, 'has-spr')}
  </div>
  ${spr('marketer', 128, { style: 'right:30px;bottom:0', bubble: 'Naik ke #1!' })}` },

/* 11 */ { stage: 3, short: 'Prioritas ranking: On vs Off-Page', tip: 'Fokuskan sumber daya pada elemen berbobot tertinggi: tag <title> (4,9) dan anchor text (4,4).', html: `
  ${head('11', 'Prioritas Faktor Peringkat SEO: On-Page vs Off-Page', 'Skor kepentingan skala 5 · SEOmoz Search Ranking Factors', 'mkt')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Berdasarkan studi bobot peringkat dari <i>SEOmoz</i>, optimasi <b>On-Page</b> paling efektif bila dipusatkan pada kata kunci di tag &lt;title&gt; dengan nilai 4,9 dari 5, diikuti kepadatan kata kunci dan penggunaan heading. Sebaliknya, tag <i>meta keywords</i> hanya mendapat nilai 1 dari 5.'])}
      ${prose(['Untuk optimasi <b>Off-Page</b>, prioritas utama terletak pada <b>teks jangkar</b> tautan yang mengandung kata kunci (4,4 dari 5) serta jumlah dan kualitas <i>backlink</i> (4 dari 5). Reputasi halaman sebagai <i>hub</i>, otoritas situs, dan kecepatan pertumbuhan tautan masing-masing bernilai 3,5.'])}
    </div>
    <div class="duo stretch">
      ${hud('⚔ SKILL TREE: ON-PAGE', `<div class="bars">${[['Tag &lt;title&gt;', 4.9], ['Frekuensi &amp; kepadatan kata kunci', 3.7], ['Kata kunci di heading &lt;h1&gt;', 3.1], ['Kata kunci di heading &lt;h2&gt;', 2.8], ['Kata kunci di nama dokumen / URL', 2.8], ['Meta description', 2], ['Meta keywords', 1]].map(([l, v], i) => bar(l, v * 20, v.toLocaleString('id-ID') + '/5', i ? AES : MKT, i ? '' : 'top')).join('')}</div>`, 340)}
      ${hud('🛡 SKILL TREE: OFF-PAGE', `<div class="bars">${[['Anchor text memuat kata kunci', 4.4], ['Backlink: kuantitas &amp; mutu (PageRank)', 4], ['Halaman dinilai sebagai hub', 3.5], ['Halaman dinilai sebagai authority', 3.5], ['Link velocity (laju perubahan tautan)', 3.5]].map(([l, v], i) => bar(l, v * 20, v.toLocaleString('id-ID') + '/5', TECH, i ? '' : 'lead')).join('')}</div><div class="topbadge">★ 4,9/5 TOP PRIORITY: &lt;title&gt;</div>`, 460, 'has-spr-s')}
    </div>
  </div>
  ${spr('marketer', 84, { style: 'right:34px;bottom:0' })}` },

/* 12 */ { stage: 3, short: 'Pemeliharaan konten & lokalisasi', tip: 'Pemeliharaan situs menuntut kejelasan jadwal, penanggung jawab, CMS, dan adaptasi pasar lokal.', html: `
  ${head('12', 'Manajemen Pemeliharaan Konten &amp; Lokalisasi Global', 'Enam tantangan manajemen setelah situs dirilis', 'aes')}
  <div class="grid g-45">
    ${prose([
      'Setelah situs berjalan, kualitas informasi dijaga melalui penentuan jadwal serta cakupan pembaruan konten secara berkala. Pengelola juga perlu memperjelas prosedur pemeliharaan, menetapkan penanggung jawab, dan memilih CMS yang mendukung alur penerbitan.',
      'Setiap perubahan konten wajib diuji terlebih dahulu, dikomunikasikan kepada pihak terkait, dan dihubungkan dengan sistem pemantauan kinerja. Bagi perusahaan yang beroperasi lintas negara, pengelolaan konten mencakup <b>lokalisasi</b> bahasa, mata uang, dan kebiasaan pasar setempat.'
    ])}
    ${hud('DASHBOARD: CONTENT MAINTENANCE &amp; LOCALIZATION', `<div class="dash">${[['⏱', 'Frekuensi &amp; cakupan', 'Seberapa sering dan seberapa luas konten diperbarui?'], ['👥', 'Proses &amp; tanggung jawab', 'Siapa memelihara dan memperbarui, dengan prosedur apa?'], ['🗂', 'Pemilihan CMS', 'Sistem yang mendukung alur kerja penerbitan.'], ['🧪', 'Uji &amp; komunikasi', 'Perubahan diuji lalu diinformasikan.'], ['📈', 'Integrasi pengukuran', 'Terhubung ke sistem pemantauan kinerja.'], ['🌏', 'Konten organisasi global', 'Lokalisasi lintas bahasa dan budaya.']].map(([ic, t, d], i) => `<div class="${rv(430 + i * 110)}"><i>${ic}</i><b>${i + 1}. ${t}</b><span>${d}</span></div>`).join('')}</div>
      <div class="locale">${img('ico-globe', 'spin-step')}<div class="chips">${['ID · Halo', 'EN · Hello', 'JP · こんにちは', 'FR · Bonjour', 'ES · Hola'].map((t, i) => `<span style="--n:${i}">${t}</span>`).join('')}</div></div>`, 320, 'has-spr-s')}
  </div>
  ${spr('founder-f', 104, { style: 'right:30px;bottom:0' })}` },

/* 13 */ { stage: 3, short: 'Distribusi konten terintegrasi', tip: 'Satu konten utama di hub dapat menjangkau berbagai kanal sekaligus secara terukur.', html: `
  ${head('13', 'Proses &amp; Alat Distribusi Konten Terintegrasi', 'Studi kasus SmartInsights.com', 'mkt')}
  <div class="grid g-34">
    ${prose([
      'Pada studi kasus <b>SmartInsights.com</b>, blog utama menjadi pusat konten (<b>hub</b>) dengan penandaan <i>tag</i> agar mudah ditelusuri pembaca. Artikel baru otomatis disindikasikan lewat <i>RSS Feed</i> ke Twitter, Facebook, dan LinkedIn memakai Twitterfeed serta Hootsuite.',
      'Tautan yang disebar dipantau melalui <i>bitly</i>, <i>Facebook Insights</i>, dan tag kampanye <b>Google Analytics</b>. Artikel terpopuler kemudian dirangkum menjadi <b>email newsletter</b> berkala untuk membawa pembaca kembali ke situs.'
    ], '<p class="src">Nama alat sesuai sumber; sebagian (mis. Google+) sudah ditutup.</p>')}
    ${hud('SIKLUS SINDIKASI KONTEN', `<div class="loop"><svg viewBox="0 0 960 520" preserveAspectRatio="none"><ellipse cx="480" cy="260" rx="318" ry="188" class="orbit"/><rect width="16" height="12" x="-8" y="-6" class="packet"><animateMotion dur="7s" repeatCount="indefinite" path="M480,72 A318,188 0 1,1 479,72"/></rect><rect width="16" height="12" x="-8" y="-6" class="packet p2"><animateMotion dur="7s" begin="-3.5s" repeatCount="indefinite" path="M480,72 A318,188 0 1,1 479,72"/></rect></svg>
      <div class="hubmid">${img('ico-mail', '', 'height:34px')}<b>CONTENT<br>PACKET</b></div>
      ${FEEDS.map(([n, t, d], i) => `<div class="fn fn${i + 1} ${rv(450 + i * 180)}"><b><i>${n}</i>${t}</b><span>${d}</span></div>`).join('')}</div>`, 320)}
  </div>
  ${spr('marketer', 78, { style: 'right:458px;bottom:164px', bubble: 'Share!' })}` },

/* 14 */ { stage: 3, short: 'Alur peninjauan konten & Web Committee', tip: 'Tata kelola peninjauan berlapis dan komite pengarah menjaga kualitas merek sebelum konten tayang live.', html: `
  ${head('14', 'Alur Peninjauan Konten &amp; Kelompok Pengarah Web', 'Pos persetujuan redaksi &amp; hierarki tim pengelola web', 'aes')}
  <div class="grid rows-prose r13">
    <div class="duo">
      ${prose(['Guna menghindari kesalahan redaksi maupun pelanggaran hukum, pembaruan naskah situs melewati <b>enam tahap peninjauan</b>. Naskah yang ditulis <i>Brand Manager</i> diperiksa oleh manajer Web, Pemasaran, dan bagian <i>Legal</i>, lalu diuji pada <i>test site</i> sebelum resmi tayang.'])}
      ${prose(['Koordinasi pengelolaan situs dijalankan oleh <b>Web Steering Committee</b> yang diketuai bidang Pemasaran. Komite ini menghubungkan peran bisnis dan teknis, mulai dari pengguna, penerbit konten, dan <i>gatekeeper</i> hingga <i>webmaster</i> dan arsitek sistem.'])}
    </div>
    <div class="split13">
      ${hud('POS PERSETUJUAN KONTEN (angka = langkah)', `<div class="chain">${REVIEW.map(([who, act, step, av], i) => `<div class="${rv(420 + i * 150)}" data-step="${step}">${img(av)}<div><b>${who}</b><span>${act}</span></div><i>${step}</i></div>`).join('')}</div>`, 320)}
      ${hud('KOMITE &amp; HIERARKI TIM WEB', `<div class="committee"><div class="chair">Web Committee — diketuai Marketing</div><div class="members"><span>Content publisher<br>tiap merek</span><span>Gatekeeper</span><span>Webmaster</span><span>User reps?</span><span>Architect</span></div></div>
        <div class="pyr">${[['User', 'Akses informasi', 'Bisnis', 'ceo'], ['Content publisher', 'Pembuatan informasi', 'Bisnis', 'marketer'], ['Gatekeeper', 'Mutu informasi', 'Bisnis / teknis', 'qa'], ['Webmaster / maintainer', 'Pemeliharaan &amp; mutu layanan', 'Teknis', 'developer'], ['Intranet architect', 'Analisis / desain', 'Teknis', 'manager']].map(([r, f, t, a], i) => `<div class="${rv(900 + i * 120)}"><span>${f}</span><b style="width:${52 + i * 12}%">${img(a)}${r}</b><em>${t}</em></div>`).join('')}</div>`, 480)}
    </div>
  </div>` },

/* 15 */ { stage: 4, short: 'Proses pengukuran kinerja', tip: 'Pengukuran kinerja merupakan siklus tertutup: hasil diagnosis wajib berujung pada tindakan korektif.', html: `
  ${head('15', 'Proses Pengukuran Kinerja Layanan Digital', 'Ringkasan siklus pengukuran kinerja layanan digital', 'tech')}
  <div class="grid g-45">
    ${prose([
      'Pengukuran kinerja layanan digital berjalan sebagai suatu siklus tertutup yang dimulai dari tahap <b>Goal Setting</b> untuk menetapkan sasaran yang hendak dicapai. Tahap berikutnya adalah <b>Performance Measurement</b> guna merekam data aktivitas yang sedang berlangsung di lapangan.',
      'Data capaian tersebut dianalisis pada tahap <b>Performance Diagnosis</b> untuk mencari penyebab munculnya masalah atau penurunan angka, lalu ditindaklanjuti lewat <b>Corrective Action</b>. Pada setiap tahap, manajemen wajib menetapkan siapa yang mengendalikan, mengukur, serta meninjau hasilnya.'
    ])}
    ${hud('SIKLUS PERFORMANCE MANAGEMENT', `<div class="pm">${[['GOAL SETTING', 'Penetapan sasaran', 'Apa yang ingin kita capai?', '#B7CCEC', 'CONTROL', 'Siapa?'], ['PERFORMANCE MEASUREMENT', 'Pengukuran kinerja', 'Apa yang sedang terjadi?', '#D6E4B2', 'MEASURE', 'Siapa? Kapan? Bagaimana?'], ['PERFORMANCE DIAGNOSIS', 'Diagnosis kinerja', 'Mengapa hal itu terjadi?', '#E0CFE2', 'REVIEW', 'Siapa? Kapan?'], ['CORRECTIVE ACTION', 'Tindakan korektif', 'Apa yang harus kita lakukan?', '#D2E8DC']].map(([en, id, q, c, a, w], i) => `<div class="pm-row ${rv(450 + i * 220)}"><div class="pm-l"><b>${en}</b><span>${id}</span></div><div class="pm-q" style="background:${c}">${q}</div><div class="pm-a">${a ? `<b>◀ ${a}</b><span>${w}</span>` : ''}</div></div>`).join('')}<div class="feedback"><span>UMPAN BALIK ▲</span></div></div>`, 320, 'has-spr-s')}
  </div>
  ${spr('manager', 118, { style: 'right:30px;bottom:0', bubble: 'Why?' })}` },

/* 16 */ { stage: 4, short: 'WebInsights™ 5 kategori diagnostik', tip: 'WebInsights™ menyelaraskan taktik harian (atas ke bawah) dengan target bisnis organisasi (bawah ke atas).', html: `
  ${head('16', 'Lima Kategori Diagnostik E-Marketing: WebInsights™', 'Kerangka diagnostik Chaffey (2000)', 'mkt')}
  <div class="grid g-34">
    ${prose([
      'Kerangka diagnostik <b>WebInsights™</b> yang disusun Chaffey (2000) memetakan metrik e-pemasaran ke dalam lima tingkat evaluasi. Tingkatan paling bawah menilai promosi situs dan perilaku pengunjung, lalu naik ke kepuasan pelanggan, hasil pemasaran, hingga kontribusi bisnis.',
      'Arah panah dari atas ke bawah menunjukkan bagaimana sasaran bisnis diturunkan menjadi <b>taktik operasional</b> di dalam situs. Sebaliknya, panah dari bawah ke atas menggambarkan kontribusi setiap aktivitas situs terhadap pencapaian <b>target organisasi</b>.'
    ])}
    ${hud('MENARA 5 TINGKAT METRIK', `<div class="tower"><div class="arrow down"><span>TAKTIK ORGANISASI ▼</span></div><div class="floors">${[['Business contribution', 'Kontribusi pendapatan online (langsung &amp; tak langsung), penetrasi kategori, biaya, profitabilitas.', '#C4D8EF'], ['Marketing outcomes', 'Leads, penjualan, kontak layanan, efisiensi konversi &amp; retensi.', '#DDD5EA'], ['Customer satisfaction', 'Usability situs, kinerja/ketersediaan, strategi kontak; opini, sikap, dampak merek.', '#D6E6C3'], ['Customer behaviour (web analytics)', 'Profil, orientasi pelanggan (segmentasi), usability, clickstream, aksi di situs.', '#D3E9E6'], ['Site promotion', 'Efisiensi akuisisi &amp; referrer, biaya dan jangkauan, visibilitas mesin pencari, link building, email, integrasi.', '#E2D1E3']].map(([t, d, c], i) => `<div class="${rv(450 + (4 - i) * 150)};background:${c};margin:0 ${(4 - i) * 10}px"><b>${i + 1}. ${t}</b><span>${d}</span></div>`).join('')}</div><div class="arrow up"><span>▲ TARGET ORGANISASI</span></div></div>`, 320, 'has-spr-s')}
  </div>
  ${spr('manager', 104, { style: 'right:26px;bottom:0' })}` },

/* 17 */ { stage: 4, short: 'Pengurangan pengunjung (channel attrition)', tip: 'Menambal titik kebocoran di proses pemilihan produk dan pembayaran langsung menaikkan rasio konversi.', html: `
  ${head('17', 'Pengurangan Pengunjung di Sepanjang Aktivitas Situs', 'Channel attrition di sepanjang empat fase situs', 'risk')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Istilah <b>channel attrition</b> merujuk pada berkurangnya persentase pengunjung dari 100 persen kunjungan awal hingga hanya sebagian kecil yang menyelesaikan pembelian. Penyusutan ini terjadi bertahap di sepanjang empat fase hubungan pelanggan dengan situs.'])}
      ${prose(['Setiap fase memiliki hambatan pemicu keluarnya calon pembeli, misalnya pesan iklan yang kabur, halaman lambat, tidak tersedianya stok waktu nyata, hingga gagalnya validasi kartu. Memperbaiki hambatan pada fase paling bocor akan langsung menaikkan transaksi.'])}
    </div>
    <div class="split16">
      ${hud('KURVA ATTRITION · % KUNJUNGAN SITUS', `<div class="attr"><span class="y100">100</span><span class="y0">0</span><div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${[16.2, 43.5, 71.7].map(x => `<line x1="${x}" x2="${x}" y1="0" y2="100" class="sep"/>`).join('')}<polygon points="0,0 48.8,65.6 99,96.3 99,100 0,100" class="area"/><polyline points="0,0 48.8,65.6 99,96.3" class="curve" pathLength="1"/></svg>
        ${ATTR.map(([x, y, t], i) => `<i class="debuff" style="left:${x}%;bottom:${y}%;--n:${i}" title="${t}">${i + 1}</i>`).join('')}</div>
        <div class="axis">${PHASE_NAMES.map((p, i) => `<span style="width:${[16.2, 27.3, 28.2, 28.3][i]}%">${p}</span>`).join('')}</div></div>`, 320)}
      ${hud('12 DEBUFF', `<ol class="debuffs">${PHASE_NAMES.map((p, f) => `<li><h5>${p}</h5>${ATTR.map((a, i) => a[3] === f ? `<p style="--n:${i}"><i>${i + 1}</i>${a[2]}</p>` : '').join('')}</li>`).join('')}</ol>`, 440, 'has-spr-s')}
    </div>
  </div>
  ${spr('ico-panic', 42, { style: 'right:136px;bottom:8px', cls: 'wiggle', d: 1500 })}
  ${spr('rival', 88, { style: 'right:30px;bottom:0', d: 1400 })}` },

/* 18 */ { stage: 4, short: 'Kartu skor kinerja multisaluran', tip: 'Kinerja ritel modern tidak cukup diukur dari pendapatan semata, tetapi juga pelanggan, proses, dan SDM.', html: `
  ${head('18', 'Kartu Skor Kinerja Multisaluran untuk Pengecer', 'Multichannel performance scorecard untuk pengecer', 'usab')}
  <div class="grid g-34">
    ${prose([
      'Peritel multisaluran sering mendapati pelanggan mencari informasi di situs web lalu berbelanja di toko fisik, atau sebaliknya. Karena itu, menilai kinerja hanya dari angka penjualan per saluran bisa mengaburkan kontribusi antar-kanal.',
      'Kartu skor kinerja multisaluran memantau empat sisi secara berimbang. Keempat sisi tersebut meliputi hasil keuangan dan biaya saluran, persepsi serta loyalitas pelanggan, efisiensi proses inti, dan kesiapan karyawan dalam menghayati merek.'
    ])}
    <div class="score">${[
      ['Results · Hasil', 6, '#DCE8AE', 'ico-coins', ['Pendapatan', 'Kontribusi multisaluran', 'Tingkat up-selling multisaluran', 'Biaya per kanal', 'Tingkat optimalisasi aset (sweating assets)', 'Biaya infrastruktur multisaluran']],
      ['Customers &amp; stakeholders', 5, '#FFEDA0', 'ceo', ['Kepuasan pelanggan menyeluruh', 'Kecenderungan berpindah (defect)', 'Kecenderungan membeli', 'Persepsi nilai tambah', 'Integrasi pengalaman pelanggan']],
      ['Core processes · Proses inti', 3, '#F9CACB', 'pc-green', ['Pemakaian multisaluran yang produktif', 'Harga relatif terhadap pesaing / kanal lain', 'Mutu integrated customer view']],
      ['People &amp; knowledge', 4, '#AEDFDD', 'ico-trophy', ['Kepuasan karyawan', 'Perilaku sesuai merek (‘living the brand’)', 'Kesediaan diversifikasi / perluasan merek', 'Pemahaman atas pelanggan sasaran']],
    ].map(([t, n, c, ic, li], i) => `<div class="panel quad ${rv(380 + i * 160)};background:${c}" data-pick="quad"><h3>${t} <i>${n}</i></h3><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>${img(ic, 'quad-ic')}</div>`).join('')}</div>
  </div>` },

/* 19 */ { stage: 4, short: 'Pengukuran media sosial & hierarki data', tip: 'Setiap level manajemen membutuhkan ringkasan metrik yang sesuai agar dapat langsung ditindaklanjuti.', html: `
  ${head('19', 'Pengukuran Media Sosial &amp; Hierarki Data Kinerja', 'Kerangka Altimeter (2011) &amp; hierarki data kinerja', 'mkt')}
  <div class="grid rows-prose">
    <div class="duo">
      ${prose(['Pelaporan metrik <b>media sosial</b> menurut Altimeter (2011) disesuaikan dengan kebutuhan masing-masing peran. Pengelola komunitas memantau angka interaksi harian, pemangku kepentingan membaca analitik percakapan dan respon layanan, sedangkan eksekutif memantau pendapatan, reputasi, serta CSAT.'])}
      ${prose(['Pola berjenjang yang sama berlaku dalam sistem manajemen <b>data kinerja</b> pemasaran internet. Data mentah <i>web analytics</i> di tingkat operasional diringkas menjadi profil audiens dan model nilai pelanggan (<i>LTV</i>) di tingkat taktis, sebelum disajikan dalam bentuk <i>scorecard</i> strategis.'])}
    </div>
    <div class="duo stretch">
      ${hud('MEDIA SOSIAL (peran → metrik)', `<div class="py3">${[
        ['Business executives', 'Business metrics', 'Revenue, reputasi, CSAT', '#83C99B', 'ceo'],
        ['Business stakeholders', 'Social media analytics', 'Share of voice, resonansi, WOM, respons layanan, asupan insight', '#B3DDC1', 'manager'],
        ['Community managers &amp; agencies', 'Engagement data', 'Klik, fans, followers, RT, views, check-in', '#DBE8AF', 'marketer'],
      ].map(([r, m, d, c, a], i) => `<div class="tier t${i} ${rv(500 + (2 - i) * 220)};background:${c};--n:${2 - i}" data-pick="py3">${img(a)}<div><b>${r}</b><em>${m}</em><span>${d}</span></div></div>`).join('')}</div>`, 340)}
      ${hud('SISTEM MANAJEMEN KINERJA', `<div class="py3">${[
        ['STRATEGIC', 'Performance management systems', '‘Management scorecards &amp; dashboards’', '#D5D2E8'],
        ['TACTICAL', 'Audience data (jangkauan, karakteristik, opini)', 'Lifetime value models', '#CFDFF3'],
        ['OPERATIONAL · ‘web analytics’', 'Data referrer / kampanye · data situs / clickstream', 'Respons &amp; profil pelanggan · transaksi penjualan (legacy)', '#E0CFE2'],
      ].map(([r, m, d, c], i) => `<div class="tier t${i} ${rv(560 + (2 - i) * 220)};background:${c};--n:${2 - i}" data-pick="py2"><div><b>${r}</b><em>${m}</em><span>${d}</span></div></div>`).join('')}</div>`, 460)}
    </div>
  </div>` },

/* 20 */ { stage: 4, short: 'Terminologi web analytics', tip: 'Jangan tertipu angka 4 juta hits: ukuran pengunjung sesungguhnya adalah 60.000 pengguna unik.', html: `
  ${head('20', 'Ukuran Volume Pengunjung &amp; Terminologi Web Analytics', 'Ukuran volume pengunjung &amp; standar ABC Electronic', 'tech')}
  <div class="grid g-wide19">
    <div class="col">
      ${prose([
        'Standar <b>ABC Electronic</b> membedakan ukuran trafik agar pengelola situs tidak salah membaca laporan pengunjung. Angka <b>Hits</b> sebesar 4.000.000 hanya mencatat seluruh berkas elemen seperti gambar yang diunduh server, sedangkan <b>Page views</b> menghitung halaman yang benar-benar dilihat.',
        'Satu <b>visit</b> dihitung sebagai rangkaian kunjungan yang berhenti apabila pengguna diam selama 30 menit, dan <b>unique users</b> membedakan individu lewat alamat IP, <i>cookie</i>, atau ID pendaftaran.'
      ])}
      ${hud('TERMINOLOGI ABC ELECTRONIC', `<table class="tbl abc"><tbody>${[['Berapa banyak? (reach)', 'Unique users', 'Pengenal unik &amp; valid bagi pengunjung'], ['Seberapa sering? (frekuensi)', 'Visit', '≥1 page impression; putus bila jeda ≥30 menit'], ['Seberapa sibuk? (volume)', 'Page impression', 'File/gabungan file dikirim atas permintaan USER'], ['Apa yang dilihat?', 'Ad impressions', 'File iklan tersendiri yang dikirim ke USER'], ['Apa yang dilakukan?', 'Ad clicks', 'Ad impression yang diklik USER valid']].map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`, 420, 'grow')}
    </div>
    ${hud('KALKULATOR CORONG TRAFIK', `<div class="funnel">${[['HITS', 'semua file diunduh', 4000000, 100, '#C4D8EF'], ['PAGE VIEWS', 'dokumen dilihat', 1200000, 88, '#D6E6C3'], ['VISITOR SESSIONS', 'visits', 120000, 76, '#DDD5EA'], ['UNIQUE USERS', 'visitors', 60000, 64, '#D3E9E6']].map(([a, b, v, w, c], i) => `<div class="${rv(500 + i * 200)};width:${w}%;background:${c}"><span><b>${a}</b><small>${b}</small></span><strong data-count="${v}">0</strong></div>`).join('')}</div>
      <div class="formula"><div class="${rv(1400)}"><b>IPV = <span data-count="10">0</span></b><span>1.200.000 page views ÷ 120.000 visits</span><small>halaman per kunjungan</small></div><div class="${rv(1600)}"><b>VPV = <span data-count="2">0</span></b><span>120.000 visits ÷ 60.000 visitors</span><small>kunjungan per pengunjung</small></div></div>
      <p class="src">Kunjungan berakhir setelah 30 menit tanpa aktivitas. IPV &amp; VPV berlaku dalam satu periode waktu.</p>`, 320, 'has-spr-s')}
  </div>
  ${spr('developer', 84, { style: 'right:28px;bottom:0' })}` },

/* 21 */ { stage: 4, short: 'Pengujian multivariat: National Express', tip: 'Eksperimen terukur pada kombinasi elemen halaman menghasilkan kenaikan konversi +14,11%!', html: `
  ${head('21', 'Optimalisasi Konversi: Pengujian Multivariat National Express', 'Optimalisasi halaman pemesanan tiket &amp; kenaikan konversi', 'aes')}
  <div class="grid g-20">
    <div class="col">
      <figure class="browser ${rv(220)}"><div class="br-bar"><i></i><i></i><i></i><span>www.nationalexpress.com · 3. Fares</span></div>
        <div class="br-view"><img src="assets/book/fig-12-15-national-express.png" alt="Halaman pemilihan tarif National Express dengan Maxybox A sampai E">
        ${Object.entries(HOT).map(([k, [x, y, w, h]]) => `<u class="hot on" data-box="${k}" style="left:${x / 8}%;top:${y / 6.06}%;width:${w / 8}%;height:${h / 6.06}%"></u>`).join('')}</div>
        <figcaption>Sumber: www.nationalexpress.com, National Express Group PLC</figcaption></figure>
      <div class="maxy ${rv(420)}">${Object.entries(MAXY).map(([k, v]) => `<span data-box="${k}"><b>${k}</b>${v}</span>`).join('')}</div>
    </div>
    <div class="col">
      ${prose([
        'Metode <b>pengujian multivariat</b> menguji kombinasi beberapa elemen antarmuka secara bersamaan dalam satu halaman untuk mencari susunan paling efektif. Pada situs pemesanan tiket <b>National Express</b>, lima area halaman berlabel Maxybox A sampai E diuji serentak dalam berbagai variasi.',
        'Hasil pengujian menunjukkan bahwa <b>Kombinasi 1</b> menghasilkan kenaikan tingkat konversi sebesar <b>14,11 persen</b> dibandingkan halaman kontrol bawaan.'
      ])}
      ${hud('CONVERSION RATE UPLIFT <span class="boost">CONVERSION BOOST!</span>', `<table class="tbl mv"><thead><tr><th>Kombinasi</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th class="upl">Lift vs control (skala 0–16%)</th></tr></thead><tbody>${COMBOS.map(([n, v, up], i) => `<tr class="${i === 0 ? 'sel ' : ''}" data-pick="mv" data-boxes="${v.map((x, j) => x === 'Def' ? '' : 'ABCDE'[j]).join('')}"><td><b>${n}</b></td>${v.map(x => `<td>${x}</td>`).join('')}<td class="upl">${bar('', up / 16 * 100, up ? '+' + up.toLocaleString('id-ID', { minimumFractionDigits: 2 }) + '%' : '0%', i === 0 ? MKT : AES, 'mini')}</td></tr>`).join('')}</tbody></table><p class="src">V = Variant · Def = Default. Isi baris “Default content” disalin sesuai tabel sumber.</p>`, 520, 'grow has-spr-s')}
    </div>
  </div>
  ${spr('founders', 92, { style: 'right:30px;bottom:0', cls: 'cheer' })}` },

/* 22 */ { stage: 4, short: 'Kesimpulan', tip: 'Rancangan yang kokoh, peluncuran yang terkendali, dan optimalisasi berbasis data menciptakan layanan digital unggul.', html: `
  ${head('22', 'KESIMPULAN', 'Startup Unicorn Achievement Unlocked', 'mkt')}
  <div class="grid g-55">
    ${prose([
      'Penerapan layanan bisnis digital menuntut kesiapan sejak tahap pengembangan hingga peluncuran sistem. Pilihan metode pengembangan yang adaptif, opsi akuisisi perangkat lunak yang sesuai anggaran, pengujian berlapis, serta strategi migrasi yang terkendali berperan menekan gangguan saat sistem mulai beroperasi.',
      'Setelah situs melayani pelanggan, pengelola perlu menjaga pembaruan konten dan lokalisasi pasar, memperkuat posisi di mesin pencari, serta menelusuri hambatan di tiap tahap kunjungan. Evaluasi rutin memakai <i>web analytics</i> dan pengujian multivariat menjadi dasar nyata untuk memperbaiki kualitas layanan secara berlanjut.'
    ])}
    <div class="col">
      ${hud(`${img('ico-trophy', 'inl')} ACHIEVEMENT UNLOCKED`, `<div class="bars stats">${bar('TECH<small>metodologi · akuisisi · data</small>', 100, 'MAX', TECH)}${bar('USABILITY<small>pengujian · kepuasan</small>', 100, 'MAX', USAB)}${bar('AESTHETIC<small>konten · multivariat</small>', 100, 'MAX', AES)}${bar('MARKETING<small>SEO · distribusi · konversi</small>', 100, 'MAX', MKT)}</div>`, 340)}
      <div class="party">${spr('team-trio', 212, { d: 800, style: 'position:static' })}${spr('ico-trophy', 130, { d: 1000, style: 'position:static', cls: 'pulse' })}${spr('ico-coins', 76, { d: 1150, style: 'position:static' })}</div>
    </div>
  </div>` },

/* 23 */ { stage: 4, short: 'Terima kasih — Stage 12 Clear', cls: 'victory', tip: 'Stage 12 selesai! Silakan ajukan pertanyaan. Sesi diskusi dibuka.', html: `
  <div class="vic">
    <span class="clear ${rv(100)}">★ STAGE 12 CLEAR! ★</span>
    <h1 class="${rv(260)}">TERIMA KASIH</h1>
    <p class="qa ${rv(420)}">Sesi Tanya Jawab &amp; Diskusi Dibuka</p>
    <button type="button" class="start ${rv(580)}" data-go="0">↻ KEMBALI KE SLIDE 1</button>
  </div>
  <div class="vic-side left">${spr('founders', 360, { d: 600, cls: 'float-slow' })}</div>
  <div class="vic-side right">${spr('ico-trophy', 120, { d: 800, cls: 'float-slow j2' })}${spr('team-trio', 270, { d: 700, cls: 'float-slow j3' })}</div>` },
];
