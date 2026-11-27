import { useEffect, useState } from 'react';
import { Check, ThumbsUp, ArrowRight } from 'lucide-react';
import { LocalizedProkerItem, SiteTranslation } from '../data/translations';

interface ProkerSectionProps {
  t: SiteTranslation;
  activeProkerId: string;
  onSelectProker: (id: string) => void;
  onGoToAspirasi: (topic: string) => void;
}

type CategoryFilter = 'all' | 'prestasi' | 'lingkungan' | 'kreativitas';

const VOTES_STORAGE_KEY = 'paslon4_proker_votes_v1';

export default function ProkerSection({
  t,
  activeProkerId,
  onSelectProker,
  onGoToAspirasi,
}: ProkerSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [votedIds, setVotedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(VOTES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(votedIds));
    } catch {
      // Ignore storage errors
    }
  }, [votedIds]);

  const filterOptions: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t.proker.filters.all },
    { id: 'prestasi', label: t.proker.filters.prestasi },
    { id: 'lingkungan', label: t.proker.filters.lingkungan },
    { id: 'kreativitas', label: t.proker.filters.kreativitas },
  ];

  const items = t.proker.items;
  const filteredProkers =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const selectedProker: LocalizedProkerItem =
    items.find((item) => item.id === activeProkerId) ?? items[0];

  const toggleVote = (id: string) => {
    setVotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="proker" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#164447]">
              {t.proker.kicker}
            </p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {t.proker.heading}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E7ECEA] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label={t.proker.heading}
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.id
                    ? 'bg-[#102D3A] text-white'
                    : 'text-[#2F4852] hover:text-[#102D3A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Interactive Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Proker List Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProkers.map((item) => {
              const isSelected = item.id === selectedProker.id;
              const isVoted = votedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 border transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#102D3A] text-white border-[#102D3A]'
                      : 'bg-white text-[#10232A] border-[#10232A]/12 hover:border-[#102D3A]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center justify-center font-mono tabular-nums text-xs font-bold px-2.5 py-1 rounded-md"
                        style={{
                          backgroundColor: item.accentHex,
                          color: item.accentTextHex,
                        }}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isSelected ? 'text-[#CBEB5B]' : 'text-[#4A616A]'
                        }`}
                      >
                        {item.categoryLabel}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-display text-xl sm:text-2xl font-extrabold tracking-tight ${
                        isSelected ? 'text-white' : 'text-[#102D3A]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isSelected ? 'text-[#D5E3E6]' : 'text-[#394F57]'
                      }`}
                    >
                      {item.description}
                    </p>

                    {item.subEvents && item.subEvents.length > 0 && (
                      <div
                        className={`mt-4 pt-3 border-t text-xs ${
                          isSelected
                            ? 'border-white/15 text-[#CBEB5B]'
                            : 'border-[#10232A]/10 text-[#164447]'
                        }`}
                      >
                        <span className="font-semibold">{t.proker.subAgendaLabel}</span>
                        <span>{item.subEvents.join(' · ')}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-current/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProker(item.id)}
                      className={`text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'text-[#CBEB5B]'
                          : 'text-[#102D3A] hover:underline underline-offset-4'
                      }`}
                    >
                      <span>{isSelected ? t.proker.viewingBtn : t.proker.viewPlanBtn}</span>
                      {!isSelected && <ArrowRight className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleVote(item.id)}
                      aria-pressed={isVoted}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isVoted
                          ? 'bg-[#CBEB5B] text-[#0E292E]'
                          : isSelected
                          ? 'bg-white/10 text-white hover:bg-white/20'
                          : 'bg-[#EDF2F0] text-[#102D3A] hover:bg-[#dfe7e4]'
                      }`}
                    >
                      {isVoted ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.proker.supportedBtn}</span>
                        </>
                      ) : (
                        <>
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{t.proker.supportBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Selected Program Detail Panel */}
          <aside className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#10232A]/12 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono tabular-nums text-xs font-semibold text-[#4A616A]">
                {t.proker.focusPrefix} {selectedProker.number}
              </span>
              <span className="text-xs font-medium text-[#164447]">
                {selectedProker.scheduleLabel}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102D3A]">
              {selectedProker.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#394F57] leading-relaxed">
              {selectedProker.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#10232A]/10">
              <h4 className="text-xs font-semibold tracking-wider text-[#164447]">
                {t.proker.keyPointsHeading}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProker.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#10232A]"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: '#164447' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProker.subEvents && selectedProker.subEvents.length > 0 && (
              <div className={`mt-6 rounded-xl p-4 ${selectedProker.surfaceTintClass}`}>
                <p className="text-xs font-semibold text-[#102D3A]">
                  {t.proker.subProgramPrefix} {selectedProker.title}
                </p>
                <div className="mt-2 space-y-1 text-sm font-semibold text-[#102D3A]">
                  {selectedProker.subEvents.map((sub, idx) => (
                    <p key={sub}>
                      <span className="font-mono tabular-nums text-xs mr-2 text-[#4A616A]">
                        0{idx + 1}.
                      </span>
                      {sub}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-[#10232A]/10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onGoToAspirasi(selectedProker.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#102D3A] text-[#CBEB5B] font-semibold text-sm hover:bg-[#164447] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {t.proker.feedbackCtaPrefix} {selectedProker.title}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
