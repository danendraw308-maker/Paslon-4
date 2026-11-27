import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { LanguageCode, SiteTranslation } from '../data/translations';

interface AspirationEntry {
  id: string;
  nama: string;
  kelas: string;
  topik: string;
  pesan: string;
  createdAt: string;
}

interface AspirasiSectionProps {
  t: SiteTranslation;
  lang: LanguageCode;
  defaultTopic: string;
}

const STORAGE_KEY = 'paslon4_aspirasi_entries_v1';

const LOCALE_MAP: Record<LanguageCode, string> = {
  id: 'id-ID',
  en: 'en-US',
  fr: 'fr-FR',
  ko: 'ko-KR',
  ja: 'ja-JP',
};

export default function AspirasiSection({ t, lang, defaultTopic }: AspirasiSectionProps) {
  const topicOptions = [
    ...t.proker.items.map((item) => item.title),
    t.aspirasi.generalTopicOption,
  ];

  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [topik, setTopik] = useState(defaultTopic || topicOptions[0]);
  const [pesan, setPesan] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const [entries, setEntries] = useState<AspirationEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AspirationEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (defaultTopic) {
      setTopik(defaultTopic);
    }
  }, [defaultTopic]);

  useEffect(() => {
    setErrorMsg('');
    if (!topicOptions.includes(topik)) {
      setTopik(topicOptions[0]);
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedSuccess(false);

    const trimmedNama = nama.trim();
    const trimmedKelas = kelas.trim();
    const trimmedPesan = pesan.trim();

    if (trimmedNama.length < 2) {
      setErrorMsg(t.aspirasi.errName);
      return;
    }
    if (!trimmedKelas) {
      setErrorMsg(t.aspirasi.errClass);
      return;
    }
    if (trimmedPesan.length < 10) {
      setErrorMsg(t.aspirasi.errMessage);
      return;
    }

    const newEntry: AspirationEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nama: trimmedNama,
      kelas: trimmedKelas,
      topik,
      pesan: trimmedPesan,
      createdAt: new Date().toLocaleDateString(LOCALE_MAP[lang], {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setNama('');
    setKelas('');
    setPesan('');
    setErrorMsg('');
    setSubmittedSuccess(true);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="aspirasi" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[#10232A]/12">
            <p className="text-xs font-semibold tracking-wider text-[#164447]">
              {t.aspirasi.kicker}
            </p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
            >
              {t.aspirasi.heading}
            </h2>
            <p className="mt-2 text-sm text-[#4A616A] leading-relaxed">
              {t.aspirasi.subheading}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="aspirasi-nama"
                    className="block text-xs font-semibold text-[#102D3A] mb-1.5"
                  >
                    {t.aspirasi.nameLabel}
                  </label>
                  <input
                    id="aspirasi-nama"
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder={t.aspirasi.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#10232A]/20 bg-[#F9FBFA] text-sm text-[#10232A] placeholder:text-[#7A8D94] focus:outline-none focus:border-[#102D3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="aspirasi-kelas"
                    className="block text-xs font-semibold text-[#102D3A] mb-1.5"
                  >
                    {t.aspirasi.classLabel}
                  </label>
                  <input
                    id="aspirasi-kelas"
                    type="text"
                    value={kelas}
                    onChange={(e) => setKelas(e.target.value)}
                    placeholder={t.aspirasi.classPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#10232A]/20 bg-[#F9FBFA] text-sm text-[#10232A] placeholder:text-[#7A8D94] focus:outline-none focus:border-[#102D3A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="aspirasi-topik"
                  className="block text-xs font-semibold text-[#102D3A] mb-1.5"
                >
                  {t.aspirasi.topicLabel}
                </label>
                <select
                  id="aspirasi-topik"
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#10232A]/20 bg-[#F9FBFA] text-sm text-[#102D3A] focus:outline-none focus:border-[#102D3A]"
                >
                  {topicOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="aspirasi-pesan"
                  className="block text-xs font-semibold text-[#102D3A] mb-1.5"
                >
                  {t.aspirasi.messageLabel}
                </label>
                <textarea
                  id="aspirasi-pesan"
                  rows={4}
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  placeholder={t.aspirasi.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#10232A]/20 bg-[#F9FBFA] text-sm text-[#10232A] placeholder:text-[#7A8D94] focus:outline-none focus:border-[#102D3A]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#B42318]">
                  {errorMsg}
                </p>
              )}

              {submittedSuccess && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg bg-[#E7F4E8] px-3.5 py-2.5 text-xs font-semibold text-[#0E2E26]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t.aspirasi.successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#102D3A] text-[#CBEB5B] font-semibold text-sm hover:bg-[#164447] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {t.aspirasi.submitBtn}
              </button>
            </form>
          </div>

          {/* Right Column: Recorded Aspirations List */}
          <div className="lg:col-span-6 bg-[#102D3A] text-white rounded-2xl p-6 sm:p-8 border border-[#102D3A]">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {t.aspirasi.listTitle}
                </h3>
                <p className="text-xs text-[#D5E3E6] mt-0.5">{t.aspirasi.listSubtitle}</p>
              </div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#CBEB5B]">
                {entries.length} {t.aspirasi.entryCountUnit}
              </span>
            </div>

            {entries.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-lg font-bold text-white">
                  {t.aspirasi.emptyTitle}
                </p>
                <p className="mt-2 text-sm text-[#D5E3E6] max-w-sm mx-auto">
                  {t.aspirasi.emptyDesc}
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-xl p-4 bg-[#0C232D] border border-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs text-[#CBEB5B] font-medium">
                        <span>{entry.topik}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className="text-[#D5E3E6]">{entry.createdAt}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(entry.id)}
                        aria-label={`${t.aspirasi.deleteAriaPrefix} ${entry.nama}`}
                        className="text-white/50 hover:text-white transition-colors p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="mt-2 text-sm text-white leading-relaxed">{entry.pesan}</p>

                    <p className="mt-2 text-xs text-[#9BB4BC]">
                      {entry.nama} · {entry.kelas}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
