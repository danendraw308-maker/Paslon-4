import { useEffect, useState } from 'react';
import { Check, Heart } from 'lucide-react';
import { LANGUAGE_OPTIONS, LanguageCode, SiteTranslation } from '../data/translations';

interface FooterProps {
  t: SiteTranslation;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onNavigate: (sectionId: string) => void;
}

const SUPPORT_STORAGE_KEY = 'paslon4_chaya_lens_supported_v1';

const SUPPORT_BTN_LABEL: Record<LanguageCode, { idle: string; active: string }> = {
  id: { idle: 'Dukung Chaya & Lens', active: 'Sudah Mendukung Paslon 4' },
  en: { idle: 'Support Chaya & Lens', active: 'Supporting Paslon 4' },
  fr: { idle: 'Soutenir Chaya & Lens', active: 'Vous soutenez Paslon 4' },
  ko: { idle: 'Chaya & Lens 응원하기', active: '후보 4번 응원 완료' },
  ja: { idle: 'Chaya & Lensを応援する', active: '第4候補を応援中' },
};

const CLOSING_CALLOUTS: Record<
  LanguageCode,
  { langLabel: string; text: string; englishTranslation?: string }
> = {
  id: {
    langLabel: 'Bahasa Indonesia',
    text: 'Paslon 4 = Chaya and Lens — Ayo dukung paslon kami!',
    englishTranslation: "Candidate Pair 4 = Chaya and Lens — Let's support our team!",
  },
  en: {
    langLabel: 'English',
    text: "Candidate Pair 4 = Chaya and Lens — Let's support our team!",
  },
  fr: {
    langLabel: 'Français',
    text: 'Binôme 4 = Chaya et Lens — Soutenons notre binôme !',
    englishTranslation: "Candidate Pair 4 = Chaya and Lens — Let's support our team!",
  },
  ko: {
    langLabel: '한국어',
    text: '후보 4번 = Chaya와 Lens — 우리 후보를 응원해 주세요!',
    englishTranslation: "Candidate Pair 4 = Chaya and Lens — Let's support our team!",
  },
  ja: {
    langLabel: '日本語',
    text: '第4候補 = Chaya & Lens — 私たちのペアを応援しよう！',
    englishTranslation: "Candidate Pair 4 = Chaya and Lens — Let's support our team!",
  },
};

export default function Footer({ t, lang, onChangeLang, onNavigate }: FooterProps) {
  const [supported, setSupported] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SUPPORT_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SUPPORT_STORAGE_KEY, String(supported));
    } catch {
      // Ignore storage errors
    }
  }, [supported]);

  const btnText = SUPPORT_BTN_LABEL[lang] ?? SUPPORT_BTN_LABEL.id;
  const activeCallout = CLOSING_CALLOUTS[lang] ?? CLOSING_CALLOUTS.id;

  return (
    <footer className="border-t border-[#10232A]/12 bg-white">
      {/* Closing Campaign Callout in 5 Languages */}
      <div className="bg-[#102D3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#CBEB5B]">
                PASLON 4 · Chances4 life · #Chance
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {activeCallout.text}
              </h2>
              {activeCallout.englishTranslation && (
                <p className="mt-2 text-sm text-[#D5E3E6]">
                  English: “{activeCallout.englishTranslation}”
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSupported((prev) => !prev)}
              aria-pressed={supported}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                supported
                  ? 'bg-[#73BC7B] text-[#0E292E]'
                  : 'bg-[#CBEB5B] text-[#0E292E] hover:bg-[#d8f377]'
              }`}
            >
              {supported ? (
                <Check className="w-4 h-4" />
              ) : (
                <Heart className="w-4 h-4" />
              )}
              <span>{supported ? btnText.active : btnText.idle}</span>
            </button>
          </div>

          {/* 5-Language Closing Invitation Cards */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {LANGUAGE_OPTIONS.map((opt) => {
              const item = CLOSING_CALLOUTS[opt.code];
              const isCurrent = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`text-left rounded-xl p-4 border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-[#174252] border-[#CBEB5B]/70'
                      : 'bg-[#0C232D] border-white/10 hover:border-white/30'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        isCurrent ? 'text-[#CBEB5B]' : 'text-[#9BB4BC]'
                      }`}
                    >
                      {item.langLabel}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-white leading-snug">
                      {item.text}
                    </p>
                  </div>
                  {item.englishTranslation && (
                    <p className="mt-2 pt-2 border-t border-white/10 text-[11px] text-[#D5E3E6] leading-relaxed">
                      EN: {item.englishTranslation}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quiet Footer Links & Language Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-[#102D3A]">
              PASLON 4 · Chances4 life · Chaya &amp; Lens
            </p>
            <p className="mt-1 text-xs text-[#4A616A]">{t.footer.tagline}</p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#2F4852]"
            aria-label="Navigasi Footer"
          >
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.beranda}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('visi-misi')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.visiMisi}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('proker')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.proker}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.quiz}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.games}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('poster')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.poster}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('aspirasi')}
              className="hover:text-[#102D3A] cursor-pointer whitespace-nowrap"
            >
              {t.nav.cta}
            </button>
          </nav>
        </div>

        <div className="pt-5 border-t border-[#10232A]/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#4A616A]">{t.languageBarLabel}</span>
          <div className="flex flex-wrap items-center gap-2">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === opt.code
                    ? 'bg-[#102D3A] text-[#CBEB5B]'
                    : 'text-[#4A616A] hover:text-[#102D3A] hover:bg-[#EDF2F0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
