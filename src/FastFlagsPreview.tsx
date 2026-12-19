import React, { useMemo, useState } from 'react';
import { Check, Compass, Gamepad2, Home, RotateCcw, Settings, Zap } from 'lucide-react';
import { APP_VERSION, ASSETS } from '../config/app';
import { SAMPLE_FAST_FLAGS, type SiteCopy } from '../data/translations';
import { buildFastFlagJson, type Language } from '../utils/preferences';

interface FastFlagsPreviewProps {
  copy: SiteCopy['fastFlagsPreview'];
  lang: Language;
  interactive?: boolean;
}

function getInitialFlags(): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  for (const flag of SAMPLE_FAST_FLAGS) {
    map[flag.id] = flag.defaultEnabled;
  }
  return map;
}

export const FastFlagsPreview: React.FC<FastFlagsPreviewProps> = ({
  copy,
  lang,
  interactive = false,
}) => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(getInitialFlags);
  const [applied, setApplied] = useState(false);

  const activeCount = useMemo(
    () => SAMPLE_FAST_FLAGS.filter((flag) => enabled[flag.id]).length,
    [enabled]
  );

  const jsonText = useMemo(
    () => buildFastFlagJson(SAMPLE_FAST_FLAGS, enabled),
    [enabled]
  );

  const toggleFlag = (id: string) => {
    setApplied(false);
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFlags = () => {
    setApplied(false);
    setEnabled(getInitialFlags());
  };

  if (!interactive) {
    return (
      <div className="relative flex aspect-[16/10] w-full overflow-hidden bg-[#06101f] text-slate-100 select-none">
        {/* Soft background clouds matching launcher screenshots */}
        <div
          className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-44 rounded-full bg-sky-100/[0.08] blur-xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-4 left-[18%] h-16 w-32 rounded-full bg-sky-200/[0.06] blur-lg"
          aria-hidden="true"
        />

        {/* Mini sidebar */}
        <aside className="flex w-[26%] shrink-0 flex-col justify-between border-r border-sky-200/10 bg-[#081528]/90 p-3">
          <div>
            <div className="flex items-center gap-2 px-1.5">
              <img
                src={ASSETS.logo}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-4 w-4 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <div className="truncate font-display text-[11px] font-bold leading-none text-white">
                  Cloudy
                </div>
                <div className="truncate text-[7px] font-medium tracking-wider text-sky-300/80 uppercase">
                  Launcher
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-1 text-[10px]">
              <div className="flex items-center gap-2 rounded-md px-2 py-1 text-slate-400">
                <Home className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{copy.sidebarHome}</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1 text-slate-400">
                <Gamepad2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{copy.sidebarGames}</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1 text-slate-400">
                <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{copy.sidebarDiscover}</span>
              </div>
              <div className="flex items-center gap-2 rounded-md border border-sky-400/40 bg-sky-500/15 px-2 py-1 font-medium text-sky-100">
                <Zap className="h-3 w-3 shrink-0 text-sky-300" aria-hidden="true" />
                <span className="truncate">{copy.sidebarFastFlags}</span>
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1 text-slate-400">
                <Settings className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{copy.sidebarSettings}</span>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-sky-200/10 bg-[#0b1c34]/80 px-2 py-1.5 text-[8px] text-slate-400">
            <div className="font-medium text-emerald-300">{copy.protocolReady}</div>
            <div className="mt-0.5 font-mono text-[7px] text-slate-400">{APP_VERSION}</div>
          </div>
        </aside>

        {/* Mini FastFlags panel */}
        <div className="relative flex flex-1 flex-col p-3.5 sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-display text-xs font-bold text-slate-50 sm:text-[13px]">
                {copy.heading}
              </div>
              <div className="mt-0.5 text-[9px] text-slate-400">{copy.subheading}</div>
            </div>
            <span className="shrink-0 font-mono text-[9px] tabular-nums text-sky-300">
              {activeCount}/{SAMPLE_FAST_FLAGS.length}
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            {SAMPLE_FAST_FLAGS.map((flag) => (
              <div
                key={flag.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-sky-200/10 bg-[#0b1c33]/85 px-2.5 py-2"
              >
                <div className="min-w-0">
                  <div className="truncate text-[10px] font-medium text-slate-100">
                    {lang === 'es' ? flag.labelEs : flag.labelEn}
                  </div>
                  <div className="truncate font-mono text-[8px] text-slate-400">
                    {flag.key}
                  </div>
                </div>
                <span
                  className={`h-3.5 w-6 shrink-0 rounded-full p-0.5 transition-colors ${
                    flag.defaultEnabled ? 'bg-sky-400' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`block h-2.5 w-2.5 rounded-full bg-white transition-transform ${
                      flag.defaultEnabled ? 'translate-x-2.5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative grid grid-cols-1 gap-5 overflow-hidden rounded-xl border border-sky-200/15 bg-[#06101f] p-5 text-slate-100 lg:grid-cols-12 lg:p-6">
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-bold text-slate-50">{copy.heading}</h4>
            <p className="mt-1 text-xs text-slate-300">{copy.subheading}</p>
          </div>
          <span className="font-mono text-xs tabular-nums text-sky-300">
            {activeCount} {copy.activeCountSuffix}
          </span>
        </div>

        <div className="mt-5 space-y-2.5">
          {SAMPLE_FAST_FLAGS.map((flag) => {
            const isOn = Boolean(enabled[flag.id]);
            const label = lang === 'es' ? flag.labelEs : flag.labelEn;
            const desc = lang === 'es' ? flag.descriptionEs : flag.descriptionEn;

            return (
              <div
                key={flag.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-sky-200/12 bg-[#0b1c33]/85 px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-slate-50">{label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-sky-300/90">
                      {flag.valueLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{desc}</p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  aria-label={label}
                  onClick={() => toggleFlag(flag.id)}
                  className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                    isOn ? 'bg-sky-400' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      isOn ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setApplied(true)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {applied && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{applied ? copy.appliedFeedback : copy.applyLabel}</span>
          </button>

          <button
            type="button"
            onClick={resetFlags}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-sky-200/15 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.resetLabel}</span>
          </button>
        </div>
      </div>

      <div className="flex min-w-0 flex-col lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/12 pb-2">
          <span className="text-xs font-medium text-slate-300">{copy.jsonHeading}</span>
          <span className="font-mono text-[11px] text-slate-400">ClientAppSettings.json</span>
        </div>
        <pre className="mt-3 flex-1 overflow-x-auto rounded-lg border border-sky-200/10 bg-[#040a14] p-4 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words text-sky-200">
          {jsonText}
        </pre>
      </div>
    </div>
  );
};
