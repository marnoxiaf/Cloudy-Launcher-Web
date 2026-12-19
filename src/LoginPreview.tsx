import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { APP_NAME, APP_VERSION, ASSETS } from '../config/app';
import type { SiteCopy } from '../data/translations';
import { validatePlaceId } from '../utils/preferences';

interface LoginPreviewProps {
  copy: SiteCopy['loginPreview'];
  interactive?: boolean;
}

export const LoginPreview: React.FC<LoginPreviewProps> = ({ copy, interactive = false }) => {
  const [value, setValue] = useState('2753915549');
  const [status, setStatus] = useState<'idle' | 'valid' | 'invalid' | 'guest'>('idle');
  const [resolvedId, setResolvedId] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const check = validatePlaceId(value);
    if (!check.valid) {
      setStatus('invalid');
      setResolvedId('');
      return;
    }
    setStatus('valid');
    setResolvedId(check.normalized);
  };

  if (!interactive) {
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#040914] via-[#07162b] to-[#0b1f3b] p-4 select-none">
        {/* Background cloud silhouettes */}
        <svg
          viewBox="0 0 240 100"
          className="pointer-events-none absolute top-[12%] -left-10 w-36 text-sky-100/[0.12] blur-[1.5px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 88h156c18 0 34-13 34-30 0-15-11-27-26-30-6-16-21-28-40-28-14 0-27 7-35 17-4-2-9-3-14-3-19 0-35 14-37 32-16 2-28 13-28 27 0 9 7 15 17 15z" />
        </svg>
        <svg
          viewBox="0 0 240 100"
          className="pointer-events-none absolute -right-8 bottom-[8%] w-40 text-sky-100/[0.1] blur-[2px]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44 88h156c18 0 34-13 34-30 0-15-11-27-26-30-6-16-21-28-40-28-14 0-27 7-35 17-4-2-9-3-14-3-19 0-35 14-37 32-16 2-28 13-28 27 0 9 7 15 17 15z" />
        </svg>

        {/* Centered miniature Login card */}
        <div className="relative w-full max-w-[235px] rounded-xl border border-sky-200/18 bg-[#0a182d]/90 p-4 text-center shadow-2xl backdrop-blur-md">
          <img
            src={ASSETS.logo}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mx-auto h-7 w-7 object-contain"
          />
          <div className="mt-2 font-display text-xs font-bold text-slate-50">
            {copy.title}
          </div>
          <div className="mt-0.5 text-[9px] text-slate-400">{APP_NAME} · {APP_VERSION}</div>

          <div className="mt-3 rounded-lg border border-sky-200/12 bg-[#061121] px-2.5 py-1.5 text-left text-[9px] text-slate-400">
            {copy.inputPlaceholder}
          </div>
          <div className="mt-2 rounded-lg bg-sky-400 px-2.5 py-1.5 text-[10px] font-semibold text-[#04101f]">
            {copy.continueBtn}
          </div>
          <div className="mt-1.5 rounded-lg border border-sky-200/15 py-1.5 text-[9px] font-medium text-slate-300">
            {copy.guestBtn}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-xl border border-sky-200/15 bg-gradient-to-b from-[#040914] via-[#07162b] to-[#0b1f3b] p-6">
      <div className="w-full max-w-sm rounded-2xl border border-sky-200/18 bg-[#0a182d]/92 p-6 text-slate-100 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col items-center text-center">
          <img
            src={ASSETS.logo}
            alt="Cloudy Launcher"
            referrerPolicy="no-referrer"
            className="h-10 w-10 object-contain"
          />
          <h4 className="mt-3 font-display text-xl font-bold text-slate-50">{copy.title}</h4>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">{copy.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
          <div>
            <label
              htmlFor="preview-place-id"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              {copy.inputLabel}
            </label>
            <input
              id="preview-place-id"
              type="text"
              inputMode="numeric"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder={copy.inputPlaceholder}
              className="w-full rounded-lg border border-sky-200/20 bg-[#050f1e] px-3.5 py-2.5 font-mono text-sm text-slate-50 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-xs font-semibold text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <span>{copy.continueBtn}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              setStatus('guest');
              setResolvedId('');
            }}
            className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-lg border border-sky-200/18 bg-transparent px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-300/40 hover:bg-sky-400/10 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {copy.guestBtn}
          </button>
        </form>

        {status === 'invalid' && (
          <p className="mt-3 text-center text-xs font-medium text-amber-300" role="alert">
            {copy.invalidError}
          </p>
        )}

        {status === 'valid' && (
          <p
            className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-sky-300"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {copy.validPrefix}{' '}
              <span className="font-mono tabular-nums">{resolvedId}</span>
            </span>
          </p>
        )}

        {status === 'guest' && (
          <p
            className="mt-3 text-center text-xs font-medium text-sky-300"
            role="status"
          >
            {copy.demoNotice}
          </p>
        )}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{copy.helperText}</span>
        </p>
      </div>
    </div>
  );
};
