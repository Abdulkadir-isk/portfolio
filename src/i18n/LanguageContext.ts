import { createContext } from 'react';
import type { Locale, TranslationSchema } from './types';

export interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationSchema;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
