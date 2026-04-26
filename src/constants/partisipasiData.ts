export const MOCK_POLLS = [
  { id: '1', title: 'RUU Pelindungan Data Pribadi', stage: 'Pembicaraan Tingkat II', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 75, disagree: 25, total: 125000 },
  { id: '2', title: 'RUU Ketenagakerjaan', stage: 'Harmonisasi', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 45, disagree: 55, total: 345000 },
  { id: '3', title: 'RUU Penyiaran', stage: 'Penyusunan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 20, disagree: 80, total: 512000 },
  { id: '4', title: 'RUU Energi Baru Terbarukan', stage: 'Pembahasan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 85, disagree: 15, total: 89000 },
  { id: '5', title: 'RUU Masyarakat Hukum Adat', stage: 'Harmonisasi', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 92, disagree: 8, total: 112000 },
  { id: '6', title: 'RUU Perampasan Aset', stage: 'Panitia Kerja', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 98, disagree: 2, total: 1540000 },
  { id: '7', title: 'RUU Kesehatan', stage: 'Disahkan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 55, disagree: 45, total: 421000 },
  { id: '8', title: 'RUU Sistem Pendidikan Nasional', stage: 'Penyusunan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 60, disagree: 40, total: 310000 },
  { id: '9', title: 'RUU Perubahan Iklim', stage: 'Prolegnas Prioritas', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 88, disagree: 12, total: 180000 },
  { id: '10', title: 'RUU Ibu Kota Negara', stage: 'Disahkan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 52, disagree: 48, total: 980000 },
  { id: '11', title: 'RUU KUHP (Revisi)', stage: 'Pembahasan RDPU', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 30, disagree: 70, total: 1100000 },
  { id: '12', title: 'RUU Kesejahteraan Ibu dan Anak', stage: 'Harmonisasi', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 78, disagree: 22, total: 245000 },
  { id: '13', title: 'RUU Kepolisian', stage: 'Penyusunan', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 35, disagree: 65, total: 450000 },
  { id: '14', title: 'RUU Penyelenggaraan Pemilu', stage: 'Panja', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 40, disagree: 60, total: 320000 },
  { id: '15', title: 'RUU Cipta Kerja (Omnibus)', stage: 'Evaluasi MK', question: 'Apakah kamu mendukung RUU ini dalam bentuk saat ini?', agree: 25, disagree: 75, total: 2500000 }
];

export const MOCK_THREADS = [
  { id: 'T1', title: 'Pasal 88C RUU Ketenagakerjaan — Apakah upah minimum sektoral melindungi buruh?', author: 'Bima S.', role: 'Serikat Pekerja', replies: 47, upvotes: 312, lastActive: '10m', body: 'Menurut saya pasal ini justru melemahkan daya tawar buruh di sektor padat karya. Dengan dihilangkannya standar upah sektoral secara eksplisit di tingkat nasional, pemerintah daerah sering kali mendapat tekanan dari asosiasi pengusaha setempat. Ini bisa berbahaya bagi buruh di industri garmen atau manufaktur yang margin keuntungannya sudah tipis. Apakah ada solusi kompromistik selain kembali mogok nasional? Bagaimana tanggapan teman-teman sekalian?' },
  { id: 'T2', title: 'Pasal 26 RUU PDP — Apakah consent pengguna benar-benar dilindungi?', author: 'Dr. Sarah K.', role: 'Pakar Privasi', replies: 23, upvotes: 189, lastActive: '1j', body: 'Draft saat ini memiliki celah di mana "kepentingan sah" (legitimate interest) bisa dipakai perusahaan besar untuk mem-bypass persetujuan pelanggan secara eksplisit. Sayangnya, definisi kepentingan sah di naskah akademiknya juga masih sangat abu-abu. Jangan sampai ini di kemudian hari mengizinkan broker data menjual riwayat kesehatan kita tanpa izin. Perlu adanya dorongan agar Otoritas PDP dibentuk secara independen, bukan di bawah naungan kementerian.' },
  { id: 'T3', title: 'RUU Penyiaran: Sensor berlebihan pada kreator konten digital?', author: 'Andi M.', role: 'Content Creator', replies: 156, upvotes: 890, lastActive: '2m', body: 'Definisi konten jurnalisme investigasi yang tidak diperbolehkan secara sepihak ini sangat meresahkan. Pasal ini jelas-jelas bisa menjadi alat untuk membungkam investigasi kriminal di ranah media sosial. Terlebih lagi, mewajibkan semua podcaster dan konten kreator untuk mendaftarkan akunnya sebagai lembaga penyiaran adalah hal yang tidak efisien dan rentan penyalahgunaan wewenang sensor.' },
  { id: 'T4', title: 'Pasal 10 RUU Perampasan Aset - Mengapa mandek?', author: 'ICW_Watch', role: 'NGO', replies: 89, upvotes: 1240, lastActive: '5m', body: 'Sudah lebih dari 5 tahun RUU ini berputar-putar tanpa pengesahan. Padahal, ini adalah instrumen utama untuk mengembalikan kerugian negara dari tindak pidana korupsi. Keberadaan RUU Perampasan Aset akan memungkinkan negara untuk mengeksekusi aset koruptor tanpa harus menunggu putusan inkracht pengadilan pidana. Mengapa fraksi-fraksi di Senayan selalu menunda? Mari kita viralkan dan desak Baleg DPR.' },
  { id: 'T5', title: 'Implementasi UU KIA: Cuti Ayah 2 minggu apakah cukup?', author: 'Ayu Lestari', role: 'Citizen', replies: 64, upvotes: 420, lastActive: '30m', body: 'Cuti ayah selama 2 hari di undang-undang sebelumnya memang tidak manusiawi. Namun, meski sekarang sudah ada usulan meningkat menjadi 2 minggu di UU KIA, banyak perusahaan yang terang-terangan menolaknya melalui lobi asosiasi pengusaha. Di berbagai negara maju, paternity leave bahkan mendukung peran ayah demi menopang ketahanan keluarga. Kapan Indonesia akan melangkah maju?' }
];

export const MOCK_TRENDING = [
  { rank: 1, text: 'Segera sahkan RUU Perampasan Aset untuk memiskinkan koruptor!', proposer: 'Koalisi Masyarakat Sipil', upvotes: '1.2M', ruu: 'RUU Perampasan Aset' },
  { rank: 2, text: 'Tolak pasal 50B RUU Penyiaran yang mengancam kebebasan jurnalistik.', proposer: 'AJI Indonesia', upvotes: '980K', ruu: 'RUU Penyiaran' },
  { rank: 3, text: 'Cabut HGU 190 tahun di IKN, kembalikan ke batas wajar UUPA.', proposer: 'Konsorsium Pembaruan Agraria', upvotes: '850K', ruu: 'RUU IKN' },
  { rank: 4, text: 'Akui status pekerja \'mitra\' Ojol sebagai pekerja rentan yang wajib dilindungi asuransi negara.', proposer: 'Serikat Ojol Nusantara', upvotes: '720K', ruu: 'RUU Ketenagakerjaan' },
  { rank: 5, text: 'Wajibkan perusahaan menyediakan childcare di kantor dengan >100 karyawan.', proposer: 'Koalisi Ibu Bekerja', upvotes: '640K', ruu: 'RUU KIA' },
  { rank: 6, text: 'Tolak penghapusan mandatory spending kesehatan 5%.', proposer: 'PB IDI', upvotes: '590K', ruu: 'RUU Kesehatan' },
  { rank: 7, text: 'Sahkan segera RUU Perlindungan Pekerja Rumah Tangga (PPRT) yang sudah 19 tahun mangkrak!', proposer: 'Jala PRT', upvotes: '510K', ruu: 'RUU PPRT' },
  { rank: 8, text: 'Denda pelanggaran data pribadi minimal 5% dari pendapatan global perusahaan perusak.', proposer: 'SafeNet', upvotes: '480K', ruu: 'RUU PDP' },
  { rank: 9, text: 'Berikan hak ulayat tanpa syarat birokrasi berbelit untuk masyarakat adat hutan!', proposer: 'AMAN', upvotes: '420K', ruu: 'RUU Masyarakat Adat' },
  { rank: 10, text: 'Hapus wewenang penyadapan tanpa izin pengadilan dalam draft RUU Polri.', proposer: 'Yayasan LBH', upvotes: '390K', ruu: 'RUU Polri' }
];

export const MOCK_REPORTS = [
  { id: 'LX-2026-001', title: 'Dugaan Pungli Layanan Dukcapil', status: 'Diproses', date: '12 Apr 2026', timeline: ['Laporan Diterima (12 Apr)', 'Verifikasi Bukti (14 Apr)', 'Diteruskan ke Ombudsman (15 Apr)'] },
  { id: 'LX-2026-002', title: 'Pembuangan Limbah B3 Pabrik X di Sungai Citarum', status: 'Ditindaklanjuti', date: '05 Mar 2026', timeline: ['Laporan Diterima (05 Mar)', 'Inspeksi Lapangan KLHK (10 Mar)', 'Sanksi Administratif Diberikan (20 Mar)'] },
  { id: 'LX-2026-003', title: 'Penolakan Cuti Melahirkan 6 Bulan oleh PT Y', status: 'Diterima', date: '25 Apr 2026', timeline: ['Laporan Diterima (25 Apr)', 'Menunggu Verifikasi (Estimasi 2x24 Jam)'] },
  { id: 'LX-2026-004', title: 'Kebocoran Data Pasien di RS Z', status: 'Selesai', date: '10 Jan 2026', timeline: ['Laporan Diterima (10 Jan)', 'Investigasi BSSN (15 Jan)', 'Surat Peringatan Kominfo (20 Jan)', 'Denda & Perbaikan Sistem (01 Feb)'] }
];
