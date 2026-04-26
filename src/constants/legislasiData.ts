
export type Stage = 'Perencanaan' | 'Penyusunan' | 'Pembahasan' | 'Pengesahan' | 'Pengundangan';

export interface RuuData {
  id: string;
  no: string;
  title: string;
  fullName: string;
  proponent: string;
  stage: Stage;
  progress: number; // 1-5
  days: number;
  description: string;
  controversies: string[];
  documents: { name: string; type: string; content?: string }[];
  polling: { agree: number; disagree: number; total: number };
  timeline: {
    stage: Stage;
    date: string;
    responsible: string;
    desc: string;
    docs: string[];
    isCompleted: boolean;
    isActive: boolean;
  }[];
}

const generateTimeline = (currentStage: Stage) => {
  const stages: Stage[] = ['Perencanaan', 'Penyusunan', 'Pembahasan', 'Pengesahan', 'Pengundangan'];
  const currentIndex = stages.indexOf(currentStage);
  
  return stages.map((s, i) => ({
    stage: s,
    date: i <= currentIndex ? '2024-01-15' : '-',
    responsible: s === 'Pembahasan' ? 'DPR RI & Pemerintah' : s === 'Pengundangan' ? 'Kementerian Sekretariat Negara' : 'Baleg DPR / Pemerintah',
    desc: `Keterangan tahapan ${s} untuk transparansi publik.`,
    docs: [`Draft_${s}.pdf`, `Naskah_Akademik_${s}.pdf`],
    isCompleted: i < currentIndex,
    isActive: i === currentIndex
  }));
};

