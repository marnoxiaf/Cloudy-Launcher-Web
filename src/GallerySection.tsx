import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ASSETS } from '../config/app';
import type { SiteCopy } from '../data/translations';
import type { Language } from '../utils/preferences';
import { FastFlagsPreview } from './FastFlagsPreview';
import { LoginPreview } from './LoginPreview';

interface GallerySectionProps {
  copy: SiteCopy['gallery'];
  fastFlagsCopy: SiteCopy['fastFlagsPreview'];
  loginCopy: SiteCopy['loginPreview'];
  lang: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  copy,
  fastFlagsCopy,
  loginCopy,
  lang,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % copy.items.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + copy.items.length) % copy.items.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, copy.items.length]);

  const activeItem = activeIndex !== null ? copy.items[activeIndex] : null;

  const renderThumbnail = (id: 'home' | 'discover' | 'fastflags' | 'login') => {
    if (id === 'home') {
      return (
        <img
          src={ASSETS.screenshotHome}
          alt="Pantalla de inicio de Cloudy Launcher"
          referrerPolicy="no-referrer"
          className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      );
    }
    if (id === 'discover') {
      return (
        <img
          src={ASSETS.screenshotDiscover}
          alt="Pantalla Descubrir juegos de moda de Cloudy Launcher"
          referrerPolicy="no-referrer"
          className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      );
    }
    if (id === 'fastflags') {
      return <FastFlagsPreview copy={fastFlagsCopy} lang={lang} interactive={false} />;
    }
    return <LoginPreview copy={loginCopy} interactive={false} />;
  };

  return (
    <section
      id="capturas"
      className="scroll-mt-20 px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-balance font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-slate-50">
            {copy.title}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-300">
            {copy.subtitle}
          </p>
        </div>

        {/* Clean 2x2 grid for Inicio, Juegos/Discover, FastFlags, Login */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {copy.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group glass-panel glass-panel-hover flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <div className="relative w-full overflow-hidden border-b border-sky-200/12 bg-[#06101f]">
                {renderThumbnail(item.id)}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-sky-300/90">
                      <span>{item.kindLabel}</span>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060f]/92 p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-sky-200/20 bg-[#081529] p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sky-200/12 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-sky-300/90">
                  <span>{activeItem.kindLabel}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-400">
                    {activeIndex + 1}/{copy.items.length}
                  </span>
                </div>
                <h3
                  id="gallery-modal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-50"
                >
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={copy.closeModal}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-sky-200/15 text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              {activeItem.id === 'home' && (
                <img
                  src={ASSETS.screenshotHome}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="block w-full rounded-xl border border-sky-200/12 object-cover"
                />
              )}
              {activeItem.id === 'discover' && (
                <img
                  src={ASSETS.screenshotDiscover}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="block w-full rounded-xl border border-sky-200/12 object-cover"
                />
              )}
              {activeItem.id === 'fastflags' && (
                <FastFlagsPreview copy={fastFlagsCopy} lang={lang} interactive />
              )}
              {activeItem.id === 'login' && (
                <LoginPreview copy={loginCopy} interactive />
              )}
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-sky-200/12 pt-4 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                {activeItem.description}
              </p>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + copy.items.length) % copy.items.length
                    )
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-sky-200/15 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.previous}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % copy.items.length)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-sky-200/15 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <span>{copy.next}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
