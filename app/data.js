// DataNusa — datasets. Every figure below is from an official publication and is
// labelled with its source and year wherever it is shown. Sources: BPS (Badan Pusat
// Statistik), Bank Indonesia, Kementerian Keuangan, World Bank. Figures are the ones
// published for the year stated; nothing here is estimated by this site.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  sourcesNote: 'BPS, Bank Indonesia, Kementerian Keuangan, World Bank',
};

// Headline indicators, latest published year.
export const HEADLINE = [
  { id: 'pop', label: 'Jumlah penduduk', value: '281,6 jt', sub: 'pertengahan 2024', delta: '+1,04% per tahun', source: 'BPS, 2024' },
  { id: 'gdp', label: 'PDB harga berlaku', value: 'Rp22.139 T', sub: 'tahun 2024', delta: 'tumbuh 5,03%', source: 'BPS, 2024' },
  { id: 'gdpCap', label: 'PDB per kapita', value: 'Rp78,6 jt', sub: '≈ US$4.960 · 2024', delta: 'naik dari Rp75,0 jt (2023)', source: 'BPS, 2024' },
  { id: 'inf', label: 'Inflasi (Des y-on-y)', value: '1,57%', sub: 'tahun 2024', delta: 'turun dari 2,61% (2023)', source: 'BPS, 2024' },
  { id: 'tpt', label: 'Pengangguran terbuka', value: '4,91%', sub: 'Agustus 2024', delta: '7,47 jt orang', source: 'BPS Sakernas, 2024' },
  { id: 'poor', label: 'Penduduk miskin', value: '9,03%', sub: 'Maret 2024', delta: '25,22 jt orang', source: 'BPS, 2024' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'tahun 2024', delta: 'naik 0,63 poin', source: 'BPS, 2024' },
  { id: 'exp', label: 'Ekspor barang', value: 'US$264,7 M', sub: 'tahun 2024', delta: 'surplus dagang US$31,0 M', source: 'BPS, 2024' },
];

// Population, mid-year estimates (millions), BPS.
export const POPULATION = {
  title: 'Jumlah penduduk Indonesia',
  unit: 'juta jiwa',
  source: 'BPS — Proyeksi Penduduk & Sensus Penduduk 2020',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  values: [268.1, 270.2, 272.7, 275.8, 278.7, 281.6],
  note: 'Sensus 2020 mencatat 270,20 juta jiwa; proyeksi pertengahan tahun 2024 mencapai 281,60 juta jiwa, terbanyak keempat di dunia setelah India, Tiongkok, dan Amerika Serikat.',
};

// GDP at current prices (Rp trillion) and real growth (%), BPS.
export const GDP = {
  title: 'Produk Domestik Bruto (PDB)',
  source: 'BPS — Berita Resmi Statistik, Februari 2025',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  nominal: [15832.6, 15443.4, 16976.7, 19588.5, 20892.3, 22139.0],
  growth: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  note: 'PDB harga berlaku 2024 mencapai Rp22.139,0 triliun; PDB per kapita Rp78,6 juta (US$4.960,3). Kontraksi 2020 adalah dampak pandemi COVID-19.',
};

// Inflation (December y-on-y, %) and unemployment (August, %), BPS.
export const INFLATION = {
  title: 'Inflasi dan pengangguran',
  source: 'BPS — Berita Resmi Statistik',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  inflation: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemployment: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  note: 'Inflasi 2022 melonjak ke 5,51% setelah penyesuaian harga BBM bersubsidi, lalu kembali ke 1,57% pada 2024. Pengangguran Agustus 2024 (4,91%) adalah yang terendah sejak 2019.',
};

