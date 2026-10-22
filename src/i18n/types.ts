export type Locale = 'tr' | 'en';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    home: string;
    languageSelectorLabel: string;
    menuToggleOpenAria: string;
    menuToggleCloseAria: string;
  };
  hero: {
    availability: string;
    greetingTemplate: string; // e.g. "Merhaba, ben {name}."
    role: string;
    intro: string;
    artworkAriaLabel: string;
  };
  common: {
    trLabel: string;
    enLabel: string;
  };
}
