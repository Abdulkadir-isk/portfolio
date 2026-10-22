export type Locale = 'tr' | 'en';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    home: string;
    projects: string;
    languageSelectorLabel: string;
    menuToggleOpenAria: string;
    menuToggleCloseAria: string;
  };
  hero: {
    availability: string;
    greetingTemplate: string; // e.g. "Merhaba, ben {name}."
    role: string;
    intro: string;
    viewProjects: string;
    artworkAriaLabel: string;
  };
  techStrip: {
    label: string;
  };
  projects: {
    title: string;
    allProjects: string;
    allProjectsDisabledTooltip: string;
    sampleBadge: string;
    viewProject: string;
    viewProjectDisabledTooltip: string;
    items: {
      analytics: {
        title: string;
        description: string;
      };
      tasks: {
        title: string;
        description: string;
      };
    };
  };
  common: {
    trLabel: string;
    enLabel: string;
  };
}
