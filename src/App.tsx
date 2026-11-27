import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisiMisiSection from './components/VisiMisiSection';
import ProkerSection from './components/ProkerSection';
import QuizSection from './components/QuizSection';
import LyricGameSection from './components/LyricGameSection';
import PosterGallery from './components/PosterGallery';
import AspirasiSection from './components/AspirasiSection';
import Footer from './components/Footer';
import {
  LanguageCode,
  LocalizedPosterMeta,
  TRANSLATIONS,
} from './data/translations';

const LANG_STORAGE_KEY = 'paslon4_lang_v1';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
      if (saved && saved in TRANSLATIONS) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'id';
  });

  const t = TRANSLATIONS[lang];

  const [activeProkerId, setActiveProkerId] = useState<string>(t.proker.items[0].id);
  const [aspirasiTopic, setAspirasiTopic] = useState<string>(t.proker.items[0].title);
  const [lightboxPoster, setLightboxPoster] = useState<LocalizedPosterMeta | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.pageTitle]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToProker = useCallback(
    (prokerId: string) => {
      setActiveProkerId(prokerId);
      scrollToSection('proker');
    },
    [scrollToSection]
  );

  const handleGoToAspirasi = useCallback(
    (topic: string) => {
      setAspirasiTopic(topic);
      scrollToSection('aspirasi');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#10232A]">
      <Navbar t={t} onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          t={t}
          lang={lang}
          onChangeLang={setLang}
          onSelectProker={setActiveProkerId}
          onScrollToSection={scrollToSection}
          onOpenPosterLightbox={setLightboxPoster}
        />

        <VisiMisiSection t={t} onJumpToProker={handleJumpToProker} />

        <ProkerSection
          t={t}
          activeProkerId={activeProkerId}
          onSelectProker={setActiveProkerId}
          onGoToAspirasi={handleGoToAspirasi}
        />

        <QuizSection t={t} lang={lang} />

        <LyricGameSection lang={lang} />

        <PosterGallery
          t={t}
          activeLightboxPoster={lightboxPoster}
          onOpenLightbox={setLightboxPoster}
          onCloseLightbox={() => setLightboxPoster(null)}
        />

        <AspirasiSection t={t} lang={lang} defaultTopic={aspirasiTopic} />
      </main>

      <Footer
        t={t}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={scrollToSection}
      />
    </div>
  );
}
