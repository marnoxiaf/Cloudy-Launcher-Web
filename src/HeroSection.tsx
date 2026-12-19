import React from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { ASSETS, DOWNLOAD_URL } from '../config/app';
import type { SiteCopy } from '../data/translations';

interface HeroSectionProps {
  copy: SiteCopy['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ copy }) => {
  return (
    <section
      id="inicio"
      className="relative px-5 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered typographic focal stack */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-slate-300">
            <span className="font-mono tabular-nums text-sky-300">{copy.metaVersion}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{copy.metaOs}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{copy.metaLang}</span>
          </div>

          <h1 className="text-balance font-display text-[clamp(2.1rem,4.4vw,3.55rem)] leading-[1.08] font-bold tracking-tight text-slate-50">
            {copy.titlePrefix}
            <em className="font-semibold italic text-sky-400">{copy.titleAccent}</em>
            {copy.titleSuffix}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:text-[16.5px]">
            {copy.subtitle}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:w-auto"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.primaryCta}</span>
            </a>

            <a
              href="#capturas"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-sky-200/20 bg-slate-900/50 px-6 py-3 text-sm font-medium whitespace-nowrap text-slate-100 transition-colors hover:border-sky-300/45 hover:bg-sky-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:w-auto"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hero visual anchor: real Cloudy Launcher Home screenshot */}
        <figure className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="overflow-hidden rounded-2xl border border-sky-200/18 bg-[#071326] shadow-[0_28px_80px_-24px_rgba(2,10,24,0.85)]">
            <img
              src={ASSETS.screenshotHome}
              alt="Captura principal de Cloudy Launcher mostrando la pantalla Inicio con acceso directo a Roblox, unión por Place ID y juegos recomendados"
              referrerPolicy="no-referrer"
              className="block aspect-[16/10] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-slate-400">
            {copy.previewLabel}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
