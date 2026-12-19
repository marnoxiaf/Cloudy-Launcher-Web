import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { APP_NAME, ASSETS, DOWNLOAD_URL } from '../config/app';
import type { SiteCopy } from '../data/translations';

interface NavbarProps {
  copy: SiteCopy['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ copy }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#caracteristicas', label: copy.features },
    { href: '#capturas', label: copy.screenshots },
    { href: '#descargar', label: copy.download },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/10 bg-[#050d1c]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Cloud icon only + separated project name */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        >
          <img
            src={ASSETS.logo}
            alt=""
            aria-hidden="true"
            width={30}
            height={30}
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap text-slate-50">
            {APP_NAME}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 text-sm font-medium whitespace-nowrap text-slate-300 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single compact download action (+ mobile toggle on small viewports) */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#04101f] transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.cta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-200/15 text-slate-200 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-sky-200/10 bg-[#061124]/95 px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-sky-400/10 hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
