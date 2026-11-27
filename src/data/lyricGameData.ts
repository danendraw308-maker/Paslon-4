import { LanguageCode } from './translations';

export type GroupFilter = 'all' | 'huntrx' | 'sajaboys';

export interface LyricRound {
  id: number;
  songTitle: string;
  artistGroup: 'HUNTR/X' | 'Saja Boys';
  groupKey: 'huntrx' | 'sajaboys';
  promptLines: string[];
  blankTemplate: string;
  acceptedKeywords: string[];
  hintText: string;
  options: string[];
  correctOptionIndex: number;
}

export interface LyricGameUIText {
  kicker: string;
  heading: string;
  subheading: string;
  filterAll: string;
  modeChoice: string;
  modeType: string;
  soundOn: string;
  soundOff: string;
  scoreLabel: string;
  streakLabel: string;
  bestLabel: string;
  roundLabel: string;
  promptIntro: string;
  typeLabel: string;
  typePlaceholder: string;
  hintBtn: string;
  checkBtn: string;
  correctTitle: string;
  wrongTitle: string;
  correctLineLabel: string;
  nextBtn: string;
  finishBtn: string;
  resultKicker: string;
  resultGreat: string;
  resultGood: string;
  resultRetry: string;
  finalPointsLabel: string;
  accuracyLabel: string;
  maxStreakLabel: string;
  playAgainBtn: string;
  emptyFilterMsg: string;
}