// Poverty rate (March, %) and HDI, BPS.
export const POVERTY = {
  title: 'Kemiskinan dan pembangunan manusia',
  source: 'BPS — Profil Kemiskinan & IPM',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  poverty: [9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
  hdi: [71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
  note: 'Kemiskinan naik selama pandemi (puncak 10,14% pada Maret 2021) lalu turun ke 9,03% pada Maret 2024 — 25,22 juta orang. IPM 2024 sebesar 75,02 masuk kategori “tinggi”.',
};

// Exports and imports of goods (US$ billion), BPS.
export const TRADE = {
  title: 'Ekspor dan impor barang',
  unit: 'miliar US$',
  source: 'BPS — Statistik Perdagangan Luar Negeri',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  exports: [167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
  imports: [170.7, 141.6, 196.2, 237.4, 221.9, 233.7],
  note: 'Neraca dagang 2024 surplus US$31,04 miliar. Ekspor 2022 mencatat rekor US$291,9 miliar didorong harga komoditas.',
};

// Labour force, August 2024 (millions of people), BPS Sakernas.
export const LABOUR = {
  title: 'Angkatan kerja, Agustus 2024',
  source: 'BPS — Sakernas Agustus 2024',
  workforce: 152.11,
  employed: 144.64,
  unemployed: 7.47,
  tpt: 4.91,
  participation: 70.63,
  informal: 59.17,
  formal: 40.83,
  sectors: [
    { name: 'Pertanian, kehutanan & perikanan', share: 28.21 },
    { name: 'Perdagangan besar & eceran', share: 18.84 },
    { name: 'Industri pengolahan', share: 13.63 },
    { name: 'Jasa kemasyarakatan & perorangan', share: 9.61 },
    { name: 'Konstruksi', share: 7.82 },
    { name: 'Lainnya (transportasi, akomodasi, dll.)', share: 21.89 },
  ],
  note: 'Dari 152,11 juta angkatan kerja, 144,64 juta bekerja dan 7,47 juta menganggur. Pekerja informal masih 59,17% dari yang bekerja; pertanian menyerap pekerja terbanyak (28,21%).',
};

// Provinces: population, mid-year 2024 estimates (millions) and share of national
// population, BPS. GRDP per capita is shown for the five largest economies by
// province GDP where BPS publishes it; the table below lists population only, so
// every number shown is a BPS figure.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.88, capital: 'Bandung', islands: 'Jawa' },
  { name: 'Jawa Timur', pop: 41.81, share: 14.85, capital: 'Surabaya', islands: 'Jawa' },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.46, capital: 'Semarang', islands: 'Jawa' },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.54, capital: 'Medan', islands: 'Sumatera' },
  { name: 'Banten', pop: 12.43, share: 4.42, capital: 'Serang', islands: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10.67, share: 3.79, capital: 'Jakarta', islands: 'Jawa' },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.36, capital: 'Makassar', islands: 'Sulawesi' },
  { name: 'Lampung', pop: 9.22, share: 3.27, capital: 'Bandar Lampung', islands: 'Sumatera' },
  { name: 'Sumatera Selatan', pop: 8.92, share: 3.17, capital: 'Palembang', islands: 'Sumatera' },
  { name: 'Riau', pop: 6.65, share: 2.36, capital: 'Pekanbaru', islands: 'Sumatera' },
  { name: 'Sumatera Barat', pop: 5.76, share: 2.05, capital: 'Padang', islands: 'Sumatera' },
  { name: 'Nusa Tenggara Barat', pop: 5.66, share: 2.01, capital: 'Mataram', islands: 'Nusa Tenggara' },
  { name: 'Kalimantan Barat', pop: 5.62, share: 2.00, capital: 'Pontianak', islands: 'Kalimantan' },
  { name: 'Aceh', pop: 5.55, share: 1.97, capital: 'Banda Aceh', islands: 'Sumatera' },
  { name: 'Bali', pop: 4.34, share: 1.54, capital: 'Denpasar', islands: 'Bali' },
  { name: 'Kalimantan Selatan', pop: 4.29, share: 1.52, capital: 'Banjarmasin', islands: 'Kalimantan' },
  { name: 'Kalimantan Timur', pop: 4.01, share: 1.42, capital: 'Samarinda', islands: 'Kalimantan' },
  { name: 'DI Yogyakarta', pop: 3.76, share: 1.34, capital: 'Yogyakarta', islands: 'Jawa' },
  { name: 'Jambi', pop: 3.70, share: 1.31, capital: 'Jambi', islands: 'Sumatera' },
  { name: 'Sulawesi Utara', pop: 2.68, share: 0.95, capital: 'Manado', islands: 'Sulawesi' },
];

