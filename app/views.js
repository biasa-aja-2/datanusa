// DataNusa views — one function per page, all rendered client-side from data.js.
// Hash routes: #/ (home), #/penduduk, #/ekonomi, #/kerja, #/sosial, #/provinsi, #/sumber.

import { META, HEADLINE, POPULATION, GDP, INFLATION, POVERTY, TRADE, LABOUR, PROVINCES, PROVINCE_NOTE, FACTS, SOURCES, METHODS } from './data.js';
import { lineChart, barChart, hbarChart, donutChart, CHART_COLORS } from './charts.js';

function sourceLine(source) {
  return `<p class="src">Sumber: ${source}</p>`;
}

function kpiCard(k) {
  return `<article class="kpi">
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value}</div>
    <div class="kpi-sub">${k.sub}</div>
    <div class="kpi-delta">${k.delta}</div>
    <div class="kpi-src">${k.source}</div>
  </article>`;
}

function chartCard(title, intro, chartNode, source, extra = '') {
  const host = document.createElement('div');
  host.className = 'chart-card';
  host.innerHTML = `<h3>${title}</h3><p class="lede">${intro}</p><div class="chart-host"></div>${sourceLine(source)}${extra}`;
  host.querySelector('.chart-host').appendChild(chartNode);
  return host;
}

function legend(items) {
  return `<p class="legend">${items.map((i) => `<span><i style="background:${i.color}"></i>${i.name}</span>`).join('')}</p>`;
}