export const PROLEGNAS_DATA: RuuData[] = [
  {
    id: 'ruu-perampasan-aset',
    no: 'RUU/2025/001',
    title: 'RUU Perampasan Aset',
    fullName: 'Rancangan Undang-Undang tentang Perampasan Aset Hasil Tindak Pidana',
    proponent: 'Pemerintah',
    stage: 'Pembahasan',
    progress: 3,
    days: 12,
    description: 'Mekanisme hukum untuk merampas aset hasil kejahatan tanpa harus menunggu putusan pidana inkrah (Non-Conviction Based Forfeiture). Dirancang untuk memiskinkan koruptor dan bandar narkoba.',
    controversies: [
      'Asas Praduga Tak Bersalah: Penegak hukum dapat merampas aset hanya berdasarkan dugaan kuat hasil tindak pidana.',
      'Beban Pembuktian Terbalik: Pemilik aset wajib membuktikan asal-usul kekayaannya di pengadilan.',
      'Potensi Abuse of Power: Kekhawatiran alat ini digunakan sebagai senjata politik.'
    ],
    documents: [
      { name: 'Naskah_Akademik_Perampasan_Aset.pdf', type: 'PDF', content: 'Naskah akademik ini menjelaskan urgensi pemulihan aset negara yang dikorupsi melalui mekanisme NCBF. Data menunjukkan efektivitas rendah mekanisme pidana konvensional dalam mengembalikan kerugian negara...' },
      { name: 'Draf_RUU_Pemerintah_V2.pdf', type: 'PDF', content: 'Pasal 1: Aset tindak pidana adalah harta kekayaan yang diduga berasal dari atau digunakan untuk tindak pidana. Pasal 2: Perampasan aset dilakukan demi keadilan...' }
    ],
    polling: { agree: 94, disagree: 6, total: 450000 },
    timeline: generateTimeline('Pembahasan')
  },
  {
    id: 'ruu-penyiaran',
    no: 'RUU/2025/002',
    title: 'Revisi UU Penyiaran',
    fullName: 'Rancangan Undang-Undang tentang Perubahan atas Undang-Undang Nomor 32 Tahun 2002 tentang Penyiaran',
    proponent: 'DPR',
    stage: 'Penyusunan',
    progress: 2,
    days: 5,
    description: 'Modernisasi aturan penyiaran untuk mencakup platform digital dan content creator sosial media.',
    controversies: [
      'Larangan Jurnalisme Investigasi: Draf pasal yang melarang penayangan konten investigatif memicu protes keras pers.',
      'Sensor Konten Digital: Perluasan wewenang KPI untuk menyensor konten di YouTube/TikTok dianggap mematikan kreasi.'
    ],
    documents: [
      { name: 'Draf_Harmonisasi_Baleg.pdf', type: 'PDF', content: 'Perubahan Pasal 50B: Melarang penayangan eksklusif karya jurnalistik investigasi. Alasan: Mencegah penghakiman oleh pers sebelum proses hukum selesai.' },
      { name: 'Kajian_Dampak_Digital.pdf', type: 'PDF', content: 'Kajian ini menelaah potensi pendapatan pajak dari konten digital dan perlindungan nilai-nilai moral di ruang publik...' }
    ],
    polling: { agree: 15, disagree: 85, total: 124000 },
    timeline: generateTimeline('Penyusunan')
  },
  {
    id: 'ruu-pprt',
    no: 'RUU/2025/003',
    title: 'RUU Perlindungan PRT',
    fullName: 'Rancangan Undang-Undang tentang Pelindungan Pekerja Rumah Tangga',
    proponent: 'DPR',
    stage: 'Pembahasan',
    progress: 3,
    days: 45,
    description: 'Mengakui PRT sebagai pekerja formal guna mendapatkan perlindungan upah layak dan jaminan sosial.',
    controversies: [
      'Hubungan Kekeluargaan vs Formal: Penolakan sebagian pemberi kerja karena dianggap menghilangkan unsur gotong royong.',
      'Sanksi Pidana: Ketentuan pidana bagi majikan yang melanggar hak PRT dianggap terlalu keras.'
    ],
    documents: [
      { name: 'Kajian_Sosiologis_PRT.pdf', type: 'PDF', content: 'Data kualitatif menunjukkan 80% PRT bekerja lebih dari 12 jam sehari tanpa hari libur. Perlindungan hukum diperlukan untuk menjamin hak asasi manusia...' },
      { name: 'Draf_RUU_PRT_Final.pdf', type: 'PDF', content: 'Pasal 10: Majikan wajib memberikan waktu istirahat mingguan paling sedikit 24 jam berturut-turut.' }
    ],
    polling: { agree: 95, disagree: 5, total: 312000 },
    timeline: generateTimeline('Pembahasan')
  },
  {
    id: 'ruu-pkr-polri',
    no: 'RUU/2025/004',
    title: 'Revisi UU Polri',
    fullName: 'Rancangan Undang-Undang tentang Perubahan atas UU Nomor 2 Tahun 2002 tentang Kepolisian Negara Republik Indonesia',
    proponent: 'DPR',
    stage: 'Penyusunan',
    progress: 2,
    days: 8,
    description: 'Perubahan struktur dan fungsi kepolisian, termasuk perluasan wewenang dalam pengawasan ruang siber.',
    controversies: [
      'Superbody Police: Kekhawatiran penumpukan kekuasaan tanpa mekanisme kontrol yang seimbang.',
      'Intelijen Keamanan: Wewenang melakukan penyadapan tanpa izin pengadilan dalam situasi tertentu.'
    ],
    documents: [
      { name: 'Draf_Inisiatif_DPR.pdf', type: 'PDF', content: 'Pasal 16 ayat (1) huruf q: Kepolisian berwenang melakukan tindakan pengamanan di ruang siber untuk kepentingan keamanan negara.' },
      { name: 'Analisis_Civil_Society.pdf', type: 'PDF', content: 'Laporan ini menyoroti potensi pelanggaran privasi warga negara jika penyadapan siber dilakukan tanpa supervisi yudisial yang ketat...' }
    ],
    polling: { agree: 28, disagree: 72, total: 560000 },
    timeline: generateTimeline('Penyusunan')
  },
  {
    id: 'ruu-ebet',
    no: 'RUU/2025/005',
    title: 'RUU Energi Baru Terbarukan',
    fullName: 'Rancangan Undang-Undang tentang Energi Baru dan Energi Terbarukan',
    proponent: 'Pemerintah',
    stage: 'Pembahasan',
    progress: 3,
    days: 20,
    description: 'Peta jalan transisi energi Indonesia dari fosil menuju energi bersih 2060.',
    controversies: [
      'Power Wheeling: Mekanisme sewa jaringan PLN oleh swasta yang memicu debat liberalisasi energi.',
      'Klasifikasi Nuklir: Masuknya nuklir sebagai energi baru yang masih ditentang aktivis lingkungan.'
    ],
    documents: [
      { name: 'Kajian_Transisi_Energi.pdf', type: 'PDF', content: 'Kajian ini memetakan potensi energi surya, bayu, dan panas bumi di seluruh Indonesia serta estimasi investasi yang dibutuhkan...' },
      { name: 'Draf_DIM_Pemerintah.pdf', type: 'PDF', content: 'Daftar Inventaris Masalah (DIM) nomor 402: Mengusulkan nuklir sebagai bagian dari bauran energi nasional untuk beban dasar (baseload).' }
    ],
    polling: { agree: 70, disagree: 30, total: 95000 },
    timeline: generateTimeline('Pembahasan')
  },
  {
    id: 'ruu-dkj',
    no: 'UU/2024/002',
    title: 'UU Daerah Khusus Jakarta',
    fullName: 'Undang-Undang Nomor 2 Tahun 2024 tentang Provinsi Daerah Khusus Jakarta',
    proponent: 'Pemerintah',
    stage: 'Pengundangan',
    progress: 5,
    days: 150,
    description: 'Regulasi status Jakarta sebagai pusat ekonomi global pasca tidak lagi menjadi Ibu Kota Negara.',
    controversies: [
      'Dewan Kawasan Aglomerasi: Wewenang Wapres memimpin dewan ini dianggap tumpang tindih dengan peran Gubernur.'
    ],
    documents: [
      { name: 'Salinan_UU_DKJ.pdf', type: 'PDF', content: 'Pasal 51: Jakarta ditetapkan sebagai pusat pertumbuhan ekonomi berskala global yang melayani kepentingan nasional.' },
      { name: 'Paparan_Transformasi_Jakarta.pdf', type: 'PDF', content: 'Presentasi ini menjelaskan rencana tata ruang Jakarta 2024-2045 yang berfokus pada transportasi publik dan hunian vertikal...' }
    ],
    polling: { agree: 62, disagree: 38, total: 110000 },
    timeline: generateTimeline('Pengundangan')
  },
  {
    id: 'ruu-kesejahteraan-ibu-anak',
    no: 'UU/2024/004',
    title: 'UU Kesejahteraan Ibu dan Anak',
    fullName: 'Undang-Undang Nomor 4 Tahun 2024 tentang Kesejahteraan Ibu dan Anak pada Fase Seribu Hari Pertama Kehidupan',
    proponent: 'DPR',
    stage: 'Pengundangan',
    progress: 5,
    days: 80,
    description: 'Menjamin hak ibu bekerja untuk mendapatkan cuti melahirkan hingga 6 bulan.',
    controversies: [
      'Cuti 6 Bulan: Kekhawatiran perusahaan swasta terkait beban gaji berlebih tanpa subsidi pemerintah.'
    ],
    documents: [
      { name: 'Panduan_KIA_2024.pdf', type: 'PDF', content: 'SOP bagi pemberi kerja dalam memberikan cuti melahirkan 3 bulan pertama (gaji penuh) dan 3 bulan berikutnya (gaji 75%).' },
      { name: 'Analisis_Ekonomi_Ibu.pdf', type: 'PDF', content: 'Laporan ini memperkirakan dampak positif peningkatan kualitas gizi anak terhadap produktivitas SDM Indonesia di tahun 2045...' }
    ],
    polling: { agree: 94, disagree: 6, total: 220000 },
    timeline: generateTimeline('Pengundangan')
  },
  {
    id: 'ruu-pbj-publik',
    no: 'RUU/2025/008',
    title: 'RUU Pengadaan Barang & Jasa',
    fullName: 'Rancangan Undang-Undang tentang Pengadaan Barang dan Jasa Publik',
    proponent: 'Pemerintah',
    stage: 'Pembahasan',
    progress: 3,
    days: 10,
    description: 'Mewajibkan penggunaan produk dalam negeri dan digitalisasi proses lelang.',
    controversies: [
      'Kewajiban Produk Lokal: Kekhawatiran penurunan kualitas jika produsen dalam negeri belum siap.'
    ],
    documents: [
      { name: 'Naskah_Akademik_PBJP.pdf', type: 'PDF', content: 'Urgensi standarisasi pengadaan di seluruh instansi pemerintah untuk menekan tingkat kebocoran anggaran negara...' },
      { name: 'Paparan_LKPP_2025.pdf', type: 'PDF', content: 'Strategi implementasi E-Purchasing dan E-Catalog yang lebih transparan dan inklusif bagi UMKM lokal.' }
    ],
    polling: { agree: 82, disagree: 18, total: 45000 },
    timeline: generateTimeline('Pembahasan')
  },
  {
    id: 'ruu-kesehatan-2',
    no: 'RUU/2025/009',
    title: 'RUU Omnibus Kesehatan II',
    fullName: 'Rancangan Undang-Undang tentang Perubahan atas UU Kesehatan (Transformasi Digital)',
    proponent: 'Pemerintah',
    stage: 'Pembahasan',
    progress: 3,
    days: 55,
    description: 'Digitalisasi rekam medis nasional dan integrasi sistem layanan kesehatan daerah.',
    controversies: [
      'Keamanan Data Medis: Resiko kebocoran data pada platform SatuSehat.',
      'Sentralisasi STR: Keluhan organisasi profesi terkait hilangnya kewenangan rekomendasi.'
    ],
    documents: [
      { name: 'Draf_Layanan_Digital.pdf', type: 'PDF', content: 'Pasal 24: Setiap individu berhak mendapatkan salinan rekam medis digitalnya melalui platform integrasi nasional.' },
      { name: 'Analisis_Satusehat.pdf', type: 'PDF', content: 'Hasil audit keamanan siber terhadap arsitektur pertukaran data kesehatan SatuSehat...' }
    ],
    polling: { agree: 45, disagree: 55, total: 32000 },
    timeline: generateTimeline('Pembahasan')
  },
  {
    id: 'ruu-masyarakat-adat',
    no: 'RUU/2025/010',
    title: 'RUU Masyarakat Hukum Adat',
    fullName: 'Rancangan Undang-Undang tentang Pengakuan dan Perlindungan Masyarakat Hukum Adat',
    proponent: 'DPR',
    stage: 'Pembahasan',
    progress: 3,
    days: 45,
    description: 'Memberikan pengakuan resmi terhadap hak tradisional masyarakat adat atas tanah ulayat.',
    controversies: [
      'Definisi Masyarakat Adat: Kriteria yang dianggap terlalu administratif dan memberatkan komunitas kecil.',
      'Konflik Agraria: Benturan dengan pemegang izin tambang/hutan eksisting di wilayah adat.'
    ],
    documents: [
      { name: 'Naskah_Akademik_Masy_Adat.pdf', type: 'PDF', content: 'Kajian ini menelusuri sejarah hukum adat di Indonesia dan kegagalan negara dalam memberikan kepastian hukum selama 79 tahun...' },
      { name: 'Draf_V5_Baleg.pdf', type: 'PDF', content: 'Pasal 8: Pengakuan wilayah adat ditetapkan melalui keputusan Menteri berdasarkan rekomendasi Panitia Masyarakat Hukum Adat.' }
    ],
    polling: { agree: 88, disagree: 12, total: 312000 },
    timeline: generateTimeline('Pembahasan')
  },
  // Extra data to show volume
  ...Array.from({ length: 40 }).map((_, i) => ({
    id: `ruu-extra-${i}`,
    no: `RUU/2025/1${i+15}`,
    title: `RUU Strategis Nasional Cluster ${String.fromCharCode(65 + (i % 26))}`,
    fullName: `Rancangan Undang-Undang Strategis Nasional Cluster ${i + 1}`,
    proponent: i % 3 === 0 ? 'Pemerintah' : i % 3 === 1 ? 'DPR' : 'DPD',
    stage: ['Perencanaan', 'Penyusunan', 'Pembahasan', 'Pengesahan', 'Pengundangan'][i % 5] as Stage,
    progress: (i % 5) + 1,
    days: (i + 1) * 7,
    description: 'Deskripsi simulasi untuk keperluan transparansi legislasi nasional.',
    controversies: ['Poin perdebatan teknis', 'Poin perdebatan administratif'],
    polling: { agree: 50 + (i % 20), disagree: 50 - (i % 20), total: 5000 * (i+1) },
    documents: [{ name: `Dokumen_Internal_${i}.pdf`, type: 'PDF', content: 'Konten dokumen simulasi...' }],
    timeline: generateTimeline(['Perencanaan', 'Penyusunan', 'Pembahasan', 'Pengesahan', 'Pengundangan'][i % 5] as Stage)
  }))
];

