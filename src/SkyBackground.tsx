import React from 'react';

const STARS = [
  { x: '7%', y: '11%', size: 2, opacity: 0.48 },
  { x: '15%', y: '24%', size: 1.5, opacity: 0.35 },
  { x: '26%', y: '8%', size: 2, opacity: 0.42 },
  { x: '39%', y: '16%', size: 1.5, opacity: 0.28 },
  { x: '54%', y: '7%', size: 2, opacity: 0.4 },
  { x: '67%', y: '14%', size: 1.5, opacity: 0.32 },
  { x: '79%', y: '9%', size: 2, opacity: 0.5 },
  { x: '91%', y: '18%', size: 1.5, opacity: 0.36 },
  { x: '12%', y: '48%', size: 1.5, opacity: 0.24 },
  { x: '84%', y: '44%', size: 2, opacity: 0.34 },
  { x: '23%', y: '69%', size: 1.5, opacity: 0.28 },
  { x: '73%', y: '62%', size: 1.5, opacity: 0.26 },
  { x: '8%', y: '83%', size: 2, opacity: 0.3 },
  { x: '92%', y: '79%', size: 1.5, opacity: 0.32 },
  { x: '48%', y: '89%', size: 1.5, opacity: 0.22 },
  { x: '62%', y: '34%', size: 1.5, opacity: 0.2 },
];

export const SkyBackground: React.FC = () => {
  return (
    <div
      className="sky-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle pinpoint stars */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-sky-100"
          style={{
            left: star.x,
            top: star.y,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Top-left drifting cloud silhouette */}
      <svg
        viewBox="0 0 280 120"
        className="animate-cloud-slow absolute top-[9%] -left-16 w-[260px] text-sky-100/[0.08] md:left-[2%] md:w-[320px]"
        fill="currentColor"
      >
        <path d="M52 104h176c24 0 42-16 42-38 0-19-14-35-33-38C229 11 212 0 192 0c-16 0-30 8-38 20-5-2-10-3-16-3-22 0-40 16-43 37-2-1-5-1-8-1-20 0-35 12-35 28 0 13 10 23 23 23z" />
      </svg>

      {/* Upper-right soft distant cloud */}
      <svg
        viewBox="0 0 240 100"
        className="animate-cloud-reverse absolute top-[28%] -right-20 w-[240px] text-sky-200/[0.06] md:right-[1%] md:w-[310px]"
        fill="currentColor"
      >
        <path d="M44 88h156c18 0 34-13 34-30 0-15-11-27-26-30-6-16-21-28-40-28-14 0-27 7-35 17-4-2-9-3-14-3-19 0-35 14-37 32-16 2-28 13-28 27 0 9 7 15 17 15z" />
      </svg>

      {/* Lower-left ambient cloud */}
      <svg
        viewBox="0 0 260 110"
        className="animate-cloud-reverse absolute bottom-[14%] -left-24 w-[280px] text-sky-100/[0.05] md:w-[360px]"
        fill="currentColor"
      >
        <path d="M46 96h168c21 0 38-14 38-34 0-18-13-32-30-35C214 10 198 0 179 0c-15 0-29 7-37 19-5-2-10-3-16-3-20 0-37 14-40 34-18 2-32 14-32 29 0 10 7 17 19 17z" />
      </svg>

      {/* Lower-right drifting cloud silhouette */}
      <svg
        viewBox="0 0 280 120"
        className="animate-cloud-slow absolute -right-12 bottom-[4%] w-[260px] text-sky-100/[0.07] md:right-[4%] md:w-[320px]"
        fill="currentColor"
      >
        <path d="M52 104h176c24 0 42-16 42-38 0-19-14-35-33-38C229 11 212 0 192 0c-16 0-30 8-38 20-5-2-10-3-16-3-22 0-40 16-43 37-2-1-5-1-8-1-20 0-35 12-35 28 0 13 10 23 23 23z" />
      </svg>
    </div>
  );
};