export function viewHome() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Situs statistik nasional · ${META.country} · diperbarui ${META.updated}</p>
      <h1>Indonesia dalam angka, <em>apa adanya.</em></h1>
      <p class="hero-lede">Penduduk 281,6 juta jiwa, ekonomi Rp22.139 triliun, pengangguran 4,91% — setiap angka di
      situs ini berasal dari publikasi resmi BPS, Bank Indonesia, dan Bank Dunia, lengkap dengan sumber dan
      tahunnya. Jelajahi, bandingkan antar tahun, dan lihat per provinsi.</p>
      <div class="hero-cta">
        <a class="btn primary" href="#/ekonomi">Lihat ekonomi →</a>
        <a class="btn" href="#/provinsi">Data 20 provinsi →</a>
        <a class="btn" href="#/sumber">Dari mana datanya?</a>
      </div>
    </section>
    <section aria-label="Indikator utama">
      <h2 class="section-title">Indikator utama, 2024</h2>
      <div class="kpi-grid">${HEADLINE.map(kpiCard).join('')}</div>
      <p class="src">Sumber: BPS (2024), kecuali dinyatakan lain. “jt” = juta, “T” = triliun.</p>
    </section>
    <section class="two-col" id="homeCharts"></section>
    <section>
      <h2 class="section-title">Sekilas Indonesia</h2>
      <div class="fact-grid">${FACTS.map((f) => `<div class="fact"><div class="fact-value">${f.value}</div><div class="fact-label">${f.label}</div><div class="fact-src">${f.source}</div></div>`).join('')}</div>
    </section>
    <section class="callout">
      <h2>Kenapa angka di sini bisa dipercaya?</h2>
      <p>Karena tidak ada satu pun angka yang kami karang. Setiap grafik mencantumkan sumber dan tahun rilisnya,
      metodologi dijelaskan di halaman <a href="#/sumber">Sumber Data</a>, dan angka yang belum final tidak kami
      tampilkan. Kalau sebuah angka terlihat mengejutkan, sumbernya ada di bawah grafiknya — silakan periksa sendiri.</p>
    </section>`;
  const two = root.querySelector('#homeCharts');
  two.appendChild(chartCard(
    'Penduduk terus bertambah, tapi melambat',
    'Dari 270,2 juta jiwa pada Sensus 2020 menjadi 281,6 juta pada 2024. Laju tumbuhnya 1,04% per tahun — lebih lambat dari satu dekade lalu.',
    lineChart({ years: POPULATION.years, series: [{ name: 'Penduduk', values: POPULATION.values }], colors: [CHART_COLORS.teal], yLabel: 'juta jiwa', decimals: 1, title: POPULATION.title }),
    POPULATION.source,
  ));
  two.appendChild(chartCard(
    'Ekonomi tumbuh di atas 5% tiga tahun beruntun',
    'Setelah kontraksi −2,07% pada 2020, ekonomi pulih dan tumbuh 5,31% (2022), 5,05% (2023), dan 5,03% (2024).',
    barChart({ years: GDP.years, values: GDP.growth, color: CHART_COLORS.teal, decimals: 2, title: 'Pertumbuhan ekonomi (%)', suffix: '%' }),
    GDP.source,
  ));
  return root;
}

export function viewPenduduk() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Penduduk</p>
      <h1>281,6 juta jiwa, dan terus bertambah</h1>
      <p class="lede">Indonesia adalah negara berpenduduk terbanyak keempat di dunia. Lebih dari separuh penduduk
      tinggal di Pulau Jawa, dan tiga provinsi — Jawa Barat, Jawa Timur, Jawa Tengah — menampung 46% penduduk.</p>
    </section>
    <section class="kpi-row">${[HEADLINE[0], { id: 'java', label: 'Penduduk di Pulau Jawa', value: '54,4%', sub: 'sekitar 153 jt jiwa · 2024', delta: '6 provinsi di Jawa', source: 'BPS, 2024' }, { id: 'growth', label: 'Laju pertumbuhan penduduk', value: '1,04%', sub: 'per tahun · 2024', delta: 'melambat dari 1,25% (2010–2020)', source: 'BPS, 2024' }].map(kpiCard).join('')}</section>
    <section id="popChart"></section>
    <section class="two-col">
      <article class="text-card">
        <h2>Di mana orang Indonesia tinggal?</h2>
        <p>Pulau Jawa menampung 54,4% penduduk di atas 7% luas daratan — kepadatan yang menjelaskan mengapa
        Jakarta, Bandung, dan Surabaya menjadi pusat ekonomi. Sumatera menampung 20,7%, Kalimantan 5,8%,
        Sulawesi 7,4%, dan sisanya tersebar di Bali, Nusa Tenggara, Maluku, dan Papua.</p>
        <p>Pemerintah memindahkan ibu kota ke Nusantara di Kalimantan Timur antara lain untuk mengurangi
        beban Jawa. Data perpindahan penduduk antar provinsi akan terlihat pada sensus berikutnya.</p>
        <a class="btn" href="#/provinsi">Lihat penduduk per provinsi →</a>
      </article>
      <article class="text-card">
        <h2>Bonus demografi</h2>
        <p>Sebagian besar penduduk Indonesia berusia produktif (15–64 tahun). Pada 2024, sekitar 69% penduduk
        berada pada usia produktif — jendela “bonus demografi” yang diperkirakan mencapai puncaknya pada
        2030-an. Artinya, setiap 100 orang usia produktif menanggung sekitar 45 orang usia non-produktif.</p>
        <p>Bonus ini hanya menjadi keuntungan bila angkatan kerja terserap: pengangguran Agustus 2024 tercatat
        4,91%, dan 59% pekerja masih bekerja di sektor informal. <a href="#/kerja">Lihat ketenagakerjaan →</a></p>
      </article>
    </section>
    <p class="src">Sumber: ${POPULATION.source}. Kepadatan dan sebaran pulau: BPS, Proyeksi Penduduk Indonesia 2020–2035.</p>`;
  const host = root.querySelector('#popChart');
  host.appendChild(chartCard(
    POPULATION.title + ' (juta jiwa)',
    POPULATION.note,
    lineChart({ years: POPULATION.years, series: [{ name: 'Penduduk', values: POPULATION.values }], colors: [CHART_COLORS.teal], yLabel: 'juta jiwa', decimals: 1, title: POPULATION.title }),
    POPULATION.source,
  ));
  return root;
}

