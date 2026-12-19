import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { APP_NAME, ASSETS, GITHUB_REPO_URL } from '../config/app';
import type { SiteCopy } from '../data/translations';
import type { Language, LegalDocId } from '../utils/preferences';

interface FooterProps {
  copy: SiteCopy['footer'];
  lang: Language;
  onChangeLang: (next: Language) => void;
  onOpenLegal: (doc: LegalDocId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  copy,
  lang,
  onChangeLang,
  onOpenLegal,
}) => {
  return (
    <footer className="border-t border-sky-200/10 bg-[#040914]/92 px-5 pt-12 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logo}
                alt="Cloudy Launcher"
                width={26}
                height={26}
                referrerPolicy="no-referrer"
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span className="font-display text-base font-bold text-slate-50">
                {APP_NAME}
              </span>
            </div>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              {copy.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                <span>{copy.githubLink}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              {/* Bilingual ES/EN switcher */}
              <div
                className="inline-flex items-center gap-1 rounded-lg border border-sky-200/15 bg-[#091629] p-1"
                role="group"
                aria-label={copy.langLabel}
              >
                <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onChangeLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    lang === 'es'
                      ? 'bg-sky-400 text-[#04101f]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  ES
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    lang === 'en'
                      ? 'bg-sky-400 text-[#04101f]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          {/* Legal links */}
          <div className="md:col-span-7 md:flex md:justify-end">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-100">
                {copy.legalHeading}
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-400 sm:flex sm:flex-wrap sm:gap-x-6">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="cursor-pointer transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    {copy.privacyLink}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('cookies')}
                    className="cursor-pointer transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    {copy.cookiesLink}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="cursor-pointer transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    {copy.termsLink}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('cookies')}
                    className="cursor-pointer transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    {copy.cookiePrefsLink}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-sky-200/10 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-400">
            {copy.disclaimer}
          </p>
          <p className="mt-3 text-xs text-slate-500">{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
