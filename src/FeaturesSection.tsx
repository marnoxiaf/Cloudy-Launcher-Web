import React from 'react';
import { Bookmark, Compass, Globe, MoonStar, SlidersHorizontal } from 'lucide-react';
import type { SiteCopy } from '../data/translations';

interface FeaturesSectionProps {
  copy: SiteCopy['features'];
}

const FEATURE_ICONS = [Bookmark, Compass, SlidersHorizontal, Globe, MoonStar];

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ copy }) => {
  return (
    <section
      id="caracteristicas"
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

        {/* Asymmetric Bento Grid: 2-col wide lead + balanced lower row */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {copy.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx] ?? Bookmark;
            const spanClass =
              idx === 0
                ? 'lg:col-span-3'
                : idx === 1
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

            return (
              <article
                key={item.number}
                className={`glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-sky-300/90">
                      {item.number}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0 text-sky-300/90"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-50 sm:text-[19px]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-sky-200/10 pt-3.5 text-xs font-medium text-sky-200/80">
                  {item.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
