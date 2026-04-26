export interface TimelineEvent {
  date: string;
  agenda: string;
  result?: string;
}

export interface JudicialReview {
  id: string;
  caseNumber: string;
  targetLaw: string;
  applicant: string;
  status: 'Sedang Diuji' | 'Dikabulkan' | 'Ditolak' | 'Dikabulkan Sebagian';
  lastDate: string;
  court: 'MK' | 'MA';

  summary: string;
  disputedArticle: string;
  applicantArguments: string[];
  governmentResponse: string;
  implications: string;
  timeline: TimelineEvent[];
}

export const JUDICIAL_REVIEWS: JudicialReview[] = [
  {
    id: 'jr1',
    caseNumber: 'No. 168/PUU-XXI/2023',
    targetLaw: 'UU Cipta Kerja',
    applicant: 'Partai Buruh & Konfederasi Serikat Pekerja',
    status: 'Sedang Diuji',
    lastDate: '15 Okt 2024',
    court: 'MK',
    summary: 'Pemohon menggugat inkonstitusionalitas formal dan material dari Perppu Cipta Kerja yang telah disahkan menjadi UU, karena dianggap proses pembuatannya tidak melibatkan partisipasi bermakna dari publik dan mengurangi hak-hak dasar buruh.',
    disputedArticle: 'Pasal 81 UU No. 6 Tahun 2023 (Mengubah UU Ketenagakerjaan terkait upah, pesangon, dan outsourcing).',
    applicantArguments: [
      'Proses pembentukan UU tidak partisipatif (Meaningful Participation).',
      'Aturan outsourcing (alih daya) diperluas tanpa batas jenis pekerjaan yang jelas.',
      'Sistem upah minimum menghilangkan peran Dewan Pengupahan Daerah.'
    ],
    governmentResponse: 'Pemerintah berargumen bahwa perubahan diperlukan untuk fleksibilitas investasi, penciptaan lapangan kerja secara masif, dan adaptasi terhadap krisis ekonomi pasca-pandemi.',
    implications: 'Bila dikabulkan, pemerintah mungkin diwajibkan mengembalikan skema pesangon dan outsourcing seperti UU Ketenagakerjaan sebelumnya, atau proses pembuatan UU harus diulang sepenuhnya.',
    timeline: [
      { date: '15 Okt 2024', agenda: 'Mendengarkan keterangan ahli dari pihak Pemohon dan Pemerintah.' },
      { date: '10 Sep 2024', agenda: 'Pemeriksaan Persidangan: Jawaban Pemerintah.' },
      { date: '11 Agu 2023', agenda: 'Pendaftaran dan Sidang Pendahuluan.' }
    ]
  },
  {
    id: 'jr2',
    caseNumber: 'No. 91/PUU-XVIII/2020',
    targetLaw: 'UU Cipta Kerja (Versi Awal)',
    applicant: 'Sejumlah Organisasi Masyarakat',
    status: 'Dikabulkan Sebagian',
    lastDate: '25 Nov 2021',
    court: 'MK',
    summary: 'MK menyatakan bahwa pembentukan UU Cipta Kerja awal cacat formil karena menggunakan metode omnibus law yang saat itu belum diakui dalam UU P3 dan tidak memenuhi asas keterbukaan.',
    disputedArticle: 'Proses Pembentukan Undang-Undang secara keseluruhan (Cacat Formil).',
    applicantArguments: [
      'Naskah akademik dan draf tidak dapat diakses publik dengan mudah.',
      'Metode omnibus law tidak dikenal dalam prosedur pembentukan peraturan perundang-undangan.'
    ],
    governmentResponse: 'Inovasi hukum perlu dilakukan untuk sinkronisasi regulasi yang tumpang tindih.',
    implications: 'UU Cipta Kerja dinyatakan inkonstitusional bersyarat. Pemerintah diberi waktu 2 tahun untuk memperbaiki proses pembentukannya. Ini melahirkan Perppu Cipta Kerja.',
    timeline: [
      { date: '25 Nov 2021', agenda: 'Sidang Pembacaan Putusan (Inkonstitusional Bersyarat).' }
    ]
  },
  {
    id: 'jr3',
    caseNumber: 'No. 55/PUU-XX/2022',
    targetLaw: 'UU ITE Pasal 27',
    applicant: 'Aliansi Jurnalis',
    status: 'Ditolak',
    lastDate: '30 Mei 2023',
    court: 'MK',
    summary: 'Pemohon menganggap pasal pencemaran nama baik di UU ITE bertentangan dengan kebebasan berpendapat dan sering digunakan untuk mengkriminalisasi jurnalis dan aktivis.',
    disputedArticle: 'Pasal 27 Ayat (3) UU Informasi dan Transaksi Elektronik.',
    applicantArguments: [
      'Bersifat karet dan sering disalahgunakan.',
      'Melanggar Pasal 28E UUD 1945 terkait kebabasan berekspresi.'
    ],
    governmentResponse: 'Pasal tersebut masih diperlukan untuk melindungi hak dan reputasi warga negara di ruang digital, namun penegakannya telah dibekali SKB 3 Menteri agar tidak serampangan.',
    implications: 'Pasal tetap berlaku, namun penegak hukum didorong mematuhi pedoman interpretasi bersama.',
    timeline: [
      { date: '30 Mei 2023', agenda: 'Pembacaan Putusan (Ditolak).' }
    ]
  },
  {
    id: 'jr4',
    caseNumber: 'No. 11P/HUM/2024',
    targetLaw: 'Permendag No 31/2023',
    applicant: 'Asosiasi E-Commerce',
    status: 'Sedang Diuji',
    lastDate: '12 Jan 2024',
    court: 'MA',
    summary: 'Gugatan terhadap larangan social commerce berjualan langsung. Dianggap membatasi inovasi bisnis.',
    disputedArticle: 'Pasal 21 Permendag 31/2023',
    applicantArguments: ['Membatasi perdagangan', 'Hanya menguntungkan pasar offline secara artifisial'],
    governmentResponse: 'Perlu ada pemisahan jelas antara media sosial dan e-commerce untuk melindungi UMKM dan data pengguna.',
    implications: 'Belum ada putusan final, namun berdampak besar pada model bisnis seperti TikTok Shop.',
    timeline: []
  }
];

