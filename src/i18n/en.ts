import type { TranslationSchema } from './types';

export const en: TranslationSchema = {
  meta: {
    title: 'Ad Soyad | Software Developer',
    description: 'Ad Soyad - Software Developer portfolio. I turn ideas into simple, robust, and useful digital experiences.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    home: 'Home',
    projects: 'Projects',
    languageSelectorLabel: 'Language selector',
    menuToggleOpenAria: 'Open menu',
    menuToggleCloseAria: 'Close menu',
  },
  hero: {
    availability: 'Open to new ideas',
    greetingTemplate: 'Hi, I’m {name}.',
    role: 'Software Developer',
    intro: 'I turn ideas into simple, robust, and useful digital experiences.',
    viewProjects: 'View Projects',
    artworkAriaLabel: 'Decorative purple geometric artwork',
  },
  techStrip: {
    label: 'Core technology skill areas',
  },
  projects: {
    title: 'Featured Projects',
    allProjects: 'All projects',
    allProjectsDisabledTooltip: 'Link not added yet',
    sampleBadge: 'Sample project',
    viewProject: 'View',
    viewProjectDisabledTooltip: 'Project link not added yet',
    items: {
      analytics: {
        title: 'Analytics Dashboard',
        description: 'A data visualization dashboard developed with React and D3.js.',
      },
      tasks: {
        title: 'Task Management',
        description: 'A task management API structured using Node.js and MongoDB.',
      },
    },
  },
  common: {
    trLabel: 'Turkish',
    enLabel: 'English',
  },
};