export const LYRIC_ROUNDS: LyricRound[] = [
  {
    id: 1,
    songTitle: 'Golden',
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      "I'm done hidin', now I'm shinin' like I'm born to be",
      "We're dreamin' hard, we came so far, now I believe",
      "We're goin' up, up, up, it's our moment",
    ],
    blankTemplate: "You know together we're glowing, gonna be, gonna be ______",
    acceptedKeywords: ['golden'],
    hintText: '6 huruf, diawali huruf G (judul lagu ini!)',
    options: [
      "You know together we're glowing, gonna be, gonna be golden",
      "You know together we're rising, never stop, never be broken",
      "You know together we're shining, ready now, ready for battle",
      "You know together we're running, gonna win, gonna be fearless",
    ],
    correctOptionIndex: 0,
  },
  {
    id: 2,
    songTitle: 'Soda Pop',
    artistGroup: 'Saja Boys',
    groupKey: 'sajaboys',
    promptLines: [
      "'Cause I need you to need me",
      "I'm empty, you feed me, so refreshing",
      "You're all I can think of, every drop I drink up",
    ],
    blankTemplate: "You're my ______ ______, my little ______ ______",
    acceptedKeywords: ['soda pop'],
    hintText: '2 kata minuman bersoda (judul lagu Saja Boys)',
    options: [
      "You're my sugar rush, my little candy drop",
      "You're my soda pop, my little soda pop",
      "You're my cherry bomb, my little magic cup",
      "You're my midnight star, my little sweet escape",
    ],
    correctOptionIndex: 1,
  },
  {
    id: 3,
    songTitle: "How It's Done",
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      'Knocking you out like a lullaby',
      'Hear that sound ringing in your mind',
      "Better sit down for the show, 'cause I'm gonna show you...",
    ],
    blankTemplate: "How it's ______, ______, ______ (HUNTR/X don't miss!)",
    acceptedKeywords: ['done', 'done done done', 'done, done, done'],
    hintText: 'Kata kerja "selesai" dalam bahasa Inggris diulang 3x',
    options: [
      "How it's won, won, won (HUNTR/X don't stop!)",
      "How it's played, played, played (HUNTR/X on top!)",
      "How it's done, done, done (HUNTR/X don't miss!)",
      "How it's gone, gone, gone (HUNTR/X rule this!)",
    ],
    correctOptionIndex: 2,
  },
  {
    id: 4,
    songTitle: 'Takedown',
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      'So sweet, so easy on the eyes, but hideous on the inside',
      "Whole life spreading lies, but you can't hide, baby, nice try",
      "I'm 'bout to switch up these vibes, I finally opened my eyes",
    ],
    blankTemplate: "It's time to kick you straight back into the ______",
    acceptedKeywords: ['night'],
    hintText: '5 huruf, lawan kata dari "day" (malam hari)',
    options: [
      "It's time to push you straight out of the light",
      "It's time to kick you straight back into the night",
      "It's time to send you away without a fight",
      "It's time to shut down your lies before they bite",
    ],
    correctOptionIndex: 1,
  },
  {
    id: 5,
    songTitle: 'Your Idol',
    artistGroup: 'Saja Boys',
    groupKey: 'sajaboys',
    promptLines: [
      'Living in your mind now',
      "Too late 'cause you're mine now",
      'I will make you free',
    ],
    blankTemplate: "When you're all part of ______",
    acceptedKeywords: ['me'],
    hintText: '2 huruf, kata ganti "aku" dalam bahasa Inggris',
    options: [
      "When you're dancing wild and free",
      "When you're trapped inside the sea",
      "When you're all part of me",
      "When you're begging on your knee",
    ],
    correctOptionIndex: 2,
  },
  {
    id: 6,
    songTitle: 'Golden',
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      'I was a ghost, I was alone',
      "Given the throne I didn't know how to believe",
    ],
    blankTemplate: "I was the ______ that I'm meant to be",
    acceptedKeywords: ['queen'],
    hintText: '5 huruf, artinya "ratu" dalam bahasa Inggris',
    options: [
      "I was the star that the world had to see",
      "I was the queen that I'm meant to be",
      "I was the voice that could set us all free",
      "I was the light that you wanted to keep",
    ],
    correctOptionIndex: 1,
  },
  {
    id: 7,
    songTitle: 'Soda Pop',
    artistGroup: 'Saja Boys',
    groupKey: 'sajaboys',
    promptLines: [
      "Lookin' like snacks 'cause you got it like that (Woo)",
      'Take a big bite, want another bite, yeah',
      "When you're in my arms, I hold you so tight (So tight)",
    ],
    blankTemplate: "Can't let go, no, no, not ______",
    acceptedKeywords: ['tonight'],
    hintText: '7 huruf, artinya "malam ini" dalam bahasa Inggris',
    options: [
      "Can't let go, no, no, not tonight",
      "Can't stay still under neon light",
      "Can't stop drinking every single bite",
      "Can't slow down 'til the morning bright",
    ],
    correctOptionIndex: 0,
  },
  {
    id: 8,
    songTitle: "How It's Done",
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      'Heels, nails, blade, mascara',
      'Fit check for my napalm era',
      'Need to beat my face, make it cute and savage',
    ],
    blankTemplate: "Mirror, mirror on my phone, who's the ______?",
    acceptedKeywords: ['baddest'],
    hintText: '7 huruf, diawali "bad..." (siapa yang paling keren/savage?)',
    options: [
      "Mirror, mirror on my wall, who's the fastest?",
      "Mirror, mirror on my screen, who's the loudest?",
      "Mirror, mirror on my phone, who's the baddest?",
      "Mirror, mirror in my hand, who's the sharpest?",
    ],
    correctOptionIndex: 2,
  },
  {
    id: 9,
    songTitle: 'Takedown',
    artistGroup: 'HUNTR/X',
    groupKey: 'huntrx',
    promptLines: [
      "When your patterns start to show",
      'It makes the hatred wanna grow outta my veins',
    ],
    blankTemplate: "I don't think you're ready for the ______",
    acceptedKeywords: ['takedown'],
    hintText: '8 huruf, sama dengan judul lagunya!',
    options: [
      "I don't think you're ready for the spotlight",
      "I don't think you're ready for the showdown",
      "I don't think you're ready for the takedown",
      "I don't think you're ready for the countdown",
    ],
    correctOptionIndex: 2,
  },
  {
    id: 10,
    songTitle: 'Your Idol',
    artistGroup: 'Saja Boys',
    groupKey: 'sajaboys',
    promptLines: [
      'Nae hwanghol-ui chwihae, you can’t look away',
      'No one is coming to save you',
      'Now we runnin’ wild',
    ],
    blankTemplate: "You're down on your knees, I'ma be your ______",
    acceptedKeywords: ['idol'],
    hintText: '4 huruf, kata terakhir dari judul lagu Saja Boys ini',
    options: [
      "You're down on your knees, I'ma be your rival",
      "You're down on your knees, I'ma be your idol",
      "You're down on your knees, I'ma be your shadow",
      "You're down on your knees, I'ma be your hero",
    ],
    correctOptionIndex: 1,
  },
];