export function viewEkonomi() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Ekonomi</p>
      <h1>Ekonomi terbesar ke-16 dunia</h1>
      <p class="lede">PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%. Konsumsi rumah tangga adalah
      penggerak terbesar, sementara ekspor mencatat surplus dagang US$31,0 miliar.</p>
    </section>
    <section class="kpi-row">${[HEADLINE[1], HEADLINE[2], HEADLINE[3], HEADLINE[7]].map(kpiCard).join('')}</section>
    <section id="gdpChart"></section>
    <section class="two-col" id="ecoCharts"></section>
    <section class="text-card">
      <h2>Membaca angka-angka ini</h2>
      <p><strong>PDB harga berlaku</strong> adalah nilai seluruh barang dan jasa yang diproduksi dalam setahun, dihitung
      dengan harga tahun berjalan: Rp22.139,0 triliun pada 2024. <strong>Pertumbuhan 5,03%</strong> memakai PDB harga
      konstan (tahun dasar 2010), jadi sudah membersihkan pengaruh inflasi.</p>
      <p><strong>Inflasi 1,57%</strong> berarti harga barang dan jasa pada Desember 2024 naik 1,57% dibanding Desember
      2023 — di bawah sasaran Bank Indonesia (2,5% ± 1%). Lonjakan 2022 (5,51%) terjadi setelah penyesuaian harga BBM
      bersubsidi pada September 2022.</p>
      <p><strong>Surplus dagang US$31,04 miliar</strong> berarti ekspor (US$264,7 miliar) lebih besar dari impor
      (US$233,7 miliar). Komoditas utama ekspor: batu bara, minyak sawit (CPO), dan besi-baja — ketiganya membuat
      ekspor 2022 mencetak rekor US$291,9 miliar saat harga komoditas dunia melonjak.</p>
    </section>
    <p class="src">Sumber: ${GDP.source}; inflasi &amp; perdagangan: BPS.</p>`;
  root.querySelector('#gdpChart').appendChild(chartCard(
    'PDB harga berlaku (Rp triliun)',
    GDP.note,
    barChart({ years: GDP.years, values: GDP.nominal, color: CHART_COLORS.teal, decimals: 0, title: 'PDB harga berlaku', suffix: ' T' }),
    GDP.source,
  ));
  const eco = root.querySelector('#ecoCharts');
  eco.appendChild(chartCard(
    'Pertumbuhan ekonomi vs inflasi (%)',
    'Dua garis yang bercerita tentang 2022: ekonomi pulih 5,31%, tetapi inflasi melonjak 5,51% karena harga energi. Pada 2024 keduanya kembali seimbang: tumbuh 5,03%, inflasi 1,57%.',
    lineChart({ years: INFLATION.years, series: [{ name: 'Pertumbuhan ekonomi', values: GDP.growth }, { name: 'Inflasi (Des y-on-y)', values: INFLATION.inflation }], colors: [CHART_COLORS.teal, CHART_COLORS.red], decimals: 2, title: INFLATION.title }),
    INFLATION.source,
    legend([{ name: 'Pertumbuhan ekonomi', color: CHART_COLORS.teal }, { name: 'Inflasi', color: CHART_COLORS.red }]),
  ));
  eco.appendChild(chartCard(
    'Ekspor dan impor barang (miliar US$)',
    TRADE.note,
    lineChart({ years: TRADE.years, series: [{ name: 'Ekspor', values: TRADE.exports }, { name: 'Impor', values: TRADE.imports }], colors: [CHART_COLORS.teal, CHART_COLORS.gold], decimals: 0, title: TRADE.title }),
    TRADE.source,
    legend([{ name: 'Ekspor', color: CHART_COLORS.teal }, { name: 'Impor', color: CHART_COLORS.gold }]),
  ));
  return root;
}

export function viewKerja() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Ketenagakerjaan</p>
      <h1>152,1 juta orang angkatan kerja</h1>
      <p class="lede">Dari jumlah itu 144,64 juta bekerja dan 7,47 juta menganggur (Agustus 2024). Tingkat pengangguran
      4,91% adalah yang terendah sejak 2019 — tetapi 6 dari 10 pekerja masih berada di sektor informal.</p>
    </section>
    <section class="kpi-row">${[HEADLINE[4], { id: 'tkp', label: 'Tingkat partisipasi angkatan kerja', value: '70,63%', sub: 'Agustus 2024', delta: 'naik dari 69,48% (Agt 2023)', source: 'BPS Sakernas, 2024' }, { id: 'inf2', label: 'Pekerja informal', value: '59,17%', sub: 'dari 144,64 jt pekerja', delta: 'turun dari 59,45% (Agt 2023)', source: 'BPS Sakernas, 2024' }].map(kpiCard).join('')}</section>
    <section class="two-col" id="kerjaCharts"></section>
    <section class="text-card">
      <h2>Di mana orang Indonesia bekerja?</h2>
      <p>Pertanian masih menyerap pekerja terbanyak (28,21%), diikuti perdagangan (18,84%) dan industri pengolahan
      (13,63%). Struktur ini menjelaskan mengapa produktivitas dan upah menjadi isu sentral: sektor dengan penyerapan
      terbesar justru bukan yang paling produktif.</p>
      <p>Pengangguran tertinggi ada pada lulusan SMK dan diploma — kelompok yang jumlahnya besar tetapi keterampilannya
      belum sepenuhnya cocok dengan lowongan yang tersedia. Sementara itu, pekerja formal baru 40,83%; sisanya bekerja
      tanpa perlindungan jaminan sosial penuh.</p>
    </section>
    <p class="src">Sumber: ${LABOUR.source}.</p>`;
  const kc = root.querySelector('#kerjaCharts');
  kc.appendChild(chartCard(
    'Pengangguran terbuka turun tiap tahun sejak 2021',
    'TPT Agustus melonjak ke 7,07% pada 2020 (pandemi), lalu turun bertahap: 6,49% (2021), 5,86% (2022), 5,32% (2023), 4,91% (2024).',
    lineChart({ years: INFLATION.years, series: [{ name: 'TPT Agustus', values: INFLATION.unemployment }], colors: [CHART_COLORS.red], decimals: 2, title: 'Tingkat pengangguran terbuka (%)' }),
    INFLATION.source,
  ));
  const sectors = chartCard(
    'Lapangan pekerjaan utama (% dari pekerja)',
    LABOUR.note,
    hbarChart({ rows: LABOUR.sectors.map((s, i) => ({ name: s.name, value: s.share, color: [CHART_COLORS.teal, CHART_COLORS.gold, CHART_COLORS.red, '#7a9a8d', '#c46a4a', CHART_COLORS.slate][i] })), valueFmt: (v) => `${v.toFixed(2)}%`, title: 'Pekerja menurut lapangan usaha' }),
    LABOUR.source,
  );
  kc.appendChild(sectors);
  return root;
}

