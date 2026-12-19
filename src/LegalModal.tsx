import React, { useEffect, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import type { SiteCopy } from '../data/translations';
import type { CookiePreferences, LegalDocId } from '../utils/preferences';

interface LegalModalProps {
  activeDoc: LegalDocId | null;
  onSelectDoc: (doc: LegalDocId) => void;
  onClose: () => void;
  copy: SiteCopy['legalModal'];
  cookiePrefs: CookiePreferences;
  onSaveCookiePrefs: (allowPreferences: boolean) => void;
}

const DOC_ORDER: LegalDocId[] = ['privacy', 'cookies', 'terms'];

export const LegalModal: React.FC<LegalModalProps> = ({
  activeDoc,
  onSelectDoc,
  onClose,
  copy,
  cookiePrefs,
  onSaveCookiePrefs,
}) => {
  const [allowOptional, setAllowOptional] = useState(cookiePrefs.preferences);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    setAllowOptional(cookiePrefs.preferences);
    setJustSaved(false);
  }, [cookiePrefs.preferences, activeDoc]);

  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = copy.docs[activeDoc];

  const handleSave = () => {
    onSaveCookiePrefs(allowOptional);
    setJustSaved(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060f]/92 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-sky-200/20 bg-[#081529] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header + Tabs */}
        <div className="border-b border-sky-200/12 px-5 pt-5 pb-4 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="legal-modal-title"
                className="font-display text-xl font-bold text-slate-50"
              >
                {doc.title}
              </h2>
              <p className="mt-1 text-xs text-slate-400">{copy.updatedLabel}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-sky-200/15 text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mt-4 inline-flex items-center gap-1 rounded-lg bg-[#050d1a] p-1"
            role="tablist"
          >
            {DOC_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeDoc === id}
                onClick={() => onSelectDoc(id)}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                  activeDoc === id
                    ? 'bg-sky-400 text-[#04101f]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {copy.tabs[id]}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-6 text-slate-300 sm:px-7">
          <p className="text-sm leading-relaxed text-slate-200">{doc.subtitle}</p>

          <div className="mt-6 space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h3 className="font-display text-base font-semibold text-slate-50">
                  {section.heading}
                </h3>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-slate-300">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Cookie Preferences panel */}
          {activeDoc === 'cookies' && (
            <div className="mt-8 border-t border-sky-200/12 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-slate-50">
                  {copy.prefsTitle}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-4 rounded-xl border border-sky-200/12 bg-[#0b1c33]/75 p-4">
                  <div>
                    <div className="text-sm font-medium text-slate-50">
                      {copy.essentialName}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {copy.essentialDesc}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-sky-300">
                    {copy.essentialStatus}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-sky-200/12 bg-[#0b1c33]/75 p-4">
                  <div>
                    <div className="text-sm font-medium text-slate-50">
                      {copy.optionalName}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {copy.optionalDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={allowOptional}
                    aria-label={copy.optionalName}
                    onClick={() => {
                      setAllowOptional((prev) => !prev);
                      setJustSaved(false);
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                      allowOptional ? 'bg-sky-400' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        allowOptional ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-sky-400 px-5 py-2 text-xs font-semibold text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                >
                  {justSaved && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{justSaved ? copy.savedNotice : copy.savePrefs}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