export const LYRIC_GAME_UI: Record<LanguageCode, LyricGameUIText> = {
  id: {
    kicker: 'Mini Game Seru · Soundtrack KPop Demon Hunters',
    heading: 'Sambung Lirik Lagu KPop Demon Hunters',
    subheading:
      'Uji hafalan lirik lagu hits HUNTR/X (Golden, How It’s Done, Takedown) dan Saja Boys (Soda Pop, Your Idol). Pilih mode Pilihan Ganda atau Ketik Langsung!',
    filterAll: 'Semua Lagu (10)',
    modeChoice: 'Pilihan Ganda',
    modeType: 'Ketik Lirik',
    soundOn: 'Suara Aktif',
    soundOff: 'Suara Mati',
    scoreLabel: 'Skor',
    streakLabel: 'Streak',
    bestLabel: 'Rekor',
    roundLabel: 'Ronde',
    promptIntro: 'Lanjutkan lirik setelah penggalan berikut:',
    typeLabel: 'Ketik kata yang hilang untuk melengkapi lirik:',
    typePlaceholder: 'Ketik jawaban kata yang hilang...',
    hintBtn: 'Bantuan Huruf',
    checkBtn: 'Periksa Lirik',
    correctTitle: 'Tepat Sekali!',
    wrongTitle: 'Hampir! Ini sambungan lirik aslinya:',
    correctLineLabel: 'Lirik lengkap:',
    nextBtn: 'Lagu Berikutnya',
    finishBtn: 'Lihat Hasil Game',
    resultKicker: 'Permainan Selesai · KPop Demon Hunters',
    resultGreat: 'Bintang Panggung Sejati!',
    resultGood: 'Hafalan Lirikmu Keren!',
    resultRetry: 'Ayo Putar Ulang & Coba Lagi!',
    finalPointsLabel: 'Total Poin',
    accuracyLabel: 'Ketepatan',
    maxStreakLabel: 'Streak Terbaik',
    playAgainBtn: 'Main Lagi',
    emptyFilterMsg: 'Belum ada ronde untuk filter ini.',
  },
  en: {
    kicker: 'Fun Mini Game · KPop Demon Hunters Soundtrack',
    heading: 'Finish the Lyric: KPop Demon Hunters',
    subheading:
      'Test how well you know the hits from HUNTR/X (Golden, How It’s Done, Takedown) and Saja Boys (Soda Pop, Your Idol). Play Multiple Choice or Type-the-Lyric mode!',
    filterAll: 'All Tracks (10)',
    modeChoice: 'Multiple Choice',
    modeType: 'Type Lyric',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    scoreLabel: 'Score',
    streakLabel: 'Streak',
    bestLabel: 'Best',
    roundLabel: 'Round',
    promptIntro: 'Continue the lyric right after these lines:',
    typeLabel: 'Type the missing word(s) to complete the lyric:',
    typePlaceholder: 'Type the missing word...',
    hintBtn: 'Show Hint',
    checkBtn: 'Check Lyric',
    correctTitle: 'Spot On!',
    wrongTitle: 'Close! Here is the actual next line:',
    correctLineLabel: 'Full lyric line:',
    nextBtn: 'Next Round',
    finishBtn: 'See Results',
    resultKicker: 'Game Complete · KPop Demon Hunters',
    resultGreat: 'True Main-Stage Star!',
    resultGood: 'Awesome Lyric Recall!',
    resultRetry: 'Replay & Beat Your Score!',
    finalPointsLabel: 'Total Points',
    accuracyLabel: 'Accuracy',
    maxStreakLabel: 'Best Streak',
    playAgainBtn: 'Play Again',
    emptyFilterMsg: 'No rounds available for this filter.',
  },
  fr: {
    kicker: 'Mini-Jeu · Bande Originale KPop Demon Hunters',
    heading: 'Complétez les paroles : KPop Demon Hunters',
    subheading:
      'Testez votre mémoire sur les tubes de HUNTR/X (Golden, How It’s Done, Takedown) et Saja Boys (Soda Pop, Your Idol). Mode QCM ou Saisie libre !',
    filterAll: 'Tous les titres (10)',
    modeChoice: 'Choix multiple',
    modeType: 'Saisir les paroles',
    soundOn: 'Son activé',
    soundOff: 'Muet',
    scoreLabel: 'Score',
    streakLabel: 'Série',
    bestLabel: 'Record',
    roundLabel: 'Manche',
    promptIntro: 'Poursuivez les paroles après cet extrait :',
    typeLabel: 'Tapez le mot manquant pour compléter la phrase :',
    typePlaceholder: 'Tapez votre réponse...',
    hintBtn: 'Indice',
    checkBtn: 'Vérifier',
    correctTitle: 'Parfait !',
    wrongTitle: 'Presque ! Voici la vraie suite :',
    correctLineLabel: 'Parole complète :',
    nextBtn: 'Manche suivante',
    finishBtn: 'Voir le score',
    resultKicker: 'Partie terminée · KPop Demon Hunters',
    resultGreat: 'Véritable star sur scène !',
    resultGood: 'Belle maîtrise des paroles !',
    resultRetry: 'Rejouez pour battre votre record !',
    finalPointsLabel: 'Points totaux',
    accuracyLabel: 'Précision',
    maxStreakLabel: 'Meilleure série',
    playAgainBtn: 'Rejouer',
    emptyFilterMsg: 'Aucune manche pour ce filtre.',
  },
  ko: {
    kicker: '재미있는 미니게임 · KPop Demon Hunters OST',
    heading: '가사 이어부르기: KPop Demon Hunters',
    subheading:
      'HUNTR/X(Golden, How It’s Done, Takedown)와 Saja Boys(Soda Pop, Your Idol)의 명곡 가사를 맞혀보세요. 객관식 또는 직접 입력 모드로 즐길 수 있습니다!',
    filterAll: '전체 곡 (10)',
    modeChoice: '객관식',
    modeType: '직접 입력',
    soundOn: '효과음 켜짐',
    soundOff: '음소거',
    scoreLabel: '점수',
    streakLabel: '연속 정답',
    bestLabel: '최고 기록',
    roundLabel: '라운드',
    promptIntro: '다음 가사 바로 뒤에 이어질 구절은?',
    typeLabel: '빈칸에 들어갈 알맞은 단어를 입력하세요:',
    typePlaceholder: '빈칸 단어를 입력하세요...',
    hintBtn: '힌트 보기',
    checkBtn: '정답 확인',
    correctTitle: '완벽합니다!',
    wrongTitle: '아쉽네요! 실제 다음 가사는 다음과 같습니다:',
    correctLineLabel: '정답 가사:',
    nextBtn: '다음 라운드',
    finishBtn: '결과 보기',
    resultKicker: '게임 완료 · KPop Demon Hunters',
    resultGreat: '완벽한 무대 스타입니다!',
    resultGood: '가사 암기력이 대단해요!',
    resultRetry: '다시 도전해 최고 기록을 세워보세요!',
    finalPointsLabel: '총점',
    accuracyLabel: '정확도',
    maxStreakLabel: '최대 연속 정답',
    playAgainBtn: '다시 플레이',
    emptyFilterMsg: '해당 필터에 곡이 없습니다.',
  },
  ja: {
    kicker: 'ミニゲーム · KPop Demon Hunters サウンドトラック',
    heading: '歌詞つなぎゲーム：KPop Demon Hunters',
    subheading:
      'HUNTR/X（Golden・How It’s Done・Takedown）とSaja Boys（Soda Pop・Your Idol）の人気曲の続きを当てよう！4択モードと入力モードの2種類で遊べます。',
    filterAll: '全曲 (10)',
    modeChoice: '4択クイズ',
    modeType: '歌詞を入力',
    soundOn: '効果音オン',
    soundOff: 'ミュート',
    scoreLabel: 'スコア',
    streakLabel: '連続正解',
    bestLabel: 'ハイスコア',
    roundLabel: 'ラウンド',
    promptIntro: 'この歌詞のすぐ後に続くフレーズは？',
    typeLabel: '空欄に入る正しい単語を入力してください：',
    typePlaceholder: '空欄の単語を入力...',
    hintBtn: 'ヒントを見る',
    checkBtn: '答え合わせ',
    correctTitle: '大正解！',
    wrongTitle: 'おしい！実際の歌詞はこちら：',
    correctLineLabel: '正解のフレーズ：',
    nextBtn: '次の曲へ',
    finishBtn: '結果を見る',
    resultKicker: 'ゲーム終了 · KPop Demon Hunters',
    resultGreat: 'ステージの主役級！',
    resultGood: '素晴らしい歌詞の記憶力！',
    resultRetry: 'もう一度挑戦してスコア更新を目指そう！',
    finalPointsLabel: '合計ポイント',
    accuracyLabel: '正答率',
    maxStreakLabel: '最大連続正解',
    playAgainBtn: 'もう一度遊ぶ',
    emptyFilterMsg: 'このフィルターに該当する問題がありません。',
  },
};
