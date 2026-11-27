export interface MisiItem {
  id: string;
  letter: string;
  title: string;
  description: string;
  relatedProkerIds: string[];
}

export interface ProkerItem {
  id: string;
  number: string;
  title: string;
  category: 'prestasi' | 'lingkungan' | 'kreativitas';
  categoryLabel: string;
  shortTagline: string;
  description: string;
  highlights: string[];
  subEvents?: string[];
  scheduleLabel: string;
  accentHex: string;
  accentTextHex: string;
  surfaceTintClass: string;
}

export interface PosterAsset {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
}

export const CAMPAIGN_INFO = {
  paslonNumber: '04',
  paslonLabel: 'PASLON 4 · Chances4 life',
  slogan: 'Chances4 life',
  hashtag: '#Chance',
  visiTitle: 'Visi Paslon 4 · Chances4 life',
  visiText:
    'Mewujudkan siswa-siswi yang visioner, inklusif, kreatif, dan berintegritas, serta menjadi wadah aspirasi siswa untuk mengembangkan potensi, merangkul keberagaman, dan menciptakan perubahan positif melalui kolaborasi.',
  misiHeadline:
    'Membentuk generasi siswa-siswi yang unggul, berkarakter, dan berdaya saing melalui semangat DIVERSE',
};

export const MISI_ITEMS: MisiItem[] = [
  {
    id: 'diligent',
    letter: 'D',
    title: 'Diligent',
    description:
      'Membangun siswa-siswi yang aktif, disiplin, dan tekun untuk unggul di bidang akademik maupun non-akademik.',
    relatedProkerIds: ['prestasi-hub', 'ruang-kita'],
  },
  {
    id: 'innovative',
    letter: 'I',
    title: 'Innovative',
    description:
      'Mendorong siswa-siswi yang berdaya saing, kreatif dan berintegritas untuk memajukan prestasi.',
    relatedProkerIds: ['prestasi-hub', 'dress-up-day'],
  },
  {
    id: 'versatile',
    letter: 'V',
    title: 'Versatile',
    description:
      'Membentuk siswa-siswi yang adaptif, solutif, dan kolaboratif.',
    relatedProkerIds: ['prestasi-hub', 'splash-clash'],
  },
  {
    id: 'relevant',
    letter: 'R',
    title: 'Relevant',
    description:
      'Menjadi wadah aspirasi yang inklusif, harmonis, dan mempererat solidaritas warga sekolah.',
    relatedProkerIds: ['dress-up-day', 'splash-clash'],
  },
  {
    id: 'secure',
    letter: 'S',
    title: 'Secure',
    description:
      'Mewujudkan sekolah yang aman, tertib, disiplin, dan nyaman sebagai rumah kedua.',
    relatedProkerIds: ['ruang-kita'],
  },
];

