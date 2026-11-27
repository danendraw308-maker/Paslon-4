export type LanguageCode = 'id' | 'en' | 'fr' | 'ko' | 'ja';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'id', label: 'Bahasa Indonesia', shortLabel: 'ID' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'fr', label: 'Français', shortLabel: 'FR' },
  { code: 'ko', label: '한국어', shortLabel: 'KO' },
  { code: 'ja', label: '日本語', shortLabel: 'JA' },
];

export interface LocalizedMisiItem {
  id: string;
  letter: string;
  title: string;
  description: string;
  relatedProkerIds: string[];
}

export interface LocalizedProkerItem {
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

export interface LocalizedPosterMeta {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
}

export interface SiteTranslation {
  pageTitle: string;
  languageBarLabel: string;
  nav: {
    beranda: string;
    visiMisi: string;
    proker: string;
    quiz: string;
    games: string;
    poster: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    primaryCta: string;
    secondaryCta: string;
    tabPosterVisi: string;
    tabPosterProker: string;
    zoomBtn: string;
    zoomHint: string;
    zoomAriaPrefix: string;
  };
  visiMisi: {
    kicker: string;
    heading: string;
    visiTag: string;
    visiHeading: string;
    visiText: string;
    misiTag: string;
    misiHeading: string;
    misiHeadline: string;
    relatedProkerHeading: string;
    pillars: LocalizedMisiItem[];
  };
  proker: {
    kicker: string;
    heading: string;
    filters: {
      all: string;
      prestasi: string;
      lingkungan: string;
      kreativitas: string;
    };
    subAgendaLabel: string;
    viewingBtn: string;
    viewPlanBtn: string;
    supportBtn: string;
    supportedBtn: string;
    focusPrefix: string;
    keyPointsHeading: string;
    subProgramPrefix: string;
    feedbackCtaPrefix: string;
    items: LocalizedProkerItem[];
  };
  quiz: {
    kicker: string;
    heading: string;
    answeredLabel: string;
    correctLabel: string;
    summaryKicker: string;
    feedbackGreat: string;
    feedbackGood: string;
    feedbackReview: string;
    finalScoreLabel: string;
    correctAnswersLabel: string;
    answeredCountLabel: string;
    reviewHeading: string;
    unansweredTag: string;
    correctTag: string;
    wrongTag: string;
    correctAnswerPrefix: string;
    retryBtn: string;
    backToQuestionsBtn: string;
    questionLabel: string;
    resetBtn: string;
    correctFeedbackTitle: string;
    wrongFeedbackTitle: string;
    prevBtn: string;
    nextBtn: string;
    finishBtn: string;
    sidebarTitle: string;
    sidebarDesc: string;
    totalQuestionsLabel: string;
    alreadyAnsweredLabel: string;
    rightCountLabel: string;
    unitQuestion: string;
    showSummaryBtn: string;
  };
  poster: {
    kicker: string;
    heading: string;
    subheading: string;
    viewFullBtn: string;
    closeLabel: string;
    items: LocalizedPosterMeta[];
  };
  aspirasi: {
    kicker: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    classLabel: string;
    classPlaceholder: string;
    topicLabel: string;
    generalTopicOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    errName: string;
    errClass: string;
    errMessage: string;
    successMsg: string;
    submitBtn: string;
    listTitle: string;
    listSubtitle: string;
    entryCountUnit: string;
    emptyTitle: string;
    emptyDesc: string;
    deleteAriaPrefix: string;
  };
  footer: {
    tagline: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, SiteTranslation> = {
  id: {
    pageTitle: 'Paslon 4 · Chances4 life — Visi, Misi & Program Kerja',
    languageBarLabel: 'Bahasa',
    nav: {
      beranda: 'Beranda',
      visiMisi: 'Visi & Misi',
      proker: 'Program Kerja',
      quiz: 'Quiz Proker',
      games: 'Sambung Lirik',
      poster: 'Poster Resmi',
      cta: 'Kirim Aspirasi',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      kicker: 'PASLON 4 · Chances4 life · #Chance · Semangat DIVERSE',
      headline: 'Wadah Aspirasi, Prestasi, dan Kolaborasi Siswa',
      primaryCta: 'Jelajahi Program Kerja',
      secondaryCta: 'Baca Visi & Misi',
      tabPosterVisi: 'Poster Visi & Misi',
      tabPosterProker: 'Poster Proker',
      zoomBtn: 'Perbesar',
      zoomHint: 'Klik gambar untuk melihat detail poster penuh.',
      zoomAriaPrefix: 'Buka ukuran penuh:',
    },
    visiMisi: {
      kicker: 'Arah Gerak & Nilai Dasar · Paslon 4 · Chances4 life',
      heading: 'Visi dan Misi Semangat DIVERSE',
      visiTag: '01 · Visi Utama',
      visiHeading: 'Visi',
      visiText:
        'Mewujudkan siswa-siswi yang visioner, inklusif, kreatif, dan berintegritas, serta menjadi wadah aspirasi siswa untuk mengembangkan potensi, merangkul keberagaman, dan menciptakan perubahan positif melalui kolaborasi.',
      misiTag: '02 · Misi Utama',
      misiHeading: 'Semangat DIVERSE',
      misiHeadline:
        'Membentuk generasi siswa-siswi yang unggul, berkarakter, dan berdaya saing melalui semangat DIVERSE',
      relatedProkerHeading: 'Program Kerja Terkait Pilar',
      pillars: [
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
          description: 'Membentuk siswa-siswi yang adaptif, solutif, dan kolaboratif.',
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
      ],
    },
    proker: {
      kicker: '4 Program Kerja Unggulan · Proker Paslon 4',
      heading: 'Program Kerja Nyata untuk Seluruh Siswa',
      filters: {
        all: 'Semua Proker',
        prestasi: 'Prestasi',
        lingkungan: 'Lingkungan',
        kreativitas: 'Kreativitas & Kebersamaan',
      },
      subAgendaLabel: 'Agenda Khusus: ',
      viewingBtn: 'Sedang Ditampilkan',
      viewPlanBtn: 'Lihat Rencana Aksi',
      supportBtn: 'Dukung',
      supportedBtn: 'Didukung',
      focusPrefix: 'Fokus Program',
      keyPointsHeading: 'Poin Pelaksanaan Utama',
      subProgramPrefix: 'Sub-Program dalam',
      feedbackCtaPrefix: 'Beri Masukan untuk',
      items: [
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
      ],
    },
    quiz: {
      kicker: 'Uji Pemahaman Program Kerja · 15 Soal Pilihan Ganda',
      heading: 'Quiz Proker Paslon 4 · Chances4 life',
      answeredLabel: 'Terjawab',
      correctLabel: 'Benar',
      summaryKicker: 'Hasil Quiz Program Kerja',
      feedbackGreat: 'Pemahaman Sangat Baik',
      feedbackGood: 'Pemahaman Cukup Baik',
      feedbackReview: 'Perlu Mengulas Kembali Proker',
      finalScoreLabel: 'Skor Akhir',
      correctAnswersLabel: 'Jawaban Benar',
      answeredCountLabel: 'Soal Terjawab',
      reviewHeading: 'Ringkasan Jawaban',
      unansweredTag: 'Belum diisi',
      correctTag: 'Benar',
      wrongTag: 'Salah',
      correctAnswerPrefix: 'Jawaban benar:',
      retryBtn: 'Ulangi Quiz',
      backToQuestionsBtn: 'Kembali ke Soal',
      questionLabel: 'Soal',
      resetBtn: 'Reset',
      correctFeedbackTitle: 'Jawaban Benar',
      wrongFeedbackTitle: 'Kurang Tepat',
      prevBtn: 'Sebelumnya',
      nextBtn: 'Soal Berikutnya',
      finishBtn: 'Lihat Skor Akhir',
      sidebarTitle: 'Daftar Nomor Soal',
      sidebarDesc: 'Klik nomor untuk langsung berpindah ke soal pilihan ganda (01–15).',
      totalQuestionsLabel: 'Total Soal',
      alreadyAnsweredLabel: 'Sudah Dijawab',
      rightCountLabel: 'Jawaban Benar',
      unitQuestion: 'Soal',
      showSummaryBtn: 'Tampilkan Ringkasan Nilai',
    },
    poster: {
      kicker: 'Dokumentasi Kampanye · Paslon 4 · Chances4 life',
      heading: 'Poster Resmi Visi, Misi & Proker',
      subheading:
        'Klik salah satu poster untuk memperbesar dan membaca rincian materi kampanye secara utuh.',
      viewFullBtn: 'Lihat Penuh',
      closeLabel: 'Tutup pratinjau poster',
      items: [
        {
          id: 'poster-visi-misi',
          title: 'Poster Resmi Paslon 4 · Chances4 life',
          subtitle: 'Visi, Misi Semangat DIVERSE & Ringkasan Program Kerja',
          imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
          alt: 'Poster kampanye Paslon 4 #Chance menampilkan kandidat, visi, misi semangat DIVERSE, dan empat program kerja',
        },
        {
          id: 'poster-proker',
          title: 'Poster Proker Paslon 4 · Chances4 life',
          subtitle:
            'Detail 4 Program Kerja Unggulan: Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash',
          imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
          alt: 'Poster Program Kerja Paslon 4 #Chance berisi deskripsi lengkap Prestasi Hub, Ruang Kita, Dress-Up Day, dan Splash Clash',
        },
      ],
    },
    aspirasi: {
      kicker: 'Wadah Aspirasi Siswa · Misi Relevant',
      heading: 'Sampaikan Ide & Masukan untuk Paslon 4',
      subheading:
        'Usulkan tema Dress-Up Day, laporkan fasilitas untuk audit Ruang Kita, atau sampaikan minat lomba untuk Prestasi Hub.',
      nameLabel: 'Nama / Inisial',
      namePlaceholder: 'Contoh: Raka Pratama',
      classLabel: 'Kelas',
      classPlaceholder: 'Contoh: 8B / XI IPA 2',
      topicLabel: 'Program Kerja Terkait',
      generalTopicOption: 'Aspirasi Sekolah Umum',
      messageLabel: 'Aspirasi atau Usulan',
      messagePlaceholder: 'Tuliskan ide, saran tema, atau kebutuhan fasilitas sekolah...',
      errName: 'Mohon isi nama lengkap atau inisial minimal 2 karakter.',
      errClass: 'Mohon cantumkan kelas atau angkatan.',
      errMessage: 'Mohon tuliskan ide atau aspirasi minimal 10 karakter.',
      successMsg: 'Terima kasih! Aspirasi Anda telah tercatat di papan aspirasi.',
      submitBtn: 'Kirim Aspirasi',
      listTitle: 'Catatan Aspirasi Anda',
      listSubtitle: 'Tersimpan di perangkat ini untuk referensi diskusi program kerja',
      entryCountUnit: 'masukan',
      emptyTitle: 'Belum ada aspirasi tercatat',
      emptyDesc:
        'Gunakan formulir di sebelah kiri untuk mencatat ide tema Dress-Up Day, konsultasi Prestasi Hub, atau catatan fasilitas Ruang Kita.',
      deleteAriaPrefix: 'Hapus aspirasi dari',
    },
    footer: {
      tagline: '#Chance · Visioner, Inklusif, Kreatif, Berintegritas · Semangat DIVERSE',
    },
  },

  en: {
    pageTitle: 'Candidate Pair 4 · Chances4 life — Vision, Mission & Work Programs',
    languageBarLabel: 'Language',
    nav: {
      beranda: 'Home',
      visiMisi: 'Vision & Mission',
      proker: 'Programs',
      quiz: 'Program Quiz',
      games: 'Lyric Game',
      poster: 'Posters',
      cta: 'Send Aspiration',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'PASLON 4 · Chances4 life · #Chance · DIVERSE Spirit',
      headline: 'A Hub for Student Aspirations, Achievement, and Collaboration',
      primaryCta: 'Explore Work Programs',
      secondaryCta: 'Read Vision & Mission',
      tabPosterVisi: 'Vision & Mission Poster',
      tabPosterProker: 'Programs Poster',
      zoomBtn: 'Zoom',
      zoomHint: 'Click the image to view the full campaign poster.',
      zoomAriaPrefix: 'Open full size:',
    },
    visiMisi: {
      kicker: 'Direction & Core Values · Paslon 4 · Chances4 life',
      heading: 'Vision and Mission: DIVERSE Spirit',
      visiTag: '01 · Core Vision',
      visiHeading: 'Vision',
      visiText:
        'To nurture students who are visionary, inclusive, creative, and full of integrity, while serving as a platform for student aspirations to develop potential, embrace diversity, and create positive change through collaboration.',
      misiTag: '02 · Core Mission',
      misiHeading: 'DIVERSE Spirit',
      misiHeadline:
        'Shaping an accomplished, character-driven, and competitive generation of students through the DIVERSE spirit',
      relatedProkerHeading: 'Programs Linked to Pillar',
      pillars: [
        {
          id: 'diligent',
          letter: 'D',
          title: 'Diligent',
          description:
            'Building active, disciplined, and persevering students to excel in both academic and non-academic fields.',
          relatedProkerIds: ['prestasi-hub', 'ruang-kita'],
        },
        {
          id: 'innovative',
          letter: 'I',
          title: 'Innovative',
          description:
            'Encouraging competitive, creative, and integrity-driven students to advance school achievements.',
          relatedProkerIds: ['prestasi-hub', 'dress-up-day'],
        },
        {
          id: 'versatile',
          letter: 'V',
          title: 'Versatile',
          description:
            'Developing adaptable, solution-oriented, and collaborative students.',
          relatedProkerIds: ['prestasi-hub', 'splash-clash'],
        },
        {
          id: 'relevant',
          letter: 'R',
          title: 'Relevant',
          description:
            'Serving as an inclusive and harmonious aspiration platform that strengthens solidarity across the school community.',
          relatedProkerIds: ['dress-up-day', 'splash-clash'],
        },
        {
          id: 'secure',
          letter: 'S',
          title: 'Secure',
          description:
            'Creating a safe, orderly, disciplined, and comfortable school environment as a second home.',
          relatedProkerIds: ['ruang-kita'],
        },
      ],
    },
    proker: {
      kicker: '4 Flagship Work Programs · Paslon 4 Proker',
      heading: 'Actionable Programs for Every Student',
      filters: {
        all: 'All Programs',
        prestasi: 'Achievement',
        lingkungan: 'Environment',
        kreativitas: 'Creativity & Unity',
      },
      subAgendaLabel: 'Special Agenda: ',
      viewingBtn: 'Currently Viewing',
      viewPlanBtn: 'View Action Plan',
      supportBtn: 'Support',
      supportedBtn: 'Supported',
      focusPrefix: 'Program Focus',
      keyPointsHeading: 'Key Implementation Points',
      subProgramPrefix: 'Sub-Programs in',
      feedbackCtaPrefix: 'Give Feedback for',
      items: [
        {
          id: 'prestasi-hub',
          number: '01',
          title: 'Prestasi Hub',
          category: 'prestasi',
          categoryLabel: 'Achievement Growth',
          shortTagline: 'Information & consultation hub for interests and competitions',
          description:
            'Prestasi Hub serves as an information and consultation platform to develop student potential and elevate achievements. Through consultations and a dedicated website, students can explore their interests, discover competition opportunities, and receive proper guidance to grow their skills and win awards.',
          highlights: [
            'Centralized access to academic and non-academic competition opportunities',
            'Guided interest and talent consultation sessions',
            'Dedicated website directory helping students match with competitions',
          ],
          scheduleLabel: 'Ongoing · Consultation & Website',
          accentHex: '#F3E37C',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#FAF6D8]',
        },
        {
          id: 'ruang-kita',
          number: '02',
          title: 'Ruang Kita',
          category: 'lingkungan',
          categoryLabel: 'Environment & Facilities',
          shortTagline: 'Routine monthly facility audits for a clean, comfortable school',
          description:
            'Ruang Kita is a routine monthly school facility audit program designed to ensure environmental cleanliness while encouraging the entire school community to care for shared facilities.',
          highlights: [
            'Scheduled monthly inspection of school facilities',
            'Monitoring cleanliness and readiness of classrooms and shared spaces',
            'Encouraging active student and staff responsibility for shared spaces',
          ],
          scheduleLabel: 'Monthly Routine · School Audit',
          accentHex: '#73BC7B',
          accentTextHex: '#0E2E26',
          surfaceTintClass: 'bg-[#E7F4E8]',
        },
        {
          id: 'dress-up-day',
          number: '03',
          title: 'Dress-Up Day',
          category: 'kreativitas',
          categoryLabel: 'Creativity & Solidarity',
          shortTagline: 'Express creativity together through themed school dress-up days',
          description:
            'Dress-Up Day gives students a space to express their creativity by dressing according to specific themes while building togetherness and strengthening student solidarity.',
          highlights: [
            'Creative self-expression through periodic themed attire days',
            'Building cross-class and cross-grade camaraderie',
            'Featured themed events: Trick or Dress and Hall of Icon',
          ],
          subEvents: ['Trick or Dress', 'Hall of Icon'],
          scheduleLabel: 'Themed Event · Special School Days',
          accentHex: '#689EC3',
          accentTextHex: '#0F2536',
          surfaceTintClass: 'bg-[#E8F1F7]',
        },
        {
          id: 'splash-clash',
          number: '04',
          title: 'Splash Clash',
          category: 'kreativitas',
          categoryLabel: 'Unity & Recreation',
          shortTagline: 'Interactive water games held during after-exam activities',
          description:
            'Splash Clash brings interactive water games to strengthen togetherness, boost student interaction, and create a cheerful, enjoyable school atmosphere (held during after-exam activities).',
          highlights: [
            'Inclusive and fun interactive water games',
            'Strengthening interaction and teamwork after exams',
            'Scheduled specifically during the after-exam activity series',
          ],
          scheduleLabel: 'After Exam Activity · Togetherness',
          accentHex: '#CBEB5B',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#F2FAD6]',
        },
      ],
    },
    quiz: {
      kicker: 'Program Knowledge Check · 15 Multiple-Choice Questions',
      heading: 'Paslon 4 · Chances4 life Program Quiz',
      answeredLabel: 'Answered',
      correctLabel: 'Correct',
      summaryKicker: 'Program Quiz Results',
      feedbackGreat: 'Excellent Understanding',
      feedbackGood: 'Good Understanding',
      feedbackReview: 'Review the Programs Again',
      finalScoreLabel: 'Final Score',
      correctAnswersLabel: 'Correct Answers',
      answeredCountLabel: 'Questions Answered',
      reviewHeading: 'Answer Summary',
      unansweredTag: 'Unanswered',
      correctTag: 'Correct',
      wrongTag: 'Incorrect',
      correctAnswerPrefix: 'Correct answer:',
      retryBtn: 'Retake Quiz',
      backToQuestionsBtn: 'Back to Questions',
      questionLabel: 'Question',
      resetBtn: 'Reset',
      correctFeedbackTitle: 'Correct Answer',
      wrongFeedbackTitle: 'Not Quite Right',
      prevBtn: 'Previous',
      nextBtn: 'Next Question',
      finishBtn: 'View Final Score',
      sidebarTitle: 'Question Navigator',
      sidebarDesc: 'Click any number to jump directly to a multiple-choice question (01–15).',
      totalQuestionsLabel: 'Total Questions',
      alreadyAnsweredLabel: 'Answered',
      rightCountLabel: 'Correct',
      unitQuestion: 'Questions',
      showSummaryBtn: 'Show Score Summary',
    },
    poster: {
      kicker: 'Campaign Archive · Paslon 4 · Chances4 life',
      heading: 'Official Vision, Mission & Program Posters',
      subheading: 'Click any poster to zoom in and read the full campaign details.',
      viewFullBtn: 'View Full Size',
      closeLabel: 'Close poster preview',
      items: [
        {
          id: 'poster-visi-misi',
          title: 'Official Poster Paslon 4 · Chances4 life',
          subtitle: 'Vision, DIVERSE Spirit Mission & Program Overview',
          imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
          alt: 'Paslon 4 #Chance campaign poster featuring candidates, vision, DIVERSE mission, and four work programs',
        },
        {
          id: 'poster-proker',
          title: 'Programs Poster Paslon 4 · Chances4 life',
          subtitle:
            'Full Details of 4 Flagship Programs: Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash',
          imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
          alt: 'Paslon 4 #Chance Programs poster describing Prestasi Hub, Ruang Kita, Dress-Up Day, and Splash Clash',
        },
      ],
    },
    aspirasi: {
      kicker: 'Student Aspiration Hub · Relevant Mission',
      heading: 'Share Your Ideas & Feedback for Paslon 4',
      subheading:
        'Suggest Dress-Up Day themes, report facilities for Ruang Kita audits, or share competition interests for Prestasi Hub.',
      nameLabel: 'Name / Initials',
      namePlaceholder: 'Example: Raka Pratama',
      classLabel: 'Class / Grade',
      classPlaceholder: 'Example: Grade 8B / XI Science 2',
      topicLabel: 'Related Program',
      generalTopicOption: 'General School Aspiration',
      messageLabel: 'Idea or Suggestion',
      messagePlaceholder: 'Write your idea, theme suggestion, or facility note...',
      errName: 'Please enter a name or initials with at least 2 characters.',
      errClass: 'Please enter your class or grade.',
      errMessage: 'Please write an idea or suggestion of at least 10 characters.',
      successMsg: 'Thank you! Your aspiration has been saved on the board.',
      submitBtn: 'Submit Aspiration',
      listTitle: 'Your Saved Aspirations',
      listSubtitle: 'Stored on this device for program discussion reference',
      entryCountUnit: 'entries',
      emptyTitle: 'No aspirations recorded yet',
      emptyDesc:
        'Use the form on the left to submit Dress-Up Day themes, Prestasi Hub consultations, or Ruang Kita facility notes.',
      deleteAriaPrefix: 'Delete aspiration from',
    },
    footer: {
      tagline: '#Chance · Visionary, Inclusive, Creative, Integrity · DIVERSE Spirit',
    },
  },

  fr: {
    pageTitle: 'Binôme 4 · Chances4 life — Vision, Mission & Programmes',
    languageBarLabel: 'Langue',
    nav: {
      beranda: 'Accueil',
      visiMisi: 'Vision & Mission',
      proker: 'Programmes',
      quiz: 'Quiz',
      games: 'Paroles',
      poster: 'Affiches',
      cta: 'Envoyer un avis',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      kicker: 'PASLON 4 · Chances4 life · #Chance · Esprit DIVERSE',
      headline: "Un espace d'écoute, de réussite et de collaboration scolaire",
      primaryCta: 'Découvrir les programmes',
      secondaryCta: 'Voir Vision & Mission',
      tabPosterVisi: 'Affiche Vision & Mission',
      tabPosterProker: 'Affiche Programmes',
      zoomBtn: 'Agrandir',
      zoomHint: "Cliquez sur l'image pour afficher l'affiche complète.",
      zoomAriaPrefix: 'Agrandir :',
    },
    visiMisi: {
      kicker: 'Cap & Valeurs · Paslon 4 · Chances4 life',
      heading: 'Vision et Mission : Esprit DIVERSE',
      visiTag: '01 · Vision Principale',
      visiHeading: 'Vision',
      visiText:
        'Former des élèves visionnaires, inclusifs, créatifs et intègres, tout en devenant un espace de dialogue pour développer les talents, célébrer la diversité et générer un changement positif par la collaboration.',
      misiTag: '02 · Mission Principale',
      misiHeading: 'Esprit DIVERSE',
      misiHeadline:
        "Bâtir une génération d'élèves excellents, engagés et compétitifs grâce à l'esprit DIVERSE",
      relatedProkerHeading: 'Programmes liés au pilier',
      pillars: [
        {
          id: 'diligent',
          letter: 'D',
          title: 'Diligent',
          description:
            'Former des élèves actifs, disciplinés et persévérants pour exceller dans les domaines académiques et extrascolaires.',
          relatedProkerIds: ['prestasi-hub', 'ruang-kita'],
        },
        {
          id: 'innovative',
          letter: 'I',
          title: 'Innovative',
          description:
            "Encourager des élèves compétitifs, créatifs et intègres afin de faire progresser la réussite scolaire.",
          relatedProkerIds: ['prestasi-hub', 'dress-up-day'],
        },
        {
          id: 'versatile',
          letter: 'V',
          title: 'Versatile',
          description:
            'Développer des élèves adaptables, orientés solutions et collaboratifs.',
          relatedProkerIds: ['prestasi-hub', 'splash-clash'],
        },
        {
          id: 'relevant',
          letter: 'R',
          title: 'Relevant',
          description:
            "Être un espace d'expression inclusif et harmonieux qui renforce la solidarité entre tous les élèves.",
          relatedProkerIds: ['dress-up-day', 'splash-clash'],
        },
        {
          id: 'secure',
          letter: 'S',
          title: 'Secure',
          description:
            'Garantir une école sûre, ordonnée, disciplinée et accueillante comme une seconde maison.',
          relatedProkerIds: ['ruang-kita'],
        },
      ],
    },
    proker: {
      kicker: '4 Programmes Phares · Proker Paslon 4',
      heading: 'Des actions concrètes pour chaque élève',
      filters: {
        all: 'Tous',
        prestasi: 'Réussite',
        lingkungan: 'Cadre de vie',
        kreativitas: 'Créativité & Cohésion',
      },
      subAgendaLabel: 'Événements dédiés : ',
      viewingBtn: 'Affiché',
      viewPlanBtn: 'Voir le plan',
      supportBtn: 'Soutenir',
      supportedBtn: 'Soutenu',
      focusPrefix: 'Focus Programme',
      keyPointsHeading: 'Points clés de mise en œuvre',
      subProgramPrefix: 'Sous-programmes de',
      feedbackCtaPrefix: 'Donner un avis sur',
      items: [
        {
          id: 'prestasi-hub',
          number: '01',
          title: 'Prestasi Hub',
          category: 'prestasi',
          categoryLabel: 'Développement des talents',
          shortTagline: "Espace d'information, de conseil et de concours pour les élèves",
          description:
            "Prestasi Hub est un espace d'information et d'accompagnement destiné à développer le potentiel et la réussite des élèves. Grâce aux consultations et au site web, chacun peut explorer ses intérêts, repérer des concours et recevoir des conseils adaptés.",
          highlights: [
            'Accès centralisé aux concours académiques et extrascolaires',
            "Séances d'orientation personnalisées selon les centres d'intérêt",
            'Plateforme web pour guider les élèves vers les bonnes compétitions',
          ],
          scheduleLabel: 'Continu · Conseil & Site Web',
          accentHex: '#F3E37C',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#FAF6D8]',
        },
        {
          id: 'ruang-kita',
          number: '02',
          title: 'Ruang Kita',
          category: 'lingkungan',
          categoryLabel: 'Environnement & Équipements',
          shortTagline: 'Audit mensuel des installations pour une école propre et agréable',
          description:
            "Ruang Kita est un programme mensuel d'audit des installations scolaires visant à garantir la propreté de l'établissement tout en sensibilisant la communauté scolaire à l'entretien des espaces communs.",
          highlights: [
            'Audit mensuel planifié des équipements et salles de classe',
            'Suivi de la propreté et de la qualité des espaces partagés',
            'Mobilisation de toute la communauté scolaire pour préserver les lieux',
          ],
          scheduleLabel: 'Mensuel · Audit Scolaire',
          accentHex: '#73BC7B',
          accentTextHex: '#0E2E26',
          surfaceTintClass: 'bg-[#E7F4E8]',
        },
        {
          id: 'dress-up-day',
          number: '03',
          title: 'Dress-Up Day',
          category: 'kreativitas',
          categoryLabel: 'Créativité & Solidarité',
          shortTagline: 'Exprimer sa créativité lors de journées à thème vestimentaire',
          description:
            "Dress-Up Day offre aux élèves l'occasion d'exprimer leur créativité à travers des tenues thématiques tout en renforçant la convivialité et la solidarité.",
          highlights: [
            'Expression créative des élèves grâce à des thèmes réguliers',
            'Renforcement des liens entre classes et niveaux',
            'Temps forts dédiés : Trick or Dress et Hall of Icon',
          ],
          subEvents: ['Trick or Dress', 'Hall of Icon'],
          scheduleLabel: 'Événement thématique · Journées spéciales',
          accentHex: '#689EC3',
          accentTextHex: '#0F2536',
          surfaceTintClass: 'bg-[#E8F1F7]',
        },
        {
          id: 'splash-clash',
          number: '04',
          title: 'Splash Clash',
          category: 'kreativitas',
          categoryLabel: 'Cohésion & Détente',
          shortTagline: 'Jeux aquatiques interactifs organisés après les examens',
          description:
            "Splash Clash propose des jeux d'eau interactifs pour renforcer la cohésion, stimuler les échanges entre élèves et créer une ambiance joyeuse après les examens (after exam activity).",
          highlights: [
            "Jeux d'eau interactifs conçus pour être inclusifs et ludiques",
            "Renforcement de l'esprit d'équipe après la période d'examens",
            'Organisé spécialement pendant les activités post-examens',
          ],
          scheduleLabel: 'After Exam Activity · Cohésion',
          accentHex: '#CBEB5B',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#F2FAD6]',
        },
      ],
    },
    quiz: {
      kicker: 'Testez vos connaissances · 15 questions à choix multiple',
      heading: 'Quiz Programmes Paslon 4 · Chances4 life',
      answeredLabel: 'Répondu',
      correctLabel: 'Correct',
      summaryKicker: 'Résultats du Quiz',
      feedbackGreat: 'Excellente maîtrise',
      feedbackGood: 'Bonne maîtrise',
      feedbackReview: 'Relisez les programmes pour progresser',
      finalScoreLabel: 'Score final',
      correctAnswersLabel: 'Bonnes réponses',
      answeredCountLabel: 'Questions traitées',
      reviewHeading: 'Résumé des réponses',
      unansweredTag: 'Non répondu',
      correctTag: 'Correct',
      wrongTag: 'Incorrect',
      correctAnswerPrefix: 'Bonne réponse :',
      retryBtn: 'Recommencer',
      backToQuestionsBtn: 'Retour aux questions',
      questionLabel: 'Question',
      resetBtn: 'Réinitialiser',
      correctFeedbackTitle: 'Bonne réponse',
      wrongFeedbackTitle: 'Réponse inexacte',
      prevBtn: 'Précédent',
      nextBtn: 'Question suivante',
      finishBtn: 'Voir le score',
      sidebarTitle: 'Liste des questions',
      sidebarDesc: 'Cliquez sur un numéro pour accéder directement à une question (01–15).',
      totalQuestionsLabel: 'Total',
      alreadyAnsweredLabel: 'Répondu',
      rightCountLabel: 'Correctes',
      unitQuestion: 'Questions',
      showSummaryBtn: 'Afficher le bilan',
    },
    poster: {
      kicker: 'Archives de campagne · Paslon 4 · Chances4 life',
      heading: 'Affiches officielles Vision, Mission & Programmes',
      subheading: "Cliquez sur une affiche pour l'agrandir et consulter tous les détails.",
      viewFullBtn: 'Voir en grand',
      closeLabel: "Fermer l'aperçu",
      items: [
        {
          id: 'poster-visi-misi',
          title: 'Affiche officielle Paslon 4 · Chances4 life',
          subtitle: 'Vision, Mission DIVERSE & Aperçu des programmes',
          imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
          alt: 'Affiche de campagne Paslon 4 #Chance présentant les candidats, la vision, la mission DIVERSE et les quatre programmes',
        },
        {
          id: 'poster-proker',
          title: 'Affiche Programmes Paslon 4 · Chances4 life',
          subtitle:
            'Détails des 4 programmes : Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash',
          imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
          alt: 'Affiche des programmes Paslon 4 #Chance détaillant Prestasi Hub, Ruang Kita, Dress-Up Day et Splash Clash',
        },
      ],
    },
    aspirasi: {
      kicker: "Espace d'écoute · Mission Relevant",
      heading: 'Partagez vos idées avec Paslon 4',
      subheading:
        'Proposez un thème pour Dress-Up Day, signalez un équipement pour Ruang Kita ou partagez un projet de concours pour Prestasi Hub.',
      nameLabel: 'Nom / Initiales',
      namePlaceholder: 'Ex. : Raka Pratama',
      classLabel: 'Classe',
      classPlaceholder: 'Ex. : 8B / 1re S2',
      topicLabel: 'Programme concerné',
      generalTopicOption: 'Suggestion générale',
      messageLabel: 'Votre proposition',
      messagePlaceholder: "Écrivez votre idée, thème ou remarque sur les installations...",
      errName: 'Veuillez saisir un nom ou des initiales (2 caractères min.).',
      errClass: 'Veuillez indiquer votre classe.',
      errMessage: 'Veuillez rédiger un message d’au moins 10 caractères.',
      successMsg: 'Merci ! Votre suggestion a bien été enregistrée.',
      submitBtn: 'Envoyer',
      listTitle: 'Vos suggestions enregistrées',
      listSubtitle: 'Conservées localement sur cet appareil',
      entryCountUnit: 'avis',
      emptyTitle: 'Aucune suggestion enregistrée',
      emptyDesc:
        'Utilisez le formulaire à gauche pour proposer des thèmes Dress-Up Day, demander un suivi Prestasi Hub ou signaler un besoin pour Ruang Kita.',
      deleteAriaPrefix: 'Supprimer la suggestion de',
    },
    footer: {
      tagline: '#Chance · Visionnaire, Inclusif, Créatif, Intègre · Esprit DIVERSE',
    },
  },

  ko: {
    pageTitle: '후보 4번 · Chances4 life — 비전, 미션 및 핵심 공약',
    languageBarLabel: '언어',
    nav: {
      beranda: '홈',
      visiMisi: '비전 및 미션',
      proker: '핵심 공약',
      quiz: '공약 퀴즈',
      games: '가사 게임',
      poster: '공식 포스터',
      cta: '의견 보내기',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
    },
    hero: {
      kicker: 'PASLON 4 · Chances4 life · #Chance · DIVERSE 정신',
      headline: '학생들의 목소리, 성취, 그리고 협력이 모이는 공간',
      primaryCta: '핵심 공약 살펴보기',
      secondaryCta: '비전 및 미션 보기',
      tabPosterVisi: '비전·미션 포스터',
      tabPosterProker: '공약 포스터',
      zoomBtn: '확대하기',
      zoomHint: '이미지를 클릭하면 전체 포스터를 자세히 볼 수 있습니다.',
      zoomAriaPrefix: '전체 크기로 열기:',
    },
    visiMisi: {
      kicker: '방향과 핵심 가치 · 후보 4번 · Chances4 life',
      heading: '비전 및 미션: DIVERSE 정신',
      visiTag: '01 · 핵심 비전',
      visiHeading: '비전 (Visi)',
      visiText:
        '비전 있고 포용적이며 창의적이고 성실한 학생들을 육성하고, 잠재력을 개발하며 다양성을 포용하고 협력을 통해 긍정적인 변화를 만들어가는 학생 소통의 장이 되겠습니다.',
      misiTag: '02 · 핵심 미션',
      misiHeading: 'DIVERSE 정신',
      misiHeadline:
        'DIVERSE 정신을 바탕으로 우수하고 바른 인성과 경쟁력을 갖춘 학생 세대를 양성합니다',
      relatedProkerHeading: '연계 핵심 공약:',
      pillars: [
        {
          id: 'diligent',
          letter: 'D',
          title: 'Diligent',
          description:
            '학업과 비교과 분야 모두에서 뛰어난 성과를 거둘 수 있도록 적극적이고 규율 있으며 성실한 학생상을 세웁니다.',
          relatedProkerIds: ['prestasi-hub', 'ruang-kita'],
        },
        {
          id: 'innovative',
          letter: 'I',
          title: 'Innovative',
          description:
            '학생들이 경쟁력과 창의성, 진실성을 바탕으로 더 높은 성취를 이루도록 장려합니다.',
          relatedProkerIds: ['prestasi-hub', 'dress-up-day'],
        },
        {
          id: 'versatile',
          letter: 'V',
          title: 'Versatile',
          description:
            '변화에 유연하게 적응하고 문제를 해결하며 협력하는 학생들을 양성합니다.',
          relatedProkerIds: ['prestasi-hub', 'splash-clash'],
        },
        {
          id: 'relevant',
          letter: 'R',
          title: 'Relevant',
          description:
            '포용적이고 조화로운 소통 창구가 되어 학교 구성원 간의 연대감을 높입니다.',
          relatedProkerIds: ['dress-up-day', 'splash-clash'],
        },
        {
          id: 'secure',
          letter: 'S',
          title: 'Secure',
          description:
            '제2의 집처럼 안전하고 질서 있으며 규율 있고 편안한 학교 환경을 만듭니다.',
          relatedProkerIds: ['ruang-kita'],
        },
      ],
    },
    proker: {
      kicker: '4대 핵심 공약 · 후보 4번 프로커',
      heading: '모든 학생을 위한 실천 가능한 공약',
      filters: {
        all: '전체 공약',
        prestasi: '성취 지원',
        lingkungan: '환경 및 시설',
        kreativitas: '창의성 및 화합',
      },
      subAgendaLabel: '세부 행사: ',
      viewingBtn: '현재 선택됨',
      viewPlanBtn: '세부 계획 보기',
      supportBtn: '응원하기',
      supportedBtn: '응원 완료',
      focusPrefix: '핵심 프로그램',
      keyPointsHeading: '주요 실행 계획',
      subProgramPrefix: '세부 프로그램:',
      feedbackCtaPrefix: '의견 남기기:',
      items: [
        {
          id: 'prestasi-hub',
          number: '01',
          title: 'Prestasi Hub',
          category: 'prestasi',
          categoryLabel: '성취 및 진로 개발',
          shortTagline: '학생 잠재력 개발을 위한 정보·상담 및 대회 안내 허브',
          description:
            'Prestasi Hub는 학생들의 잠재력을 개발하고 성취도를 높이기 위한 정보 및 상담 공간입니다. 상담과 웹사이트를 통해 관심 분야를 탐색하고, 대회 기회를 찾으며, 역량을 키우기 위한 적절한 방향을 안내받을 수 있습니다.',
          highlights: [
            '교내외 학업 및 비교과 대회 정보 통합 제공',
            '맞춤형 흥미·재능 개발 상담 세션 운영',
            '적합한 대회 기회를 찾을 수 있는 전용 웹사이트 안내',
          ],
          scheduleLabel: '상시 운영 · 상담 및 웹사이트',
          accentHex: '#F3E37C',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#FAF6D8]',
        },
        {
          id: 'ruang-kita',
          number: '02',
          title: 'Ruang Kita',
          category: 'lingkungan',
          categoryLabel: '환경 및 시설 관리',
          shortTagline: '깨끗하고 쾌적한 학교를 위한 매월 정기 시설 점검',
          description:
            'Ruang Kita는 학교 환경의 청결을 유지하고 모든 학교 구성원이 공용 시설 관리에 관심을 갖도록 독려하기 위해 매월 정기적으로 진행하는 학교 시설 점검 프로그램입니다.',
          highlights: [
            '매월 정기적인 학교 시설 점검 실시',
            '교실 및 공용 공간의 청결 상태와 안전성 확인',
            '학교 구성원 모두가 시설 보호에 참여하는 문화 조성',
          ],
          scheduleLabel: '매월 정기 · 시설 점검',
          accentHex: '#73BC7B',
          accentTextHex: '#0E2E26',
          surfaceTintClass: 'bg-[#E7F4E8]',
        },
        {
          id: 'dress-up-day',
          number: '03',
          title: 'Dress-Up Day',
          category: 'kreativitas',
          categoryLabel: '창의성 및 연대감',
          shortTagline: '테마별 의상으로 창의성을 표현하고 화합을 다지는 날',
          description:
            'Dress-Up Day는 특정 테마에 맞춘 복장을 통해 학생들이 창의성을 표현하고, 동시에 학생 간 화합과 연대감을 다질 수 있는 기회를 제공합니다.',
          highlights: [
            '정기 테마 의상 이벤트를 통한 개성과 창의성 표현',
            '학급과 학년을 넘나드는 즐거운 소통 분위기 조성',
            '특별 기획 행사: Trick or Dress 및 Hall of Icon',
          ],
          subEvents: ['Trick or Dress', 'Hall of Icon'],
          scheduleLabel: '테마 이벤트 · 학교 특별 행사일',
          accentHex: '#689EC3',
          accentTextHex: '#0F2536',
          surfaceTintClass: 'bg-[#E8F1F7]',
        },
        {
          id: 'splash-clash',
          number: '04',
          title: 'Splash Clash',
          category: 'kreativitas',
          categoryLabel: '화합 및 레크리에이션',
          shortTagline: '시험 후 활동(After Exam Activity)으로 즐기는 인터랙티브 물놀이',
          description:
            'Splash Clash는 유대감을 강화하고 학생 간 교류를 높이며 활기차고 즐거운 학교 분위기를 만들기 위한 인터랙티브 물놀이 프로그램입니다 (시험 후 활동 기간에 진행됩니다).',
          highlights: [
            '누구나 함께 즐길 수 있는 인터랙티브 물놀이 활동',
            '시험 종료 후 스트레스 해소 및 학생 간 협동심 강화',
            '시험 후 특별 활동(After Exam Activity) 기간 집중 운영',
          ],
          scheduleLabel: '시험 후 활동 · 화합 이벤트',
          accentHex: '#CBEB5B',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#F2FAD6]',
        },
      ],
    },
    quiz: {
      kicker: '핵심 공약 이해도 테스트 · 15문항 객관식 퀴즈',
      heading: '후보 4번 · Chances4 life 공약 퀴즈',
      answeredLabel: '완료',
      correctLabel: '정답',
      summaryKicker: '공약 퀴즈 결과',
      feedbackGreat: '공약을 완벽히 이해했습니다',
      feedbackGood: '전반적으로 잘 이해했습니다',
      feedbackReview: '공약 내용을 한 번 더 확인해 보세요',
      finalScoreLabel: '최종 점수',
      correctAnswersLabel: '정답 수',
      answeredCountLabel: '응답한 문항',
      reviewHeading: '문항별 요약',
      unansweredTag: '미응답',
      correctTag: '정답',
      wrongTag: '오답',
      correctAnswerPrefix: '정답:',
      retryBtn: '다시 풀기',
      backToQuestionsBtn: '문항으로 돌아가기',
      questionLabel: '문항',
      resetBtn: '초기화',
      correctFeedbackTitle: '정답입니다',
      wrongFeedbackTitle: '아쉽습니다',
      prevBtn: '이전 문항',
      nextBtn: '다음 문항',
      finishBtn: '최종 점수 보기',
      sidebarTitle: '문항 번호 목록',
      sidebarDesc: '번호를 클릭해 1번부터 15번까지 원하는 문항으로 바로 이동할 수 있습니다.',
      totalQuestionsLabel: '전체 문항',
      alreadyAnsweredLabel: '응답 완료',
      rightCountLabel: '정답 수',
      unitQuestion: '문항',
      showSummaryBtn: '점수 요약 보기',
    },
    poster: {
      kicker: '캠페인 아카이브 · 후보 4번 · Chances4 life',
      heading: '공식 비전·미션 및 공약 포스터',
      subheading: '포스터를 클릭하면 확대하여 전체 내용을 선명하게 볼 수 있습니다.',
      viewFullBtn: '크게 보기',
      closeLabel: '포스터 미리보기 닫기',
      items: [
        {
          id: 'poster-visi-misi',
          title: '후보 4번 · Chances4 life 공식 포스터',
          subtitle: '비전, DIVERSE 정신 미션 및 공약 요약',
          imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
          alt: '후보 4번 #Chance 공식 포스터 (후보자, 비전, DIVERSE 미션, 4대 공약)',
        },
        {
          id: 'poster-proker',
          title: '후보 4번 · Chances4 life 공약 포스터',
          subtitle: '4대 공약 상세 안내: Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash',
          imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
          alt: '후보 4번 #Chance 공약 포스터 (Prestasi Hub, Ruang Kita, Dress-Up Day, Splash Clash 상세 설명)',
        },
      ],
    },
    aspirasi: {
      kicker: '학생 의견 수렴 창구 · Relevant 미션',
      heading: '후보 4번에게 아이디어와 의견을 보내주세요',
      subheading:
        'Dress-Up Day 테마 제안, Ruang Kita 시설 점검 요청, 또는 Prestasi Hub 대회 관심사를 공유해 주세요.',
      nameLabel: '이름 / 이니셜',
      namePlaceholder: '예: 김민준',
      classLabel: '학년 / 반',
      classPlaceholder: '예: 8학년 B반 / 고2 이과 2반',
      topicLabel: '관련 공약',
      generalTopicOption: '학교 전반 의견',
      messageLabel: '제안 또는 의견',
      messagePlaceholder: '테마 아이디어나 시설 개선 의견을 자유롭게 작성해 주세요...',
      errName: '이름 또는 이니셜을 2자 이상 입력해 주세요.',
      errClass: '학년 또는 반을 입력해 주세요.',
      errMessage: '의견을 10자 이상 작성해 주세요.',
      successMsg: '감사합니다! 소중한 의견이 기록되었습니다.',
      submitBtn: '의견 보내기',
      listTitle: '기록된 나의 의견',
      listSubtitle: '공약 논의 참고용으로 이 기기에 저장됩니다',
      entryCountUnit: '건',
      emptyTitle: '아직 등록된 의견이 없습니다',
      emptyDesc:
        '왼쪽 양식을 통해 Dress-Up Day 테마, Prestasi Hub 상담, Ruang Kita 시설 의견을 남겨 보세요.',
      deleteAriaPrefix: '의견 삭제:',
    },
    footer: {
      tagline: '#Chance · 비전, 포용, 창의, 성실 · DIVERSE 정신',
    },
  },

  ja: {
    pageTitle: '第4候補 · Chances4 life — ビジョン・ミッション・主要プログラム',
    languageBarLabel: '言語',
    nav: {
      beranda: 'ホーム',
      visiMisi: 'ビジョン・ミッション',
      proker: '主要プログラム',
      quiz: 'クイズ',
      games: '歌詞ゲーム',
      poster: '公式ポスター',
      cta: '意見を送る',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
    },
    hero: {
      kicker: 'PASLON 4 · Chances4 life · #Chance · DIVERSEスピリット',
      headline: '生徒の声・挑戦・協働をつなぐプラットフォーム',
      primaryCta: '主要プログラムを見る',
      secondaryCta: 'ビジョン・ミッションを読む',
      tabPosterVisi: 'ビジョンポスター',
      tabPosterProker: 'プログラムポスター',
      zoomBtn: '拡大する',
      zoomHint: '画像をクリックするとポスター全体を表示できます。',
      zoomAriaPrefix: 'フルサイズで開く:',
    },
    visiMisi: {
      kicker: '行動指針と理念 · 第4候補 · Chances4 life',
      heading: 'ビジョンとミッション：DIVERSEスピリット',
      visiTag: '01 · 基本ビジョン',
      visiHeading: 'ビジョン (Visi)',
      visiText:
        '先見性・包摂性・創造性・誠実さを備えた生徒を育て、可能性を伸ばし多様性を受け入れ、協働を通じて前向きな変化を生み出す生徒の意見の場を実現します。',
      misiTag: '02 · 基本ミッション',
      misiHeading: 'DIVERSEスピリット',
      misiHeadline:
        'DIVERSEスピリットを通じて、優れた人格と競争力を持つ生徒世代を育成します',
      relatedProkerHeading: '関連プログラム:',
      pillars: [
        {
          id: 'diligent',
          letter: 'D',
          title: 'Diligent',
          description:
            '学業・課外活動の両面で力を発揮できるよう、積極的で規律正しく粘り強い生徒を育てます。',
          relatedProkerIds: ['prestasi-hub', 'ruang-kita'],
        },
        {
          id: 'innovative',
          letter: 'I',
          title: 'Innovative',
          description:
            '競争力・創造性・誠実さを持って実績を高められるよう生徒を後押しします。',
          relatedProkerIds: ['prestasi-hub', 'dress-up-day'],
        },
        {
          id: 'versatile',
          letter: 'V',
          title: 'Versatile',
          description:
            '柔軟に適応し、課題解決力と協働性を持つ生徒を育成します。',
          relatedProkerIds: ['prestasi-hub', 'splash-clash'],
        },
        {
          id: 'relevant',
          letter: 'R',
          title: 'Relevant',
          description:
            '包摂的で調和のとれた意見の場となり、学校全体の連帯感を深めます。',
          relatedProkerIds: ['dress-up-day', 'splash-clash'],
        },
        {
          id: 'secure',
          letter: 'S',
          title: 'Secure',
          description:
            '第二の家のように安全で秩序があり、規律と快適さのある学校環境を整えます。',
          relatedProkerIds: ['ruang-kita'],
        },
      ],
    },
    proker: {
      kicker: '4つの主要プログラム · 第4候補プロカー',
      heading: 'すべての生徒のための実践プログラム',
      filters: {
        all: 'すべて',
        prestasi: '実績・挑戦',
        lingkungan: '環境・施設',
        kreativitas: '創造・交流',
      },
      subAgendaLabel: '特別企画：',
      viewingBtn: '表示中',
      viewPlanBtn: '詳細を見る',
      supportBtn: '応援する',
      supportedBtn: '応援済み',
      focusPrefix: '注目プログラム',
      keyPointsHeading: '主な実施ポイント',
      subProgramPrefix: 'サブ企画：',
      feedbackCtaPrefix: '意見を送る：',
      items: [
        {
          id: 'prestasi-hub',
          number: '01',
          title: 'Prestasi Hub',
          category: 'prestasi',
          categoryLabel: '実績・能力開発',
          shortTagline: '関心探索・大会情報・相談をつなぐ実績支援ハブ',
          description:
            'Prestasi Hubは生徒の可能性を伸ばし実績を高めるための情報・相談窓口です。相談や専用ウェブサイトを通じて関心分野を探り、大会の機会を見つけ、適切なアドバイスを受けることができます。',
          highlights: [
            '学業・課外活動の大会情報を一元的に案内',
            '興味や才能に合わせた個別相談セッション',
            '適したコンテストを探せる専用ガイドウェブサイト',
          ],
          scheduleLabel: '通年実施 · 相談＆ウェブサイト',
          accentHex: '#F3E37C',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#FAF6D8]',
        },
        {
          id: 'ruang-kita',
          number: '02',
          title: 'Ruang Kita',
          category: 'lingkungan',
          categoryLabel: '環境・施設管理',
          shortTagline: '清潔で快適な学校を保つ毎月の施設点検プログラム',
          description:
            'Ruang Kitaは校内環境の清潔さを保つとともに、学校全体で共有施設の維持管理への意識を高めるために毎月実施する定期施設点検プログラムです。',
          highlights: [
            '毎月決まったスケジュールでの校内施設点検',
            '教室や共用エリアの清潔さ・安全性の確認',
            '生徒・教職員全員で施設を大切にする意識づくり',
          ],
          scheduleLabel: '毎月定期 · 施設点検',
          accentHex: '#73BC7B',
          accentTextHex: '#0E2E26',
          surfaceTintClass: 'bg-[#E7F4E8]',
        },
        {
          id: 'dress-up-day',
          number: '03',
          title: 'Dress-Up Day',
          category: 'kreativitas',
          categoryLabel: '創造性・連帯感',
          shortTagline: 'テーマに合わせた服装で創造力と一体感を育むイベント',
          description:
            'Dress-Up Dayはテーマに沿った服装を通じて生徒が創造性を表現し、同時に学校全体の一体感と連帯感を深めるためのイベントです。',
          highlights: [
            '定期的なテーマ服装企画による自己表現と創造力の場',
            'クラスや学年を越えた交流と一体感の醸成',
            '特別企画：Trick or Dress と Hall of Icon',
          ],
          subEvents: ['Trick or Dress', 'Hall of Icon'],
          scheduleLabel: 'テーマ企画 · 特別イベント日',
          accentHex: '#689EC3',
          accentTextHex: '#0F2536',
          surfaceTintClass: 'bg-[#E8F1F7]',
        },
        {
          id: 'splash-clash',
          number: '04',
          title: 'Splash Clash',
          category: 'kreativitas',
          categoryLabel: '交流・レクリエーション',
          shortTagline: '試験後の活動で楽しむ参加型ウォーターゲーム',
          description:
            'Splash Clashは連帯感を強め、生徒同士の交流を深め、明るく楽しい学校の雰囲気をつくる参加型の水遊びイベントです（試験後アクティビティとして実施予定）。',
          highlights: [
            '誰でも気軽に参加できる楽しいウォーターゲーム',
            '試験後のリフレッシュと生徒間のチームワーク向上',
            '試験後アクティビティ期間に合わせた特別開催',
          ],
          scheduleLabel: '試験後企画 · 交流イベント',
          accentHex: '#CBEB5B',
          accentTextHex: '#102D3A',
          surfaceTintClass: 'bg-[#F2FAD6]',
        },
      ],
    },
    quiz: {
      kicker: 'プログラム理解度チェック · 全15問 4択クイズ',
      heading: '第4候補 · Chances4 life プログラムクイズ',
      answeredLabel: '回答済み',
      correctLabel: '正解',
      summaryKicker: 'クイズ結果',
      feedbackGreat: 'プログラムを十分に理解しています',
      feedbackGood: 'よく理解できています',
      feedbackReview: 'プログラム内容をもう一度確認しましょう',
      finalScoreLabel: '最終スコア',
      correctAnswersLabel: '正解数',
      answeredCountLabel: '回答した問題',
      reviewHeading: '回答一覧',
      unansweredTag: '未回答',
      correctTag: '正解',
      wrongTag: '不正解',
      correctAnswerPrefix: '正解：',
      retryBtn: 'もう一度挑戦',
      backToQuestionsBtn: '問題に戻る',
      questionLabel: '問題',
      resetBtn: 'リセット',
      correctFeedbackTitle: '正解です',
      wrongFeedbackTitle: '惜しいです',
      prevBtn: '前の問題',
      nextBtn: '次の問題',
      finishBtn: '結果を見る',
      sidebarTitle: '問題番号一覧',
      sidebarDesc: '番号をクリックして第1問〜第15問へ直接移動できます。',
      totalQuestionsLabel: '総問題数',
      alreadyAnsweredLabel: '回答済み',
      rightCountLabel: '正解数',
      unitQuestion: '問',
      showSummaryBtn: 'スコア概要を見る',
    },
    poster: {
      kicker: '公式資料 · 第4候補 · Chances4 life',
      heading: '公式ビジョン・ミッション＆プログラムポスター',
      subheading: 'ポスターをクリックすると拡大して詳細をご確認いただけます。',
      viewFullBtn: '拡大表示',
      closeLabel: 'プレビューを閉じる',
      items: [
        {
          id: 'poster-visi-misi',
          title: '公式ポスター 第4候補 · Chances4 life',
          subtitle: 'ビジョン・DIVERSEミッション・プログラム概要',
          imageSrc: '/assets/aistudio/IMG_0297_e79a3f0f.jpeg',
          alt: '第4候補 #Chance 公式ポスター（候補者、ビジョン、DIVERSEミッション、4つのプログラム）',
        },
        {
          id: 'poster-proker',
          title: 'プログラムポスター 第4候補 · Chances4 life',
          subtitle:
            '4つの主要プログラム詳細：Prestasi Hub・Ruang Kita・Dress-Up Day・Splash Clash',
          imageSrc: '/assets/aistudio/IMG_0298_03263c0d.jpeg',
          alt: '第4候補 #Chance プログラムポスター（Prestasi Hub、Ruang Kita、Dress-Up Day、Splash Clashの詳細）',
        },
      ],
    },
    aspirasi: {
      kicker: '生徒の意見窓口 · Relevantミッション',
      heading: '第4候補へアイデアや意見を送る',
      subheading:
        'Dress-Up Dayのテーマ提案、Ruang Kitaの施設点検要望、Prestasi Hubで相談したい大会などをお寄せください。',
      nameLabel: '氏名 / イニシャル',
      namePlaceholder: '例：田中 蓮',
      classLabel: 'クラス',
      classPlaceholder: '例：8B / 高2 理系2組',
      topicLabel: '関連プログラム',
      generalTopicOption: '学校全般への意見',
      messageLabel: 'アイデア・ご意見',
      messagePlaceholder: 'テーマ案や学校施設に関するご要望をご記入ください...',
      errName: '氏名またはイニシャルを2文字以上で入力してください。',
      errClass: 'クラス名を入力してください。',
      errMessage: '10文字以上でご意見をご記入ください。',
      successMsg: 'ありがとうございます！ご意見がボードに記録されました。',
      submitBtn: '意見を送信',
      listTitle: '記録されたご意見',
      listSubtitle: '話し合いの参考としてこの端末に保存されます',
      entryCountUnit: '件',
      emptyTitle: 'まだご意見はありません',
      emptyDesc:
        '左側のフォームからDress-Up Dayのテーマ案やPrestasi Hub・Ruang Kitaへのご意見をお送りください。',
      deleteAriaPrefix: '削除：',
    },
    footer: {
      tagline: '#Chance · 先見・包摂・創造・誠実 · DIVERSEスピリット',
    },
  },
};
