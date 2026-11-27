import { useEffect, useState } from 'react';
import { Maximize2, X, ImageOff } from 'lucide-react';
import { LocalizedPosterMeta, SiteTranslation } from '../data/translations';

interface PosterGalleryProps {
  t: SiteTranslation;
  activeLightboxPoster: LocalizedPosterMeta | null;
  onOpenLightbox: (poster: LocalizedPosterMeta) => void;
  onCloseLightbox: () => void;
}

export default function PosterGallery({
  t,
  activeLightboxPoster,
  onOpenLightbox,
  onCloseLightbox,
}: PosterGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeLightboxPoster) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxPoster, onCloseLightbox]);

  return (
    <section id="poster" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#164447]">
            {t.poster.kicker}
          </p>
          <h2
            className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            {t.poster.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#4A616A]">{t.poster.subheading}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.poster.items.map((poster) => (
            <div
              key={poster.id}
              className="bg-white rounded-2xl p-5 border border-[#10232A]/12 flex flex-col"
            >
              <div className="relative rounded-xl overflow-hidden bg-[#EDF2F0] border border-[#10232A]/10 aspect-[3/4]">
                {failedImages[poster.id] ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#164447] to-[#102D3A] text-white">
                    <ImageOff className="w-8 h-8 text-[#CBEB5B] mb-2" />
                    <p className="font-display font-bold">{poster.title}</p>
                    <p className="text-xs text-white/75 mt-1">{poster.subtitle}</p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(poster)}
                    className="w-full h-full block group cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D3A]"
                    aria-label={`${t.hero.zoomAriaPrefix} ${poster.title}`}
                  >
                    <img
                      src={poster.imageSrc}
                      alt={poster.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [poster.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                )}
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#102D3A]">
                    {poster.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#4A616A]">{poster.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(poster)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#10232A]/15 text-xs font-semibold text-[#102D3A] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.poster.viewFullBtn}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxPoster && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1B22]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPoster.title}
          onClick={onCloseLightbox}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl p-4 sm:p-6 border border-[#10232A]/20 max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#10232A]/10">
              <div>
                <h3 className="font-display text-lg font-bold text-[#102D3A]">
                  {activeLightboxPoster.title}
                </h3>
                <p className="text-xs text-[#4A616A]">{activeLightboxPoster.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onCloseLightbox}
                aria-label={t.poster.closeLabel}
                className="w-10 h-10 rounded-lg border border-[#10232A]/15 flex items-center justify-center text-[#102D3A] hover:bg-[#EDF2F0] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 overflow-y-auto rounded-xl bg-[#EDF2F0] flex items-center justify-center">
              <img
                src={activeLightboxPoster.imageSrc}
                alt={activeLightboxPoster.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[74vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
