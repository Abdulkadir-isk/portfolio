export type Locale = 'tr' | 'en';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    home: string;
    about: string;
    projects: string;
    experience: string;
    contact: string;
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
    contact: string;
    artworkAriaLabel: string;
  };
  techStrip: {
    label: string;
    coreBadge: string;
    learningBadge: string;
  };
  projects: {
    title: string;
    allProjects: string;
    allProjectsDisabledTooltip: string;
    sampleBadge: string;
    viewProject: string;
    viewProjectDisabledTooltip: string;
    items: {
      portfolio: {
        title: string;
        description: string;
        technologies: string[];
        viewButton: string;
        statusBadge: string;
      };
      tubitak: {
        title: string;
        description: string;
        technologies: string[];
        statusBadge: string;
      };
    };
  };
  about: {
    title: string;
    bioParagraphs: string[];
    research: {
      title: string;
      badge: string;
      description: string;
    };
    skills: {
      coreTitle: string;
      coreItems: string[];
      learningTitle: string;
      learningItems: string[];
      interestsTitle: string;
      interestsItems: string[];
    };
    education: {
      title: string;
      degree: string;
      university: string;
      dates: string;
      location: string;
    };
  };
  experience: {
    title: string;
    certificateLabel: string;
    organizations: {
      softwarePersona: {
        name: string;
        roles: {
          intern: {
            title: string;
            dates: string;
            location: string;
            bullets: string[];
          };
        };
      };
      hsd: {
        name: string;
        roles: {
          vp: {
            title: string;
            dates: string;
            location: string;
            bullets: string[];
          };
          member: {
            title: string;
            dates: string;
            location: string;
            bullets: string[];
          };
        };
      };
      habitat: {
        name: string;
        roles: {
          ai: {
            title: string;
            dates: string;
            location: string;
            bullets: string[];
          };
          scratch: {
            title: string;
            dates: string;
            location: string;
            bullets: string[];
          };
        };
      };
    };
  };
  contact: {
    title: string;
    description: string;
    emailButton: string;
    linkedinButton: string;
    githubButton: string;
  };
  footer: {
    copyrightTemplate: string;
    backToTop: string;
  };
  common: {
    trLabel: string;
    enLabel: string;
  };
}
