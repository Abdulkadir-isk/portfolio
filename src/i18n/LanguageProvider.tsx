import React, { useState, useEffect, useMemo } from 'react';
import type { Locale } from './types';
import { tr } from './tr';
import { en } from './en';
import { LanguageContext, type LanguageContextValue } from './LanguageContext';

const STORAGE_KEY = 'portfolio.locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'tr';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Gracefully handle environments where localStorage is disabled or restricted
  }
  return 'tr';
}

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // Storage access error handling - prevent crash
    }
  };

  const t = useMemo(() => (locale === 'en' ? en : tr), [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t.meta.description);
    }
  }, [locale, t]);

  const contextValue = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t,
    }),
    [locale, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};
