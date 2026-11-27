import { useState } from 'react';
import { ArrowRight, Maximize2, ImageOff, Globe } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  LocalizedPosterMeta,
  SiteTranslation,
} from '../data/translations';

interface HeroProps {
  t: SiteTranslation;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onSelectProker: (prokerId: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenPosterLightbox: (poster: LocalizedPosterMeta) => void;
}

export default function Hero({
  t,
  lang,
  onChangeLang,
  onSelectProker,
  onScrollToSection,
  onOpenPosterLightbox,
}: HeroProps) {
  const [activePosterIdx, setActivePosterIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const posters = t.poster.items;
  const activePoster = posters[activePosterIdx] ?? posters[0];

  return (
    <section id="beranda" className="pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Language Switcher Toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2F4852]">
            <Globe className="w-4 h-4 text-[#164447]" aria-hidden="true" />
            <span>{t.languageBarLabel}</span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E7ECEA] rounded-lg"
            role="group"
            aria-label={t.languageBarLabel}
          >
            {LANGUAGE_OPTIONS.map((option) => (
              <button
                key={option.code}
                type="button"
                onClick={() => onChangeLang(option.code)}
                aria-pressed={lang === option.code}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === option.code
                    ? 'bg-[#102D3A] text-[#CBEB5B]'
                    : 'text-[#2F4852] hover:text-[#102D3A]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Campaign Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#102D3A] text-white rounded-2xl p-6 sm:p-10 lg:p-12 border border-[#102D3A]">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#CBEB5B] tracking-wide">
                {t.hero.kicker}
              </p>

              <h1
                className="mt-4 font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#D5E3E6] leading-relaxed max-w-2xl">
                {t.visiMisi.visiText}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onScrollToSection('proker')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#CBEB5B] text-[#0E292E] font-semibold text-sm sm:text-base hover:bg-[#d8f377] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CBEB5B]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('visi-misi')}
                className="inline-flex items-center px-5 py-3 rounded-lg border border-white/25 text-white font-medium text-sm sm:text-base hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Column: Official Campaign Poster Switcher */}
          <div className="lg:col-span-5 flex flex-col bg-white rounded-2xl p-4 sm:p-5 border border-[#10232A]/12">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-1 p-1 bg-[#EDF2F0] rounded-lg">
                {posters.map((poster, index) => (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setActivePosterIdx(index)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePosterIdx === index
                        ? 'bg-[#102D3A] text-white'
                        : 'text-[#2F4852] hover:text-[#102D3A]'
                    }`}
                  >
                    {index === 0 ? t.hero.tabPosterVisi : t.hero.tabPosterProker}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenPosterLightbox(activePoster)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#102D3A] rounded-lg border border-[#10232A]/15 hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={`${t.hero.zoomAriaPrefix} ${activePoster.title}`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t.hero.zoomBtn}</span>
              </button>
            </div>

            <div className="relative flex-1 min-h-[340px] lg:min-h-0 rounded-xl overflow-hidden bg-[#102D3A]/5 border border-[#10232A]/10">
              {imgFailed[activePoster.id] ? (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#164447] to-[#102D3A] text-white">
                  <ImageOff className="w-8 h-8 text-[#CBEB5B] mb-3" />
                  <p className="font-display font-bold text-lg">{activePoster.title}</p>
                  <p className="text-sm text-white/75 mt-1 max-w-xs">{activePoster.subtitle}</p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenPosterLightbox(activePoster)}
                  className="w-full h-full block group cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D3A]"
                  aria-label={`${t.hero.zoomAriaPrefix} ${activePoster.title}`}
                >
                  <img
                    src={activePoster.imageSrc}
                    alt={activePoster.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [activePoster.id]: true }))
                    }
                    className="w-full h-full max-h-[470px] lg:max-h-none object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </button>
              )}
            </div>

            <p className="mt-3 text-xs text-[#4A616A] leading-relaxed">
              {activePoster.title} · {t.hero.zoomHint}
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Proker Quick-Jump Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.proker.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectProker(item.id);
                onScrollToSection('proker');
              }}
              className="group text-left bg-white hover:bg-[#102D3A] text-[#10232A] hover:text-white rounded-xl p-5 border border-[#10232A]/12 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D3A]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#4A616A] group-hover:text-[#CBEB5B]">
                  {item.number}
                </span>
                <span className="text-xs font-medium text-[#4A616A] group-hover:text-white/75">
                  {item.categoryLabel}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold tracking-tight">
                {item.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4A616A] group-hover:text-[#D5E3E6] line-clamp-2">
                {item.shortTagline}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