export function viewSosial() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Sosial &amp; kesejahteraan</p>
      <h1>Kemiskinan 9,03%, IPM 75,02</h1>
      <p class="lede">Kemiskinan turun ke level terendah dalam sejarah pencatatan BPS pada Maret 2024, sementara Indeks
      Pembangunan Manusia naik ke 75,02 — kategori “tinggi” — didorong umur panjang, pendidikan, dan standar hidup.</p>
    </section>
    <section class="kpi-row">${[HEADLINE[5], HEADLINE[6], { id: 'gini', label: 'Rasio gini (ketimpangan)', value: '0,379', sub: 'Maret 2024', delta: 'turun dari 0,388 (Mar 2023)', source: 'BPS, 2024' }, { id: 'ahh', label: 'Angka harapan hidup', value: '73,9 thn', sub: 'tahun 2024', delta: 'naik dari 73,6 thn (2023)', source: 'BPS, 2024' }].map(kpiCard).join('')}</section>
    <section class="two-col" id="sosCharts"></section>
    <section class="text-card">
      <h2>Apa artinya angka-angka ini bagi warga?</h2>
      <p><strong>Kemiskinan 9,03%</strong> berarti 25,22 juta orang hidup di bawah garis kemiskinan — Rp582.932 per kapita
      per bulan pada Maret 2024 (garis kemiskinan nasional). Di desa, tingkat kemiskinan (11,79%) jauh lebih tinggi
      daripada di kota (7,09%).</p>
      <p><strong>IPM 75,02</strong> merangkum tiga hal: umur panjang dan hidup sehat (harapan hidup 73,9 tahun),
      pengetahuan (harapan lama sekolah 13,21 tahun; rata-rata lama sekolah 9,05 tahun), dan standar hidup layak
      (pengeluaran riil per kapita yang disesuaikan). Ketiganya naik pada 2024.</p>
      <p><strong>Rasio gini 0,379</strong> menunjukkan ketimpangan pengeluaran yang menurun tipis dari 0,388 setahun
      sebelumnya — ketimpangan di kota (0,409) masih lebih tinggi daripada di desa (0,306).</p>
    </section>
    <p class="src">Sumber: ${POVERTY.source}. Garis kemiskinan &amp; gini: BPS, Maret 2024.</p>`;
  const sc = root.querySelector('#sosCharts');
  sc.appendChild(chartCard(
    'Kemiskinan (%) dan IPM',
    POVERTY.note,
    lineChart({ years: POVERTY.years, series: [{ name: 'Kemiskinan (Maret)', values: POVERTY.poverty }, { name: 'IPM', values: POVERTY.hdi }], colors: [CHART_COLORS.red, CHART_COLORS.teal], decimals: 2, title: POVERTY.title }),
    POVERTY.source,
    legend([{ name: 'Kemiskinan (%)', color: CHART_COLORS.red }, { name: 'IPM (skala 0–100)', color: CHART_COLORS.teal }]),
  ));
  const donutHost = document.createElement('div');
  donutHost.className = 'chart-card';
  donutHost.innerHTML = `<h3>Di mana penduduk miskin tinggal?</h3>
    <p class="lede">Dari 25,22 juta penduduk miskin (Maret 2024), mayoritas tinggal di perdesaan — meski penduduk desa hanya sekitar 42% dari total penduduk.</p>
    <div class="donut-wrap"></div>
    <p class="legend"><span><i style="background:${CHART_COLORS.teal}"></i>Perdesaan — 15,07 jt (11,79%)</span><span><i style="background:${CHART_COLORS.gold}"></i>Perkotaan — 10,15 jt (7,09%)</span></p>
    ${sourceLine('BPS — Profil Kemiskinan, Maret 2024')}`;
  donutHost.querySelector('.donut-wrap').appendChild(donutChart({
    parts: [
      { name: 'Perdesaan', value: 15.07, color: CHART_COLORS.teal, centre: '59,8%', centreSub: 'di desa' },
      { name: 'Perkotaan', value: 10.15, color: CHART_COLORS.gold },
    ],
    title: 'Penduduk miskin menurut wilayah',
  }));
  sc.appendChild(donutHost);
  return root;
}

export function viewProvinsi() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Provinsi</p>
      <h1>20 provinsi terbesar, 2024</h1>
      <p class="lede">Tiga provinsi di Jawa menampung hampir separuh penduduk Indonesia. Ketik untuk mencari provinsi,
      atau klik judul kolom untuk mengurutkan. Data lengkap 38 provinsi tersedia di publikasi BPS.</p>
    </section>
    <section class="controls">
      <label class="search-box">Cari provinsi atau ibu kota
        <input type="search" id="provSearch" placeholder="mis. Jawa, Medan, Makassar…" autocomplete="off">
      </label>
      <label class="filter-box">Pulau
        <select id="provIsland">
          <option value="">Semua pulau</option>
          <option>Jawa</option>
          <option>Sumatera</option>
          <option>Kalimantan</option>
          <option>Sulawesi</option>
          <option>Bali</option>
          <option>Nusa Tenggara</option>
        </select>
      </label>
      <p class="count" id="provCount"></p>
    </section>
    <section id="provChart"></section>
    <section class="table-wrap">
      <table class="data-table" id="provTable">
        <thead><tr>
          <th><button data-sort="rank">#</button></th>
          <th><button data-sort="name">Provinsi</button></th>
          <th><button data-sort="capital">Ibu kota</button></th>
          <th><button data-sort="islands">Pulau</button></th>
          <th class="num"><button data-sort="pop">Penduduk (jt)</button></th>
          <th class="num"><button data-sort="share">Pangsa (%)</button></th>
        </tr></thead>
        <tbody></tbody>
      </table>
    </section>
    <p class="src">Sumber: BPS — estimasi penduduk pertengahan tahun 2024. ${PROVINCE_NOTE}</p>`;
  const tbody = root.querySelector('#provTable tbody');
  const search = root.querySelector('#provSearch');
  const island = root.querySelector('#provIsland');
  const count = root.querySelector('#provCount');
  let sortKey = 'rank';
  let sortDir = 1;
  let lastRows = PROVINCES;

  function renderRows() {
    const q = search.value.trim().toLowerCase();
    const isl = island.value;
    let rows = PROVINCES.map((p, i) => ({ ...p, rank: i + 1 }))
      .filter((p) => (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)) && (!isl || p.islands === isl));
    rows.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'id');
      return cmp * sortDir;
    });
    lastRows = rows;
    tbody.innerHTML = rows.map((p) => `<tr>
      <td>${p.rank}</td><td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.islands}</td>
      <td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.share.toFixed(2)}</td>
    </tr>`).join('') || '<tr><td colspan="6">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>';
    count.textContent = `Menampilkan ${rows.length} dari 20 provinsi`;
  }

  root.querySelectorAll('#provTable th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === 'name' || key === 'capital' || key === 'islands' ? 1 : -1; }
      root.querySelectorAll('#provTable th button').forEach((b) => b.classList.remove('sorted'));
      btn.classList.add('sorted');
      renderRows();
    });
  });
  search.addEventListener('input', renderRows);
  island.addEventListener('change', renderRows);
  renderRows();

  root.querySelector('#provChart').appendChild(chartCard(
    'Sepuluh provinsi terpadat (juta jiwa)',
    'Jawa Barat sendiri berpenduduk 50,35 juta — lebih banyak dari gabungan 28 provinsi terkecil. Ketimpangan sebaran ini adalah alasan utama pemerataan pembangunan menjadi agenda nasional.',
    hbarChart({ rows: PROVINCES.slice(0, 10).map((p) => ({ name: p.name, value: p.pop })), valueFmt: (v) => `${v.toFixed(2)} jt`, title: 'Penduduk 10 provinsi terbesar' }),
    'BPS — estimasi pertengahan tahun 2024',
  ));
  return root;
}