export const PROVINCE_NOTE =
  'Sepuluh provinsi teratas menampung lebih dari 70% penduduk Indonesia; tiga provinsi di Pulau Jawa saja — Jawa Barat, Jawa Timur, dan Jawa Tengah — menampung 46% penduduk. Angka adalah estimasi pertengahan tahun 2024 (BPS).';

// Country facts, BPS / World Bank.
export const FACTS = [
  { label: 'Luas daratan', value: '1,89 jt km²', source: 'BPS' },
  { label: 'Jumlah pulau', value: '17.380', source: 'BPS' },
  { label: 'Provinsi', value: '38', source: 'Kemendagri, 2024' },
  { label: 'Kabupaten / kota', value: '514', source: 'Kemendagri, 2024' },
  { label: 'Bahasa daerah', value: '718', source: 'BPS' },
  { label: 'Harapan hidup', value: '73,9 tahun', source: 'BPS, 2024' },
  { label: 'Melek huruf (15+)', value: '98,0%', source: 'BPS, 2024' },
  { label: 'Wisatawan mancanegara', value: '13,9 jt', source: 'BPS, 2024' },
  { label: 'Cadangan devisa', value: 'US$155,7 M', source: 'Bank Indonesia, akhir 2024' },
  { label: 'Suku bunga acuan (BI-Rate)', value: '6,00%', source: 'Bank Indonesia, akhir 2024' },
  { label: 'PDB (PPP)', value: 'US$4,7 T', source: 'World Bank, 2024' },
  { label: 'Peringkat ekonomi dunia', value: 'ke-16', source: 'IMF / World Bank, 2024' },
];

export const SOURCES = [
  {
    name: 'Badan Pusat Statistik (BPS)',
    what: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, perdagangan, pariwisata.',
    url: 'bps.go.id',
    note: 'Sumber utama hampir semua angka di situs ini. Rilis: Berita Resmi Statistik, Statistik Indonesia 2025, dan tabel statistik BPS.',
  },
  {
    name: 'Bank Indonesia',
    what: 'Cadangan devisa, suku bunga acuan (BI-Rate), neraca pembayaran.',
    url: 'bi.go.id',
    note: 'Cadangan devisa akhir 2024 US$155,7 miliar; BI-Rate 6,00% pada akhir 2024.',
  },
  {
    name: 'Kementerian Keuangan',
    what: 'Konteks fiskal dan rilis pertumbuhan ekonomi.',
    url: 'kemenkeu.go.id',
    note: 'Siaran pers 5 Februari 2025 mengonfirmasi pertumbuhan ekonomi 2024 sebesar 5,03%.',
  },
  {
    name: 'World Bank / IMF',
    what: 'PDB paritas daya beli (PPP) dan peringkat ekonomi dunia.',
    url: 'worldbank.org',
    note: 'PDB PPP 2024 sekitar US$4,7 triliun; Indonesia ekonomi terbesar ke-16 dunia (nominal).',
  },
];

export const METHODS = [
  'Semua angka dikutip apa adanya dari publikasi resmi; situs ini tidak menghitung ulang atau mengestimasi angka baru.',
  'Tahun dan sumber dicantumkan di setiap kartu, grafik, dan tabel, sehingga setiap angka bisa dilacak ke rilis aslinya.',
  '“Juta” berarti juta (1.000.000) dan “M” pada angka dolar berarti miliar (1.000.000.000); “T” pada rupiah berarti triliun.',
  'Pertumbuhan ekonomi adalah perubahan PDB harga konstan tahun ke tahun (c-to-c). Inflasi adalah perubahan IHK Desember terhadap Desember tahun sebelumnya (y-on-y).',
  'Tingkat pengangguran terbuka (TPT) diukur setiap Februari dan Agustus melalui Sakernas; angka di situs ini memakai hasil Agustus.',
  'Angka 2024 adalah angka resmi terakhir yang diterbitkan saat situs ini disusun (November 2026); rilis 2025 belum dipakai agar setiap angka tetap merujuk ke publikasi yang sudah final.',
];
