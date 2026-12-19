/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { SkyBackground } from './components/SkyBackground';
import { COPY } from './data/translations';
import {
  COOKIE_STORAGE_KEY,
  DEFAULT_COOKIE_PREFERENCES,
  LANG_STORAGE_KEY,
  parseCookiePreferences,
  resolveInitialLanguage,
  serializeCookiePreferences,
  type CookiePreferences,
  type Language,
  type LegalDocId,
} from './utils/preferences';

export default function App() {
  const [cookieState, setCookieState] = useState<{
    prefs: CookiePreferences;
    decided: boolean;
  }>(() => {
    try {
      const parsed = parseCookiePreferences(window.localStorage.getItem(COOKIE_STORAGE_KEY));
      if (parsed) {
        return { prefs: parsed, decided: true };
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    return { prefs: DEFAULT_COOKIE_PREFERENCES, decided: false };
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      return resolveInitialLanguage(storedLang, 'es');
    } catch {
      return 'es';
    }
  });

  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? 'Cloudy Launcher — Tu Roblox más limpio y rápido'
        : 'Cloudy Launcher — A cleaner, faster Roblox';
  }, [lang]);

  const handleSaveCookies = (allowPreferences: boolean) => {
    const serialized = serializeCookiePreferences(allowPreferences);
    const parsed = parseCookiePreferences(serialized) ?? {
      essential: true,
      preferences: allowPreferences,
      updatedAt: new Date().toISOString(),
    };
    setCookieState({ prefs: parsed, decided: true });
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, serialized);
      if (allowPreferences) {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } else {
        window.localStorage.removeItem(LANG_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  };

  const handleChangeLang = (next: Language) => {
    setLang(next);
    if (cookieState.prefs.preferences) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
    }
  };

  const copy = COPY[lang];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SkyBackground />
      <Navbar copy={copy.nav} />

      <main>
        <HeroSection copy={copy.hero} />
        <FeaturesSection copy={copy.features} />
        <GallerySection
          copy={copy.gallery}
          fastFlagsCopy={copy.fastFlagsPreview}
          loginCopy={copy.loginPreview}
          lang={lang}
        />
        <DownloadSection copy={copy.download} />
      </main>

      <Footer
        copy={copy.footer}
        lang={lang}
        onChangeLang={handleChangeLang}
        onOpenLegal={(doc) => setActiveLegalDoc(doc)}
      />

      <CookieBanner
        visible={!cookieState.decided}
        copy={copy.cookieBanner}
        onAcceptAll={() => handleSaveCookies(true)}
        onEssentialOnly={() => handleSaveCookies(false)}
        onConfigure={() => setActiveLegalDoc('cookies')}
      />

      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={(doc) => setActiveLegalDoc(doc)}
        onClose={() => setActiveLegalDoc(null)}
        copy={copy.legalModal}
        cookiePrefs={cookieState.prefs}
        onSaveCookiePrefs={handleSaveCookies}
      />
    </div>
  );
}