export const PROKER_ITEMS: ProkerItem[] = [
  {
    id: 'prestasi-hub',
    number: '01',
    title: 'Prestasi Hub',
    category: 'prestasi',
    categoryLabel: 'Pengembangan Prestasi',
    shortTagline: 'Wadah informasi, konsultasi minat, dan peluang lomba siswa',
    description:
      'Prestasi Hub merupakan wadah informasi dan konsultasi untuk mengembangkan potensi serta meningkatkan prestasi siswa. Melalui konsultasi dan website, siswa dapat mengeksplorasi minat, menemukan peluang perlombaan, serta memperoleh arahan yang tepat untuk mengembangkan kemampuan dan meraih prestasi.',
    highlights: [
      'Akses informasi perlombaan akademik maupun non-akademik terpusat',
      'Sesi konsultasi pengembangan minat dan bakat secara terarah',
      'Website panduan bagi siswa untuk menemukan peluang kompetisi yang sesuai',
    ],
    scheduleLabel: 'Berkelanjutan · Konsultasi & Website',
    accentHex: '#F3E37C',
    accentTextHex: '#102D3A',
    surfaceTintClass: 'bg-[#FAF6D8]',
  },
  {
    id: 'ruang-kita',
    number: '02',
    title: 'Ruang Kita',
    category: 'lingkungan',
    categoryLabel: 'Lingkungan & Fasilitas',
    shortTagline: 'Audit fasilitas rutin bulanan demi sekolah bersih dan nyaman',
    description:
      'Ruang Kita adalah program audit fasilitas sekolah secara rutin setiap bulan guna memastikan kebersihan lingkungan sekolah, sekaligus mendorong kepedulian seluruh warga sekolah terhadap pemeliharaan fasilitas bersama.',
    highlights: [
      'Audit fasilitas sekolah secara terjadwal setiap bulan',
      'Pemantauan kebersihan serta kelayakan ruang belajar dan area bersama',
      'Mengajak seluruh warga sekolah berperan aktif merawat fasilitas',
    ],
    scheduleLabel: 'Rutin Setiap Bulan · Audit Sekolah',
    accentHex: '#73BC7B',
    accentTextHex: '#0E2E26',
    surfaceTintClass: 'bg-[#E7F4E8]',
  },
  {
    id: 'dress-up-day',
    number: '03',
    title: 'Dress-Up Day',
    category: 'kreativitas',
    categoryLabel: 'Kreativitas & Solidaritas',
    shortTagline: 'Ekspresi kreativitas berpakaian tematik bersama warga sekolah',
    description:
      'Dress-up Day memberikan ruang bagi siswa untuk mengekspresikan kreativitas melalui kegiatan berpakaian sesuai tema tertentu, sekaligus membangun kebersamaan dan mempererat solidaritas antarsiswa.',
    highlights: [
      'Wadah ekspresi diri dan kreativitas siswa lewat tema berpakaian berkala',
      'Membangun suasana kebersamaan lintas kelas dan angkatan',
      'Rangkaian agenda tematik: Trick or Dress dan Hall of Icon',
    ],
    subEvents: ['Trick or Dress', 'Hall of Icon'],
    scheduleLabel: 'Event Tematik · Hari Khusus Sekolah',
    accentHex: '#689EC3',
    accentTextHex: '#0F2536',
    surfaceTintClass: 'bg-[#E8F1F7]',
  },
  {
    id: 'splash-clash',
    number: '04',
    title: 'Splash Clash',
    category: 'kreativitas',
    categoryLabel: 'Kebersamaan & Rekreasi',
    shortTagline: 'Permainan air interaktif yang seru saat after exam activity',
    description:
      'Splash Clash menghadirkan kegiatan permainan air yang interaktif untuk memperkuat kebersamaan, meningkatkan interaksi antarsiswa, serta menciptakan suasana sekolah yang ceria dan menyenangkan (event ini akan berlangsung saat after exam activity).',
    highlights: [
      'Permainan air interaktif yang dirancang inklusif dan menyenangkan',
      'Mempererat interaksi serta kekompakan antarsiswa setelah ujian',
      'Diselenggarakan khusus pada rangkaian after exam activity',
    ],
    scheduleLabel: 'After Exam Activity · Kebersamaan',
    accentHex: '#CBEB5B',
    accentTextHex: '#102D3A',
    surfaceTintClass: 'bg-[#F2FAD6]',
  },
];

export const POSTER_ASSETS: PosterAsset[] = [
  {
    id: 'poster-visi-misi',
    title: 'Poster Resmi Paslon 4 #Chance',
    subtitle: 'Visi, Misi Semangat DIVERSE & Ringkasan Program Kerja',
    imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
    alt: 'Poster kampanye Paslon 4 #Chance menampilkan kandidat, visi, misi semangat DIVERSE, dan empat program kerja',
  },
  {
    id: 'poster-proker',
    title: 'Poster Proker Paslon 4 #Chance',
    subtitle: 'Detail 4 Program Kerja Unggulan: Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash',
    imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
    alt: 'Poster Program Kerja Paslon 4 #Chance berisi deskripsi lengkap Prestasi Hub, Ruang Kita, Dress-Up Day, dan Splash Clash',
  },
];