// Add bulk data
for(let i = 5; i <= 35; i++) {
  const courts: ('MK'|'MA')[] = ['MK', 'MA'];
  const statuses: JudicialReview['status'][] = ['Sedang Diuji', 'Dikabulkan', 'Ditolak', 'Dikabulkan Sebagian'];
  JUDICIAL_REVIEWS.push({
    id: `jr${i}`,
    caseNumber: `No. ${i}0/PUU-X/${2020+(i%5)}`,
    targetLaw: `UU Nomor ${i} Tahun ${2000+(i%20)}`,
    applicant: `Pemohon Sipil ${i}`,
    status: statuses[i % 4],
    lastDate: `01 Jan ${2020+(i%5)}`,
    court: courts[i % 2],
    summary: `Ringkasan singkat untuk kasus perkara nomor ${i} yang menguji konsitusionalitas perundang-undangan di Indonesia demi menjaga hak warga.`,
    disputedArticle: `Pasal ${i} Ayat ${i%3} Undang-Undang Terkait`,
    applicantArguments: ['Melanggar hak konstitusional warga negara.', 'Menimbulkan ketidakpastian hukum.'],
    governmentResponse: 'Norma tersebut sudah sesuai dengan UUD 1945 dan tujuannya untuk kesejahteraan bersama.',
    implications: `Akan berdampak pada pelaksanaan pasal terkait.`,
    timeline: [
      { date: `01 Jan ${2020+(i%5)}`, agenda: 'Sidang Pemeriksaan' }
    ]
  });
}
