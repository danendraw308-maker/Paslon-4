import { LanguageCode } from './translations';
import { QuizQuestion, PROKER_QUIZ_QUESTIONS } from './quizData';

export const QUIZ_QUESTIONS_BY_LANG: Record<LanguageCode, QuizQuestion[]> = {
  id: PROKER_QUIZ_QUESTIONS,

  en: [
    {
      id: 1,
      prokerTag: 'Prestasi Hub',
      question: 'What is the main purpose of Paslon 4’s Prestasi Hub program?',
      options: [
        'An information and consultation platform to develop potential and elevate student achievements',
        'An annual inter-class water sports tournament',
        'A classroom cleanliness audit conducted once per semester',
        'A themed outfit event to commemorate national holidays',
      ],
      correctIndex: 0,
      explanation:
        'Prestasi Hub is an information and consultation platform designed to develop student potential and elevate achievements.',
    },
    {
      id: 2,
      prokerTag: 'Prestasi Hub',
      question: 'Through which channels can students access Prestasi Hub services?',
      options: [
        'School bulletin boards and campus radio',
        'Consultation and a dedicated website',
        'Only a physical suggestion box in the teachers’ lounge',
        'Closed year-end student council meetings',
      ],
      correctIndex: 1,
      explanation:
        'According to the Paslon 4 Proker poster, students access Prestasi Hub through consultation and a website.',
    },
    {
      id: 3,
      prokerTag: 'Prestasi Hub',
      question: 'What benefits do students gain by using Prestasi Hub?',
      options: [
        'Automated classroom cleaning duty schedules',
        'Exploring interests, finding competition opportunities, and receiving proper guidance',
        'Selecting costume themes for after-exam activities',
        'Independently repairing school building structures',
      ],
      correctIndex: 1,
      explanation:
        'Through Prestasi Hub, students can explore interests, discover competition opportunities, and receive proper guidance to grow their skills.',
    },
    {
      id: 4,
      prokerTag: 'Ruang Kita',
      question: 'Which work program focuses on routine school facility audits?',
      options: ['Splash Clash', 'Dress-Up Day', 'Ruang Kita', 'Prestasi Hub'],
      correctIndex: 2,
      explanation:
        'Ruang Kita is the school facility audit program ensuring cleanliness and shared facility maintenance.',
    },
    {
      id: 5,
      prokerTag: 'Ruang Kita',
      question: 'How often is the Ruang Kita facility audit scheduled?',
      options: [
        'Once every year',
        'Routinely every month',
        'Only before final exams',
        'Once every three years',
      ],
      correctIndex: 1,
      explanation:
        'Ruang Kita is conducted routinely every month to maintain environmental cleanliness and facility quality.',
    },
    {
      id: 6,
      prokerTag: 'Ruang Kita',
      question: 'Besides ensuring environmental cleanliness, what is another key goal of Ruang Kita?',
      options: [
        'Sharing national academic competition announcements',
        'Hosting water games for students after exams',
        'Encouraging the entire school community to care for shared facilities',
        'Organizing a fashion runway show in the school hall',
      ],
      correctIndex: 2,
      explanation:
        'Ruang Kita also aims to foster care and responsibility across the entire school community for maintaining shared facilities.',
    },
    {
      id: 7,
      prokerTag: 'Dress-Up Day',
      question:
        'Which program gives students space to express creativity by dressing according to specific themes?',
      options: ['Ruang Kita', 'Dress-Up Day', 'Prestasi Hub', 'Splash Clash'],
      correctIndex: 1,
      explanation:
        'Dress-Up Day provides a creative space for students to dress up according to specific themes.',
    },
    {
      id: 8,
      prokerTag: 'Dress-Up Day',
      question: 'Which two special events are listed under Dress-Up Day on the official poster?',
      options: [
        'Trick or Dress and Hall of Icon',
        'Water Relay and Class Parade',
        'Audit Day and Clean Corner',
        'Talent Talk and Olympiad Fair',
      ],
      correctIndex: 0,
      explanation:
        'The Paslon 4 Proker poster lists two special events under Dress-Up Day: Trick or Dress and Hall of Icon.',
    },
    {
      id: 9,
      prokerTag: 'Dress-Up Day',
      question: 'What social value does Dress-Up Day aim to build among students?',
      options: [
        'Individual competition for the most expensive outfit',
        'Building togetherness and strengthening student solidarity',
        'Replacing all study hours with entertainment',
        'Limiting student interaction only within their own classroom',
      ],
      correctIndex: 1,
      explanation:
        'Dress-Up Day is designed to build togetherness while strengthening solidarity among students.',
    },
    {
      id: 10,
      prokerTag: 'Splash Clash',
      question: 'What is the main activity featured in Splash Clash?',
      options: [
        'Science olympiad preparation counseling',
        'Laboratory cleanliness audit',
        'Interactive water games',
        'Digital poster design competition',
      ],
      correctIndex: 2,
      explanation: 'Splash Clash features interactive water games for students.',
    },
    {
      id: 11,
      prokerTag: 'Splash Clash',
      question: 'When is the Splash Clash event scheduled to take place?',
      options: [
        'On the first day of school',
        'During after-exam activities',
        'Every Monday morning before flag ceremony',
        'In the middle of final exam week',
      ],
      correctIndex: 1,
      explanation:
        'As stated on the Proker poster, Splash Clash will take place during after-exam activities.',
    },
    {
      id: 12,
      prokerTag: 'Splash Clash',
      question: 'What school atmosphere does Splash Clash aim to create?',
      options: [
        'Strengthening togetherness, boosting student interaction, and creating a cheerful, enjoyable school atmosphere',
        'Testing school building resistance against water',
        'Selecting provincial swimming team athletes',
        'Collecting monthly classroom repair logs',
      ],
      correctIndex: 0,
      explanation:
        'Splash Clash strengthens togetherness, increases student interaction, and creates a cheerful, enjoyable school atmosphere.',
    },
    {
      id: 13,
      prokerTag: 'DIVERSE & Programs',
      question:
        'Which pillar of the DIVERSE mission focuses on creating a safe, orderly, disciplined, and comfortable school as a second home?',
      options: ['Diligent', 'Innovative', 'Versatile', 'Secure'],
      correctIndex: 3,
      explanation:
        'Secure in Paslon 4’s mission means building a safe, orderly, disciplined, and comfortable school as a second home.',
    },
    {
      id: 14,
      prokerTag: 'DIVERSE & Programs',
      question:
        'In the DIVERSE spirit, the Innovative pillar aligns with Prestasi Hub by encouraging students to be...',
      options: [
        'Competitive, creative, and full of integrity to advance achievements',
        'Avoidant of non-academic extracurricular activities',
        'Focused solely on themed outfit activities',
        'Uninvolved in maintaining shared school spaces',
      ],
      correctIndex: 0,
      explanation:
        'The Innovative pillar encourages competitive, creative, and integrity-driven students to advance achievements.',
    },
    {
      id: 15,
      prokerTag: 'Program Order',
      question: 'Which is the exact 1-to-4 order of Paslon 4’s Work Programs on the official poster?',
      options: [
        '1. Ruang Kita, 2. Prestasi Hub, 3. Splash Clash, 4. Dress-Up Day',
        '1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash',
        '1. Dress-Up Day, 2. Splash Clash, 3. Prestasi Hub, 4. Ruang Kita',
        '1. Splash Clash, 2. Dress-Up Day, 3. Ruang Kita, 4. Prestasi Hub',
      ],
      correctIndex: 1,
      explanation:
        'The official order on the Paslon 4 Proker poster is: 1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, and 4. Splash Clash.',
    },
  ],

  fr: [
    {
      id: 1,
      prokerTag: 'Prestasi Hub',
      question: 'Quel est le rôle principal du programme Prestasi Hub porté par Paslon 4 ?',
      options: [
        "Un espace d'information et de conseil pour développer le potentiel et les réussites des élèves",
        'Un tournoi annuel de sports nautiques entre classes',
        'Un audit de propreté des salles une fois par semestre',
        'Un événement costumé pour célébrer les fêtes nationales',
      ],
      correctIndex: 0,
      explanation:
        "Prestasi Hub est un espace d'information et de conseil pour développer le potentiel et la réussite des élèves.",
    },
    {
      id: 2,
      prokerTag: 'Prestasi Hub',
      question: 'Par quels moyens les élèves peuvent-ils accéder aux services de Prestasi Hub ?',
      options: [
        'Panneaux d’affichage et radio scolaire',
        'Consultations et site web dédié',
        'Uniquement une boîte à idées en salle des professeurs',
        'Réunions fermées de fin d’année',
      ],
      correctIndex: 1,
      explanation:
        "Selon l'affiche officielle, les élèves accèdent à Prestasi Hub via les consultations et le site web.",
    },
    {
      id: 3,
      prokerTag: 'Prestasi Hub',
      question: 'Quels avantages les élèves retirent-ils de Prestasi Hub ?',
      options: [
        'Un planning automatique de ménage de classe',
        "Explorer leurs centres d'intérêt, repérer des concours et recevoir des conseils adaptés",
        'Choisir les thèmes de costumes après les examens',
        'Réparer eux-mêmes les bâtiments scolaires',
      ],
      correctIndex: 1,
      explanation:
        "Grâce à Prestasi Hub, les élèves explorent leurs intérêts, découvrent des concours et reçoivent un accompagnement ciblé.",
    },
    {
      id: 4,
      prokerTag: 'Ruang Kita',
      question: "Quel programme porte sur l'audit régulier des installations scolaires ?",
      options: ['Splash Clash', 'Dress-Up Day', 'Ruang Kita', 'Prestasi Hub'],
      correctIndex: 2,
      explanation:
        "Ruang Kita est le programme d'audit des installations scolaires garantissant la propreté et l'entretien partagé.",
    },
    {
      id: 5,
      prokerTag: 'Ruang Kita',
      question: "À quelle fréquence l'audit des installations Ruang Kita est-il prévu ?",
      options: [
        'Une fois par an',
        'Régulièrement chaque mois',
        'Uniquement avant les examens finaux',
        'Tous les trois ans',
      ],
      correctIndex: 1,
      explanation:
        "Ruang Kita est réalisé régulièrement chaque mois pour maintenir la propreté et la qualité des équipements.",
    },
    {
      id: 6,
      prokerTag: 'Ruang Kita',
      question: "En plus de garantir la propreté de l'école, quel est l'autre objectif de Ruang Kita ?",
      options: [
        'Diffuser les annonces de concours nationaux',
        'Organiser des jeux aquatiques après les examens',
        "Encourager toute la communauté scolaire à prendre soin des équipements communs",
        'Organiser un défilé de mode dans le grand hall',
      ],
      correctIndex: 2,
      explanation:
        "Ruang Kita encourage aussi toute la communauté scolaire à veiller à l'entretien des installations communes.",
    },
    {
      id: 7,
      prokerTag: 'Dress-Up Day',
      question:
        'Quel programme permet aux élèves d’exprimer leur créativité à travers des tenues à thème ?',
      options: ['Ruang Kita', 'Dress-Up Day', 'Prestasi Hub', 'Splash Clash'],
      correctIndex: 1,
      explanation:
        'Dress-Up Day offre aux élèves un espace pour exprimer leur créativité via des tenues thématiques.',
    },
    {
      id: 8,
      prokerTag: 'Dress-Up Day',
      question: 'Quels deux événements spéciaux figurent sous Dress-Up Day sur l’affiche officielle ?',
      options: [
        'Trick or Dress et Hall of Icon',
        'Water Relay et Class Parade',
        'Audit Day et Clean Corner',
        'Talent Talk et Olympiad Fair',
      ],
      correctIndex: 0,
      explanation:
        "L'affiche officielle mentionne deux sous-événements pour Dress-Up Day : Trick or Dress et Hall of Icon.",
    },
    {
      id: 9,
      prokerTag: 'Dress-Up Day',
      question: 'Quelle valeur sociale Dress-Up Day cherche-t-il à renforcer ?',
      options: [
        'La compétition pour le costume le plus coûteux',
        'La convivialité et la solidarité entre élèves',
        'Le remplacement de tous les cours par des divertissements',
        'La limitation des échanges à sa propre classe',
      ],
      correctIndex: 1,
      explanation:
        'Dress-Up Day vise à bâtir la convivialité et à renforcer la solidarité entre les élèves.',
    },
    {
      id: 10,
      prokerTag: 'Splash Clash',
      question: 'Quelle activité principale est proposée dans Splash Clash ?',
      options: [
        'Un accompagnement aux olympiades scientifiques',
        'Un audit de propreté des laboratoires',
        "Des jeux d'eau interactifs",
        "Un concours d'affiches numériques",
      ],
      correctIndex: 2,
      explanation: "Splash Clash propose des jeux d'eau interactifs pour les élèves.",
    },
    {
      id: 11,
      prokerTag: 'Splash Clash',
      question: 'À quel moment l’événement Splash Clash doit-il avoir lieu ?',
      options: [
        'Le jour de la rentrée scolaire',
        'Pendant les activités après les examens (after exam activity)',
        'Chaque lundi matin avant la cérémonie',
        'Au milieu de la semaine des examens finaux',
      ],
      correctIndex: 1,
      explanation:
        "Selon l'affiche, Splash Clash se déroulera pendant les activités après les examens (after exam activity).",
    },
    {
      id: 12,
      prokerTag: 'Splash Clash',
      question: 'Quel impact Splash Clash souhaite-t-il créer dans l’école ?',
      options: [
        "Renforcer la cohésion, stimuler les échanges entre élèves et créer une ambiance joyeuse et agréable",
        "Tester l'étanchéité des bâtiments scolaires",
        'Sélectionner les nageurs pour la compétition régionale',
        'Recueillir les fiches de réparation mensuelles',
      ],
      correctIndex: 0,
      explanation:
        "Splash Clash renforce la cohésion, stimule les interactions entre élèves et instaure une ambiance joyeuse à l'école.",
    },
    {
      id: 13,
      prokerTag: 'Esprit DIVERSE',
      question:
        'Quel pilier de la mission DIVERSE vise une école sûre, ordonnée, disciplinée et accueillante comme une seconde maison ?',
      options: ['Diligent', 'Innovative', 'Versatile', 'Secure'],
      correctIndex: 3,
      explanation:
        'Le pilier Secure signifie bâtir une école sûre, ordonnée, disciplinée et confortable comme une seconde maison.',
    },
    {
      id: 14,
      prokerTag: 'Esprit DIVERSE',
      question:
        'Dans l’esprit DIVERSE, le pilier Innovative rejoint Prestasi Hub en encourageant des élèves...',
      options: [
        'Compétitifs, créatifs et intègres pour faire progresser la réussite',
        'Éloignés des activités périscolaires',
        'Uniquement tournés vers les journées costumées',
        'Désintéressés par la propreté des locaux',
      ],
      correctIndex: 0,
      explanation:
        'Le pilier Innovative encourage des élèves compétitifs, créatifs et intègres afin de faire progresser la réussite.',
    },
    {
      id: 15,
      prokerTag: 'Ordre des programmes',
      question: 'Quel est l’ordre exact de 1 à 4 des programmes Paslon 4 sur l’affiche officielle ?',
      options: [
        '1. Ruang Kita, 2. Prestasi Hub, 3. Splash Clash, 4. Dress-Up Day',
        '1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash',
        '1. Dress-Up Day, 2. Splash Clash, 3. Prestasi Hub, 4. Ruang Kita',
        '1. Splash Clash, 2. Dress-Up Day, 3. Ruang Kita, 4. Prestasi Hub',
      ],
      correctIndex: 1,
      explanation:
        "L'ordre officiel sur l'affiche est : 1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day et 4. Splash Clash.",
    },
  ],

  ko: [
    {
      id: 1,
      prokerTag: 'Prestasi Hub',
      question: '후보 4번의 Prestasi Hub 공약의 핵심 목적은 무엇인가요?',
      options: [
        '학생의 잠재력을 개발하고 성취를 높이기 위한 정보 및 상담 공간 제공',
        '매년 열리는 반 대항 수상 스포츠 대회',
        '학기 말마다 한 번 진행하는 교실 청소 점검',
        '국경일을 기념하는 테마 복장 행사',
      ],
      correctIndex: 0,
      explanation:
        'Prestasi Hub는 학생들의 잠재력을 개발하고 성취도를 높이기 위한 정보 및 상담 창구입니다.',
    },
    {
      id: 2,
      prokerTag: 'Prestasi Hub',
      question: '학생들은 어떤 경로를 통해 Prestasi Hub 서비스를 이용할 수 있나요?',
      options: [
        '교내 게시판 및 학교 라디오 방송',
        '상담 및 전용 웹사이트',
        '교무실 앞 오프라인 건의함만 이용',
        '연말 학생회 비공개 회의',
      ],
      correctIndex: 1,
      explanation:
        '공식 공약 포스터에 따르면 학생들은 상담과 웹사이트를 통해 Prestasi Hub를 이용할 수 있습니다.',
    },
    {
      id: 3,
      prokerTag: 'Prestasi Hub',
      question: '학생들이 Prestasi Hub를 통해 얻을 수 있는 혜택은 무엇인가요?',
      options: [
        '교실 청소 당번표 자동 배정',
        '관심 분야 탐색, 대회 기회 발견 및 역량 강화를 위한 적절한 방향 안내',
        '시험 후 활동 의상 테마 결정',
        '학교 건물 시설 직접 보수',
      ],
      correctIndex: 1,
      explanation:
        'Prestasi Hub를 통해 학생들은 관심 분야를 탐색하고 대회 기회를 찾으며 적절한 방향을 안내받을 수 있습니다.',
    },
    {
      id: 4,
      prokerTag: 'Ruang Kita',
      question: '정기적인 학교 시설 점검에 초점을 맞춘 공약은 무엇인가요?',
      options: ['Splash Clash', 'Dress-Up Day', 'Ruang Kita', 'Prestasi Hub'],
      correctIndex: 2,
      explanation:
        'Ruang Kita는 학교 환경의 청결과 공용 시설 관리를 위한 정기 시설 점검 프로그램입니다.',
    },
    {
      id: 5,
      prokerTag: 'Ruang Kita',
      question: 'Ruang Kita 시설 점검은 얼마나 자주 진행되나요?',
      options: [
        '1년에 한 번',
        '매월 정기적으로',
        '기말고사 직전에만',
        '3년에 한 번',
      ],
      correctIndex: 1,
      explanation:
        'Ruang Kita는 학교 환경과 시설 상태를 꾸준히 유지하기 위해 매월 정기적으로 진행됩니다.',
    },
    {
      id: 6,
      prokerTag: 'Ruang Kita',
      question: '학교 청결 유지 외에 Ruang Kita의 또 다른 중요한 목표는 무엇인가요?',
      options: [
        '전국 학술 대회 공지 전달',
        '시험 후 물놀이 행사 진행',
        '모든 학교 구성원이 공용 시설 관리에 관심을 갖도록 장려',
        '강당에서 패션쇼 개최',
      ],
      correctIndex: 2,
      explanation:
        'Ruang Kita는 모든 학교 구성원이 공용 시설을 아끼고 관리하도록 참여를 독려합니다.',
    },
    {
      id: 7,
      prokerTag: 'Dress-Up Day',
      question: '정해진 테마에 맞춰 복장을 입고 창의성을 표현할 수 있도록 하는 공약은 무엇인가요?',
      options: ['Ruang Kita', 'Dress-Up Day', 'Prestasi Hub', 'Splash Clash'],
      correctIndex: 1,
      explanation:
        'Dress-Up Day는 특정 테마의 복장을 통해 학생들이 창의성을 표현할 수 있는 프로그램입니다.',
    },
    {
      id: 8,
      prokerTag: 'Dress-Up Day',
      question: '공식 포스터의 Dress-Up Day 항목에 포함된 두 가지 세부 행사는 무엇인가요?',
      options: [
        'Trick or Dress와 Hall of Icon',
        'Water Relay와 Class Parade',
        'Audit Day와 Clean Corner',
        'Talent Talk와 Olympiad Fair',
      ],
      correctIndex: 0,
      explanation:
        '공식 공약 포스터에는 Dress-Up Day의 세부 행사로 Trick or Dress와 Hall of Icon이 명시되어 있습니다.',
    },
    {
      id: 9,
      prokerTag: 'Dress-Up Day',
      question: 'Dress-Up Day를 통해 학생들 사이에 기르고자 하는 가치는 무엇인가요?',
      options: [
        '가장 비싼 의상을 겨루는 개인 경쟁',
        '화합을 다지고 학생 간 연대감을 강화하는 것',
        '모든 수업 시간을 오락 행사로 대체하는 것',
        '교류 범위를 같은 반으로만 제한하는 것',
      ],
      correctIndex: 1,
      explanation:
        'Dress-Up Day는 즐거움 속에서 학생 간의 화합과 연대감을 높이는 데 목적이 있습니다.',
    },
    {
      id: 10,
      prokerTag: 'Splash Clash',
      question: 'Splash Clash 프로그램에서 진행되는 주요 활동은 무엇인가요?',
      options: [
        '과학 올림피아드 대비 상담',
        '실험실 청결 점검',
        '인터랙티브 물놀이 게임',
        '디지털 포스터 디자인 대회',
      ],
      correctIndex: 2,
      explanation:
        'Splash Clash는 학생들이 함께 참여하는 인터랙티브 물놀이 게임 프로그램입니다.',
    },
    {
      id: 11,
      prokerTag: 'Splash Clash',
      question: 'Splash Clash 행사는 언제 열릴 예정인가요?',
      options: [
        '새 학기 첫날',
        '시험 후 활동(After Exam Activity) 기간',
        '매주 월요일 아침 조회 전',
        '기말고사 시험 기간 한가운데',
      ],
      correctIndex: 1,
      explanation:
        '포스터 안내에 따라 Splash Clash는 시험 후 활동(After Exam Activity) 기간에 진행됩니다.',
    },
    {
      id: 12,
      prokerTag: 'Splash Clash',
      question: 'Splash Clash가 학교에 만들고자 하는 분위기는 무엇인가요?',
      options: [
        '유대감 강화, 학생 간 교류 증진, 활기차고 즐거운 학교 분위기 조성',
        '학교 건물의 방수 성능 테스트',
        '도 대표 수영 선수 선발',
        '월간 시설 수리 보고서 수집',
      ],
      correctIndex: 0,
      explanation:
        'Splash Clash는 유대감과 소통을 강화하여 밝고 즐거운 학교 분위기를 만드는 것을 목표로 합니다.',
    },
    {
      id: 13,
      prokerTag: 'DIVERSE & 공약',
      question:
        'DIVERSE 미션 중 제2의 집처럼 안전하고 질서 있으며 편안한 학교를 만드는 데 초점을 둔 항목은?',
      options: ['Diligent', 'Innovative', 'Versatile', 'Secure'],
      correctIndex: 3,
      explanation:
        'Secure는 안전하고 질서 있으며 규율 있고 편안한 제2의 집 같은 학교를 실현하는 미션입니다.',
    },
    {
      id: 14,
      prokerTag: 'DIVERSE & 공약',
      question:
        'DIVERSE 정신의 Innovative는 Prestasi Hub와 연결되어 학생들에게 무엇을 장려하나요?',
      options: [
        '성취를 높이기 위한 경쟁력, 창의성, 진실성',
        '비교과 활동 회피',
        '테마 복장 행사에만 집중',
        '학교 시설 관리에 대한 무관심',
      ],
      correctIndex: 0,
      explanation:
        'Innovative는 성취를 발전시키기 위해 경쟁력 있고 창의적이며 진실한 학생이 되도록 장려합니다.',
    },
    {
      id: 15,
      prokerTag: '공약 순서',
      question: '공식 포스터에 나온 후보 4번의 1번부터 4번까지 공약 순서가 바른 것은?',
      options: [
        '1. Ruang Kita, 2. Prestasi Hub, 3. Splash Clash, 4. Dress-Up Day',
        '1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash',
        '1. Dress-Up Day, 2. Splash Clash, 3. Prestasi Hub, 4. Ruang Kita',
        '1. Splash Clash, 2. Dress-Up Day, 3. Ruang Kita, 4. Prestasi Hub',
      ],
      correctIndex: 1,
      explanation:
        '공식 포스터 기준 순서는 1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash입니다.',
    },
  ],

  ja: [
    {
      id: 1,
      prokerTag: 'Prestasi Hub',
      question: '第4候補のプログラム「Prestasi Hub」の主な目的は何ですか？',
      options: [
        '生徒の可能性を伸ばし実績を高めるための情報・相談窓口',
        '毎年開催されるクラス対抗ウォータースポーツ大会',
        '学期末ごとに行う教室の清掃監査',
        '祝日を記念したテーマ衣装イベント',
      ],
      correctIndex: 0,
      explanation:
        'Prestasi Hubは、生徒の可能性を伸ばし実績を高めるための情報・相談の場です。',
    },
    {
      id: 2,
      prokerTag: 'Prestasi Hub',
      question: '生徒はどの手段を通じてPrestasi Hubを利用できますか？',
      options: [
        '校内掲示板と校内ラジオ放送',
        '相談と専用ウェブサイト',
        '職員室前の投書箱のみ',
        '年度末の非公開生徒会会議',
      ],
      correctIndex: 1,
      explanation:
        '公式ポスターに記載されている通り、生徒は相談とウェブサイトを通じてPrestasi Hubを利用できます。',
    },
    {
      id: 3,
      prokerTag: 'Prestasi Hub',
      question: 'Prestasi Hubを利用することで生徒が得られるメリットは何ですか？',
      options: [
        '掃除当番表の自動作成',
        '関心分野の探索、大会機会の発見、能力を伸ばすための適切な助言',
        '試験後イベントの衣装テーマ決定',
        '校舎設備の生徒自身による修理',
      ],
      correctIndex: 1,
      explanation:
        'Prestasi Hubを通じて興味を探り、大会の機会を見つけ、実績につなげる適切なアドバイスを受けられます。',
    },
    {
      id: 4,
      prokerTag: 'Ruang Kita',
      question: '定期的な校内施設の点検を中心とするプログラムはどれですか？',
      options: ['Splash Clash', 'Dress-Up Day', 'Ruang Kita', 'Prestasi Hub'],
      correctIndex: 2,
      explanation:
        'Ruang Kitaは、校内環境の清潔さと共有施設の維持を図る定期施設点検プログラムです。',
    },
    {
      id: 5,
      prokerTag: 'Ruang Kita',
      question: 'Ruang Kitaの施設点検はどのくらいの頻度で実施されますか？',
      options: [
        '年に1回',
        '毎月定期的に',
        '学年末試験の直前のみ',
        '3年に1回',
      ],
      correctIndex: 1,
      explanation:
        'Ruang Kitaは校内の清潔さと設備の状態を保つため、毎月定期的に実施されます。',
    },
    {
      id: 6,
      prokerTag: 'Ruang Kita',
      question: '清潔さの確保以外に、Ruang Kitaが目指しているもう一つの目的は何ですか？',
      options: [
        '全国学術大会の案内配布',
        '試験後の水遊び企画の開催',
        '学校全体で共有施設を大切にする意識を高めること',
        '講堂でのファッションショー開催',
      ],
      correctIndex: 2,
      explanation:
        'Ruang Kitaは学校関係者全員が共有施設の維持管理に関心を持つよう促すことも目的としています。',
    },
    {
      id: 7,
      prokerTag: 'Dress-Up Day',
      question: '決まったテーマに合わせた服装で創造性を表現できるプログラムはどれですか？',
      options: ['Ruang Kita', 'Dress-Up Day', 'Prestasi Hub', 'Splash Clash'],
      correctIndex: 1,
      explanation:
        'Dress-Up Dayは、テーマに沿った服装を通じて生徒が創造性を発揮できる場を提供します。',
    },
    {
      id: 8,
      prokerTag: 'Dress-Up Day',
      question: '公式ポスターでDress-Up Dayの中に記載されている2つの企画は何ですか？',
      options: [
        'Trick or Dress と Hall of Icon',
        'Water Relay と Class Parade',
        'Audit Day と Clean Corner',
        'Talent Talk と Olympiad Fair',
      ],
      correctIndex: 0,
      explanation:
        '公式ポスターではDress-Up Dayの企画として「Trick or Dress」と「Hall of Icon」が挙げられています。',
    },
    {
      id: 9,
      prokerTag: 'Dress-Up Day',
      question: 'Dress-Up Dayを通じて生徒間に育みたい価値は何ですか？',
      options: [
        '最も高価な衣装を競う個人戦',
        '一体感を築き、生徒同士の連帯感を強めること',
        'すべての授業時間を娯楽イベントに置き換えること',
        '交流を自分のクラス内だけに限定すること',
      ],
      correctIndex: 1,
      explanation:
        'Dress-Up Dayは一体感を育て、生徒間の連帯感を深めることを目的としています。',
    },
    {
      id: 10,
      prokerTag: 'Splash Clash',
      question: 'Splash Clashで実施される主なアクティビティは何ですか？',
      options: [
        '科学オリンピック対策の個別相談',
        '理科室の清掃監査',
        '参加型の水遊びゲーム',
        'デジタルポスターデザイン大会',
      ],
      correctIndex: 2,
      explanation: 'Splash Clashは、生徒が参加できる楽しい水遊びゲーム企画です。',
    },
    {
      id: 11,
      prokerTag: 'Splash Clash',
      question: 'Splash Clashはいつ開催される予定ですか？',
      options: [
        '新学期の登校初日',
        '試験後アクティビティ（After Exam Activity）の期間',
        '毎週月曜朝の朝礼前',
        '期末試験期間の真っ最中',
      ],
      correctIndex: 1,
      explanation:
        'ポスターの案内通り、Splash Clashは試験後アクティビティの期間に実施されます。',
    },
    {
      id: 12,
      prokerTag: 'Splash Clash',
      question: 'Splash Clashは学校にどのような雰囲気をもたらすことを目指していますか？',
      options: [
        '連帯感を強め、生徒同士の交流を増やし、明るく楽しい学校の雰囲気をつくること',
        '校舎の防水性能を検査すること',
        '県大会の水泳選手を選抜すること',
        '毎月の修繕報告書を回収すること',
      ],
      correctIndex: 0,
      explanation:
        'Splash Clashは連帯感と交流を深め、明るく楽しい学校の雰囲気づくりを目指しています。',
    },
    {
      id: 13,
      prokerTag: 'DIVERSEとプログラム',
      question:
        'DIVERSEミッションのうち、第二の家のように安全で秩序と規律があり快適な学校を目指す柱はどれですか？',
      options: ['Diligent', 'Innovative', 'Versatile', 'Secure'],
      correctIndex: 3,
      explanation:
        'Secureは、安全で秩序正しく規律と快適さのある「第二の家」としての学校を実現する柱です。',
    },
    {
      id: 14,
      prokerTag: 'DIVERSEとプログラム',
      question:
        'DIVERSEスピリットのInnovativeはPrestasi Hubと連動し、どのような生徒を育てますか？',
      options: [
        '実績を高めるために競争力・創造性・誠実さを持つ生徒',
        '課外活動を避ける生徒',
        '衣装イベントのみに注力する生徒',
        '校内施設の維持に関与しない生徒',
      ],
      correctIndex: 0,
      explanation:
        'Innovativeは、実績を高めるために競争力・創造性・誠実さを持つ生徒を後押しします。',
    },
    {
      id: 15,
      prokerTag: 'プログラムの順番',
      question: '公式ポスターにおける第4候補の主要プログラム1番から4番の正しい順番はどれですか？',
      options: [
        '1. Ruang Kita, 2. Prestasi Hub, 3. Splash Clash, 4. Dress-Up Day',
        '1. Prestasi Hub, 2. Ruang Kita, 3. Dress-Up Day, 4. Splash Clash',
        '1. Dress-Up Day, 2. Splash Clash, 3. Prestasi Hub, 4. Ruang Kita',
        '1. Splash Clash, 2. Dress-Up Day, 3. Ruang Kita, 4. Prestasi Hub',
      ],
      correctIndex: 1,
      explanation:
        '公式ポスターの順番は、1. Prestasi Hub、2. Ruang Kita、3. Dress-Up Day、4. Splash Clash です。',
    },
  ],
};
