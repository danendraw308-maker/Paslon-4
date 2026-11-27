import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteTranslation } from '../data/translations';

interface VisiMisiSectionProps {
  t: SiteTranslation;
  onJumpToProker: (prokerId: string) => void;
}

export default function VisiMisiSection({ t, onJumpToProker }: VisiMisiSectionProps) {
  const pillars = t.visiMisi.pillars;
  const [selectedMisiId, setSelectedMisiId] = useState<string>(pillars[0].id);

  const selectedMisi =
    pillars.find((item) => item.id === selectedMisiId) ?? pillars[0];

  const linkedProkers = t.proker.items.filter((proker) =>
    selectedMisi.relatedProkerIds.includes(proker.id)
  );

  return (
    <section id="visi-misi" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#164447]">
            {t.visiMisi.kicker}
          </p>
          <h2
            className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            {t.visiMisi.heading}
          </h2>
        </div>

        {/* Visi Feature Block */}
        <div className="mt-8 bg-[#CBEB5B] text-[#0E292E] rounded-2xl p-6 sm:p-10 border border-[#10232A]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-[#102D3A]/75">
                {t.visiMisi.visiTag}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E292E]">
                {t.visiMisi.visiHeading}
              </h3>
            </div>
            <div className="lg:col-span-9">
              <p className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-bold leading-snug text-[#0E292E]">
                “{t.visiMisi.visiText}”
              </p>
            </div>
          </div>
        </div>

        {/* Misi DIVERSE Block */}
        <div className="mt-6 bg-[#102D3A] text-white rounded-2xl p-6 sm:p-10 border border-[#102D3A]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#CBEB5B]">
                {t.visiMisi.misiTag}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {t.visiMisi.misiHeading}
              </h3>
              <p className="mt-3 text-base text-[#D5E3E6] leading-relaxed">
                {t.visiMisi.misiHeadline}
              </p>

              {/* Interactive connection to Program Kerja */}
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs font-semibold text-[#CBEB5B]">
                  {t.visiMisi.relatedProkerHeading} {selectedMisi.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {linkedProkers.map((proker) => (
                    <button
                      key={proker.id}
                      type="button"
                      onClick={() => onJumpToProker(proker.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#CBEB5B] text-white hover:text-[#0E292E] text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="font-mono tabular-nums">{proker.number}</span>
                      <span>{proker.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 5 Pillars of DIVERSE */}
            <div className="lg:col-span-7 space-y-3">
              {pillars.map((misi) => {
                const isSelected = misi.id === selectedMisi.id;
                return (
                  <button
                    key={misi.id}
                    type="button"
                    onClick={() => setSelectedMisiId(misi.id)}
                    className={`w-full text-left rounded-xl p-4 sm:p-5 border transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#174252] border-[#CBEB5B]/70'
                        : 'bg-[#0C232D] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-display text-xl sm:text-2xl font-extrabold w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#CBEB5B] text-[#0E292E]'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {misi.letter}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-lg font-bold text-white">
                          {misi.title}
                        </h4>
                        <p className="mt-1 text-sm sm:text-base text-[#D5E3E6] leading-relaxed">
                          {misi.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