export const PROLEGDA_DATA: Record<string, RuuData[]> = {
  'DKI Jakarta': [
    {
      id: 'raperda-dkj-ekstra',
      no: 'RA/DKI/2025/01',
      title: 'Raperda Implementasi UU DKJ',
      fullName: 'Rancangan Peraturan Daerah tentang Tata Kelola Jakarta sebagai Pusat Ekonomi Global',
      proponent: 'DPRD DKI',
      stage: 'Pembahasan',
      progress: 3,
      days: 40,
      description: 'Menindaklanjuti UU DKJ untuk mengatur rincian kewenangan khusus Jakarta dalam bidang energi, perhubungan, dan perumahan.',
      controversies: ['Kewenangan Gubernur vs Dewan Aglomerasi.', 'Nasib aset-aset negara pasca IKN.'],
      polling: { agree: 55, disagree: 45, total: 85000 },
      documents: [
          { name: 'Kajian_Jakarta_Global.pdf', type: 'PDF', content: 'Kajian ini menganalisis model kota global seperti Singapura dan Tokyo untuk diterapkan di Jakarta...' },
          { name: 'Draf_Raperda_Bab1.pdf', type: 'PDF', content: 'Pasal 1: Jakarta adalah kota daerah khusus yang berfungsi sebagai pusat ekonomi nasional.' }
      ],
      timeline: generateTimeline('Pembahasan')
    },
    {
        id: 'raperda-banjir-jakarta',
        no: 'RA/DKI/2025/05',
        title: 'Raperda Penanggulangan Banjir Terpadu',
        fullName: 'Rancangan Peraturan Daerah tentang Percepatan Pembangunan Infrastruktur Penanggulangan Banjir',
        proponent: 'Pemerintah Provinsi',
        stage: 'Penyusunan',
        progress: 2,
        days: 15,
        description: 'Mewajibkan sumur resapan pada setiap bangunan baru dan percepatan normalisasi sungai.',
        controversies: ['Ganti rugi lahan bantaran sungai.', 'Efektivitas sumur resapan di tanah jenuh air.'],
        polling: { agree: 82, disagree: 18, total: 42000 },
        documents: [{ name: 'Peta_Jalan_Banjir_2030.pdf', type: 'PDF', content: 'Peta jalan ini mencakup pembangunan waduk baru dan sistem pompa otomatis di 12 titik rawan...' }],
        timeline: generateTimeline('Penyusunan')
    }
  ],
  'Bali': [
    {
      id: 'raperda-sampah-bali',
      no: 'RA/BALI/2025/01',
      title: 'Raperda Sampah Berbasis Budaya',
      fullName: 'Rancangan Peraturan Daerah Provinsi Bali tentang Pengelolaan Sampah Berbasis Sumber dengan Kearifan Lokal',
      proponent: 'DPRD',
      stage: 'Pembahasan',
      progress: 3,
      days: 30,
      description: 'Mengintegrasikan peran Desa Adat dalam pengelolaan sampah plastik di wilayah pesisir dan pariwisata.',
      controversies: ['Pembagian tanggung jawab antara pemda dan desa adat.', 'Pendanaan operasional TPS3R.'],
      polling: { agree: 88, disagree: 12, total: 15000 },
      documents: [
          { name: 'Naskah_Akademik_Sampah_Bali.pdf', type: 'PDF', content: 'Menjelaskan kegagalan sistem TPA konvensional di Bali dan perlunya kembalinya sistem pengelolaan di tingkat komunitas (banjar)...' },
          { name: 'Draf_V2_Sampah.pdf', type: 'PDF', content: 'Pasal 15: Setiap Desa Adat dapat mengenakan sanksi adat bagi pelanggar kebersihan lingkungan.' }
      ],
      timeline: generateTimeline('Pembahasan')
    }
  ],
  'Yogyakarta': [
    {
      id: 'raperda-warisan-jogja',
      no: 'RA/DIY/2025/01',
      title: 'Raperda Tata Ruang Sumbu Filosofi',
      fullName: 'Rancangan Peraturan Daerah Istimewa Yogyakarta tentang Pelestarian Sumbu Filosofi',
      proponent: 'DPRD DIY',
      stage: 'Pembahasan',
      progress: 4,
      days: 100,
      description: 'Penyelarasan pembangunan fisik dengan status Warisan Dunia UNESCO.',
      controversies: ['Pembatasan ketinggian bangunan.', 'Relokasi PKL Malioboro.'],
      polling: { agree: 72, disagree: 28, total: 25000 },
      documents: [{ name: 'Panduan_UNESCO_Jogja.pdf', type: 'PDF', content: 'Kriteria pelestarian kawasan cagar buday sumbu imajiner antara Merapi, Kraton, dan Laut Selatan...' }],
      timeline: generateTimeline('Pembahasan')
    }
  ],
  'Jawa Barat': [
    {
      id: 'raperda-pesantren',
      no: 'RA/JABAR/2025/03',
      title: 'Raperda Pendanaan Pesantren',
      fullName: 'Rancangan Peraturan Daerah Provinsi Jawa Barat tentang Fasilitasi Penyelenggaraan Pesantren',
      proponent: 'Gubernur',
      stage: 'Penyusunan',
      progress: 2,
      days: 20,
      description: 'Landasan hukum bagi hibah daerah untuk pengembangan ekonomi digital pesantren.',
      controversies: ['Transparansi dana hibah.', 'Keadilan bagi lembaga non-keagamaan.'],
      polling: { agree: 80, disagree: 20, total: 45000 },
      documents: [{ name: 'Draf_Hibah_Pesantren.pdf', type: 'PDF', content: 'Pasal 5: Pemerintah Daerah mengalokasikan anggaran khusus dalam APBD untuk pemberdayaan ekonomi pesantren.' }],
      timeline: generateTimeline('Penyusunan')
    }
  ],
  'Kalimantan Timur': [
    {
      id: 'raperda-buffer-ikn',
      no: 'RA/KALTIM/2025/08',
      title: 'Raperda Penyangga IKN',
      fullName: 'Rancangan Peraturan Daerah Provinsi Kalimantan Timur tentang Kawasan Strategis Penyangga IKN',
      proponent: 'DPRD',
      stage: 'Penyusunan',
      progress: 2,
      days: 35,
      description: 'Pengembangan Balikpapan dan Samarinda sebagai pendukung utama IKN.',
      controversies: ['Kesenjangan pembangunan.', 'Inflasi harga tanah.'],
      polling: { agree: 58, disagree: 42, total: 42000 },
      documents: [{ name: 'Kajian_IKN_Kaltim.pdf', type: 'PDF', content: 'Analisis linkage ekonomi antara pusat pemerintahan baru dengan sentra ekonomi di Kalimantan Timur...' }],
      timeline: generateTimeline('Penyusunan')
    }
  ],
  'Aceh': [], 'NTB (Mataram)': [], 'Lombok': [], 'Jawa Timur': [], 'Sumatera Utara': []
};

// Generate more Prolegda
Object.keys(PROLEGDA_DATA).forEach(region => {
    if (PROLEGDA_DATA[region].length === 0) {
        PROLEGDA_DATA[region] = Array.from({ length: 5 }).map((_, i) => ({
            id: `extra-daerah-${region}-${i}`,
            no: `RA/${region.substring(0,3).toUpperCase()}/2025/${i+10}`,
            title: `Raperda Strategis ${region} ${i+1}`,
            fullName: `Rancangan Peraturan Daerah Strategis ${region} Cluster ${i+1}`,
            proponent: 'DPRD',
            stage: ['Perencanaan', 'Penyusunan', 'Pembahasan'][i % 3] as Stage,
            progress: (i % 3) + 1,
            days: (i + 1) * 5,
            description: `Rancangan peraturan daerah penting untuk kemajuan ${region}.`,
            controversies: ['Perdebatan anggaran daerah'],
            polling: { agree: 60 + i, disagree: 40 - i, total: 5000 },
            documents: [{ name: 'Draf_Simulatif.pdf', type: 'PDF', content: 'Konten simulasi...' }],
            timeline: generateTimeline(['Perencanaan', 'Penyusunan', 'Pembahasan'][i % 3] as Stage)
        }));
    }
});
