export type Locale = 'tr' | 'en';

export interface SkillDetailTranslation {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
}

export interface HeroMetricItem {
  label: string;
  value: string;
}

export interface HeroHighlightCard {
  label: string;
  badge: string;
  title: string;
  description: string;
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    home: string;
    intro: string;
    projects: string;
    skills: string;
    experience: string;
    contact: string;
    languageSelectorLabel: string;
    menuToggleOpenAria: string;
    menuToggleCloseAria: string;
  };
  landing: {
    sectionAria: string;
    visualPlaceholderAria: string;
    enterPortfolio: string;
    enterPortfolioAria: string;
  };
  hero: {
    preTitle: string;
    availability: string;
    greetingTemplate: string;
    role: string;
    headline: string;
    intro: string;
    bioParagraphs: string[];
    viewProjects: string;
    contact: string;
    artworkAriaLabel: string;
    photoAlt: string;
    metrics: {
      education: HeroMetricItem;
      research: HeroMetricItem;
      experience: HeroMetricItem;
    };
    quickLinks: {
      label: string;
      education: string;
      certifications: string;
      activities: string;
      skills: string;
    };
    techOverview: {
      coreTitle: string;
      coreItems: string[];
      learningTitle: string;
      learningItems: string[];
      interestsTitle: string;
      interestsItems: string[];
    };
    highlights: {
      research: HeroHighlightCard;
      education: HeroHighlightCard;
      community: HeroHighlightCard;
    };
  };
  introSplash: {
    skipText: string;
    monogramLabel: string;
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
    prevProjectAria: string;
    nextProjectAria: string;
    slidesAria: string;
    slideItemAriaTemplate: string;
    technologiesAria: string;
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
  skillsSection: {
    preTitle: string;
    title: string;
    subtitle: string;
    listAriaLabel: string;
    tagsAriaLabel: string;
    items: {
      python: SkillDetailTranslation;
      java: SkillDetailTranslation;
      kotlin: SkillDetailTranslation;
      react: SkillDetailTranslation;
      sql: SkillDetailTranslation;
    };
  };
  credentials: {
    preTitle: string;
    title: string;
    subtitle: string;
    tabsAriaLabel: string;
    tabs: {
      education: string;
      educationBadge: string;
      certifications: string;
      activities: string;
      activitiesBadge: string;
    };
    educationPanel: {
      degreeLabel: string;
      degreeTitle: string;
      university: string;
      dates: string;
      location: string;
      focus: string;
      coursesLabel: string;
      coursesTitle: string;
      coursesAria: string;
      courses: string[];
    };
    certificationsPanel: {
      viewButton: string;
      emptyState: string;
      items: {
        softwarePersona: {
          org: string;
          title: string;
          date: string;
        };
        hsd: {
          org: string;
          title: string;
          date: string;
        };
        habitat: {
          org: string;
          title: string;
          date: string;
        };
      };
    };
    activitiesPanel: {
      hsdLocation: string;
      habitatLocation: string;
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
    heading: string;
    title: string;
    description: string;
    emailButton: string;
    linkedinButton: string;
    githubButton: string;
    linkedinShort: string;
    githubShort: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      helperNote: string;
      defaultSubjectTemplate: string;
      defaultSubjectFallback: string;
    };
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
