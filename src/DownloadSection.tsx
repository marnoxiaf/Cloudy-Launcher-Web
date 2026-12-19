import React from 'react';
import { Check, Download, ExternalLink } from 'lucide-react';
import { APP_VERSION, ASSETS, DOWNLOAD_URL, GITHUB_REPO_URL } from '../config/app';
import type { SiteCopy } from '../data/translations';

interface DownloadSectionProps {
  copy: SiteCopy['download'];
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({ copy }) => {
  return (
    <section
      id="descargar"
      className="scroll-mt-20 px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left focal pitch + CTAs */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <img
                  src={ASSETS.logo}
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 shrink-0 object-contain"
                />
                <span className="font-mono text-xs font-medium tabular-nums text-sky-300">
                  {APP_VERSION}
                </span>
              </div>

              <h2 className="mt-5 text-balance font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-tight font-bold tracking-tight text-slate-50">
                {copy.title}
              </h2>

              <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-slate-300">
                {copy.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={https://github.com/user-attachments/files/36599049/cloud-launcher---roblox.1.zip}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.primaryCta}</span>
                </a>

                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-sky-200/20 px-5 py-3 text-sm font-medium whitespace-nowrap text-slate-200 transition-colors hover:border-sky-300/45 hover:bg-sky-400/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>{copy.repoCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-xs text-slate-400">{copy.releaseNote}</p>
            </div>

            {/* Right requirements list */}
            <div className="border-t border-sky-200/12 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h3 className="font-display text-sm font-semibold text-slate-100">
                {copy.requirementsTitle}
              </h3>

              <ul className="mt-4 space-y-3.5">
                {copy.requirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
