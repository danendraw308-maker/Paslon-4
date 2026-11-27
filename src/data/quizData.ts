export interface QuizQuestion {
  id: number;
  prokerTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PROKER_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prokerTag: 'Prestasi Hub',
    question: 'Apa fungsi utama dari program kerja Prestasi Hub yang diusung Paslon 4?',
    options: [
      'Wadah informasi dan konsultasi untuk mengembangkan potensi serta meningkatkan prestasi siswa',
      'Program lomba olahraga air tahunan antarkelas',
      'Kegiatan audit kebersihan kelas setiap akhir semester',
      'Agenda berpakaian tematik untuk memperingati hari besar',
    ],
    correctIndex: 0,
    explanation:
      'Prestasi Hub adalah wadah informasi dan konsultasi untuk mengembangkan potensi serta meningkatkan prestasi siswa.',
  },
  {
    id: 2,
    prokerTag: 'Prestasi Hub',
    question: 'Melalui media apa saja siswa dapat memanfaatkan layanan Prestasi Hub?',
    options: [
      'Majalah dinding dan siaran radio sekolah',
      'Konsultasi dan website',
      'Kotak saran fisik di ruang guru saja',
      'Rapat OSIS tertutup setiap akhir tahun',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai poster Proker Paslon 4, siswa mengakses Prestasi Hub melalui konsultasi dan website.',
  },
  {
    id: 3,
    prokerTag: 'Prestasi Hub',
    question: 'Manfaat apa yang diperoleh siswa saat menggunakan Prestasi Hub?',
    options: [
      'Mendapatkan jadwal piket kebersihan secara otomatis',
      'Mengeksplorasi minat, menemukan peluang perlombaan, serta memperoleh arahan yang tepat',
      'Menentukan tema kostum untuk kegiatan after exam activity',
      'Melakukan perbaikan fisik gedung sekolah secara mandiri',
    ],
    correctIndex: 1,
    explanation:
      'Melalui Prestasi Hub, siswa dapat mengeksplorasi minat, menemukan peluang perlombaan, dan memperoleh arahan tepat untuk mengembangkan kemampuan.',
  },
  {
    id: 4,
    prokerTag: 'Ruang Kita',
    question: 'Program kerja manakah yang berfokus pada audit fasilitas sekolah secara berkala?',
    options: ['Splash Clash', 'Dress-Up Day', 'Ruang Kita', 'Prestasi Hub'],
    correctIndex: 2,
    explanation:
      'Ruang Kita adalah program audit fasilitas sekolah guna memastikan kebersihan dan pemeliharaan fasilitas bersama.',
  },
  {
    id: 5,
    prokerTag: 'Ruang Kita',
    question: 'Seberapa sering pelaksanaan audit fasilitas dalam program Ruang Kita dijadwalkan?',
    options: [
      'Satu kali dalam setahun',
      'Secara rutin setiap bulan',
      'Hanya saat menjelang ujian akhir',
      'Setiap tiga tahun sekali',
    ],
    correctIndex: 1,
    explanation:
      'Ruang Kita dijalankan secara rutin setiap bulan agar kebersihan dan kondisi fasilitas sekolah terus terjaga.',
  },
  {
    id: 6,
    prokerTag: 'Ruang Kita',
    question:
      'Selain memastikan kebersihan lingkungan sekolah, apa tujuan penting lain dari program Ruang Kita?',
    options: [
      'Membagikan informasi lomba akademik tingkat nasional',
      'Mengadakan permainan air untuk siswa setelah ujian',
      'Mendorong kepedulian seluruh warga sekolah terhadap pemeliharaan fasilitas bersama',
      'Menyelenggarakan peragaan busana di aula sekolah',
    ],
    correctIndex: 2,
    explanation:
      'Ruang Kita juga bertujuan mendorong kepedulian seluruh warga sekolah dalam memelihara fasilitas bersama.',
  },
  {
    id: 7,
    prokerTag: 'Dress-Up Day',
    question:
      'Program kerja apakah yang memberi ruang bagi siswa mengekspresikan kreativitas lewat berpakaian sesuai tema tertentu?',
    options: ['Ruang Kita', 'Dress-Up Day', 'Prestasi Hub', 'Splash Clash'],
    correctIndex: 1,
    explanation:
      'Dress-Up Day memberi ruang bagi siswa untuk mengekspresikan kreativitas melalui kegiatan berpakaian sesuai tema tertentu.',
  },
  {
    id: 8,
    prokerTag: 'Dress-Up Day',
    question: 'Dua kegiatan khusus apa yang tercantum di dalam program Dress-Up Day pada poster Proker Paslon 4?',
    options: [
      'Trick or Dress dan Hall of Icon',
      'Water Relay dan Class Parade',
      'Audit Day dan Clean Corner',
      'Talent Talk dan Olympiad Fair',
    ],
    correctIndex: 0,
    explanation:
      'Pada poster Proker Paslon 4, Dress-Up Day mencantumkan dua kegiatan khusus yaitu Trick or Dress dan Hall of Icon.',
  },
  {
    id: 9,
    prokerTag: 'Dress-Up Day',
    question: 'Nilai kebersamaan apa yang ingin dibangun oleh kegiatan Dress-Up Day?',
    options: [
      'Persaingan individu untuk mencari kostum termahal',
      'Membangun kebersamaan dan mempererat solidaritas antarsiswa',
      'Menggantikan seluruh jam belajar dengan acara hiburan',
      'Membatasi interaksi siswa hanya di dalam kelas masing-masing',
    ],
    correctIndex: 1,
    explanation:
      'Dress-Up Day dirancang untuk membangun kebersamaan sekaligus mempererat solidaritas antarsiswa.',
  },
  {
    id: 10,
    prokerTag: 'Splash Clash',
    question: 'Kegiatan utama apa yang dihadirkan dalam program kerja Splash Clash?',
    options: [
      'Konsultasi persiapan olimpiade sains',
      'Audit kebersihan ruang laboratorium',
      'Permainan air yang interaktif',
      'Lomba desain poster digital',
    ],
    correctIndex: 2,
    explanation:
      'Splash Clash menghadirkan kegiatan permainan air yang interaktif bagi para siswa.',
  },
  {
    id: 11,
    prokerTag: 'Splash Clash',
    question: 'Kapan event Splash Clash direncanakan berlangsung?',
    options: [
      'Pada hari pertama masuk sekolah',
      'Saat after exam activity',
      'Setiap hari Senin pagi sebelum upacara',
      'Di tengah minggu pelaksanaan ujian semester',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai keterangan pada poster Proker, Splash Clash akan berlangsung saat after exam activity.',
  },
  {
    id: 12,
    prokerTag: 'Splash Clash',
    question: 'Apa tujuan utama penyelenggaraan Splash Clash bagi warga sekolah?',
    options: [
      'Memperkuat kebersamaan, meningkatkan interaksi antarsiswa, dan menciptakan suasana sekolah yang ceria',
      'Menguji ketahanan fasilitas gedung sekolah terhadap air',
      'Menyeleksi peserta lomba renang tingkat provinsi',
      'Mengumpulkan laporan bulanan kerusakan kelas',
    ],
    correctIndex: 0,
    explanation:
      'Splash Clash bertujuan memperkuat kebersamaan, meningkatkan interaksi antarsiswa, dan menciptakan suasana sekolah yang ceria serta menyenangkan.',
  },
  {
    id: 13,
    prokerTag: 'Semangat DIVERSE & Proker',
    question:
      'Pilar misi DIVERSE manakah yang berfokus mewujudkan sekolah aman, tertib, disiplin, dan nyaman sebagai rumah kedua?',
    options: ['Diligent', 'Innovative', 'Versatile', 'Secure'],
    correctIndex: 3,
    explanation:
      'Secure dalam misi Paslon 4 berarti mewujudkan sekolah yang aman, tertib, disiplin, dan nyaman sebagai rumah kedua.',
  },
  {
    id: 14,
    prokerTag: 'Semangat DIVERSE & Proker',
    question:
      'Dalam Semangat DIVERSE, pilar Innovative sejalan dengan Prestasi Hub karena mendorong siswa untuk...',
    options: [
      'Berdaya saing, kreatif, dan berintegritas untuk memajukan prestasi',
      'Menghindari kegiatan ekstrakurikuler non-akademik',
      'Fokus hanya pada kegiatan berpakaian tematik',
      'Menyerahkan pemeliharaan fasilitas sepenuhnya kepada petugas',
    ],
    correctIndex: 0,
    explanation:
      'Pilar Innovative mendorong siswa-siswi yang berdaya saing, kreatif, dan berintegritas untuk memajukan prestasi.',
  },
  {
    id: 15,
    prokerTag: 'Ringkasan Proker',
    question:
      'Manakah urutan nomor 1 hingga 4 Program Kerja Paslon 4 (#Chance) yang tepat sesuai poster resmi?',
    options: [
      '1. Ruang Kita, 2. Prestasi Hub, 3. Splash Clash, 4. Dress-Up Day',
      '1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash',
      '1. Dress-Up Day, 2. Splash Clash, 3. Prestasi Hub, 4. Ruang Kita',
      '1. Splash Clash, 2. Dress-Up Day, 3. Ruang Kita, 4. Prestasi Hub',
    ],
    correctIndex: 1,
    explanation:
      'Urutan resmi Proker Paslon 4 pada poster adalah: 1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, dan 4. Splash Clash.',
  },
];