export function viewSumber() {
  const root = document.createElement('div');
  root.innerHTML = `
    <section class="pagehead">
      <p class="eyebrow">Sumber data &amp; metodologi</p>
      <h1>Dari mana semua angka ini?</h1>
      <p class="lede">DataNusa tidak mengarang angka dan tidak mengestimasi sendiri. Setiap angka dikutip dari publikasi
      resmi di bawah ini, lengkap dengan tahun rilisnya. Kalau sebuah angka di halaman lain tidak mencantumkan sumber,
      anggap saja angka itu belum terverifikasi.</p>
    </section>
    <section class="source-list">
      ${SOURCES.map((s) => `<article class="source-card">
        <h2>${s.name}</h2>
        <p><strong>Mencakup:</strong> ${s.what}</p>
        <p>${s.note}</p>
        <p class="src">Situs resmi: ${s.url}</p>
      </article>`).join('')}
    </section>
    <section class="text-card">
      <h2>Metodologi &amp; catatan</h2>
      <ol class="methods">${METHODS.map((m) => `<li>${m}</li>`).join('')}</ol>
    </section>
    <section class="text-card">
      <h2>Koreksi &amp; pembaruan</h2>
      <p>Angka resmi kadang direvisi BPS pada rilis berikutnya (misalnya angka PDB setelah sensus ekonomi). Bila ada
      revisi, halaman ini akan diperbarui dan perubahan dicatat di sini. Terakhir diperiksa: November 2026.</p>
      <p>Menemukan angka yang keliru? Periksa dulu sumber yang tercantum di bawah grafiknya — bila sumbernya berkata
      lain, kamillah yang salah, dan koreksi akan kami catat secara terbuka.</p>
    </section>`;
  return root;
}

export const ROUTES = {
  '': viewHome,
  penduduk: viewPenduduk,
  ekonomi: viewEkonomi,
  kerja: viewKerja,
  sosial: viewSosial,
  provinsi: viewProvinsi,
  sumber: viewSumber,
};

export const ROUTE_TITLES = {
  '': 'Beranda',
  penduduk: 'Penduduk',
  ekonomi: 'Ekonomi',
  kerja: 'Ketenagakerjaan',
  sosial: 'Sosial',
  provinsi: 'Provinsi',
  sumber: 'Sumber Data',
};
