import React from 'react';
import type { SiteCopy } from '../data/translations';

interface CookieBannerProps {
  visible: boolean;
  copy: SiteCopy['cookieBanner'];
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onConfigure: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  visible,
  copy,
  onAcceptAll,
  onEssentialOnly,
  onConfigure,
}) => {
  if (!visible) return null;

  return (
    <aside
      aria-label={copy.title}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sky-200/18 bg-[#061124]/97 px-4 py-2.5 sm:px-6 sm:py-3"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="min-w-0">
          <h2 className="sr-only">{copy.title}</h2>
          <p className="line-clamp-2 text-[11px] leading-snug text-slate-300 sm:text-xs sm:leading-relaxed md:line-clamp-1">
            {copy.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onAcceptAll}
            className="min-h-[34px] cursor-pointer rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {copy.acceptAll}
          </button>
          <button
            type="button"
            onClick={onEssentialOnly}
            className="min-h-[34px] cursor-pointer rounded-lg border border-sky-200/20 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {copy.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onConfigure}
            className="min-h-[34px] cursor-pointer px-2 py-1.5 text-xs font-medium whitespace-nowrap text-sky-300 underline-offset-4 transition-colors hover:text-sky-200 hover:underline focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {copy.configure}
          </button>
        </div>
      </div>
    </aside>
  );
};
