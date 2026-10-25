import type { TranslationSchema } from './types';

export const en: TranslationSchema = {
  meta: {
    title: 'Abdulkadir Işık | Software Developer Portfolio',
    description: 'Personal software developer portfolio built with React, TypeScript, and modern web technologies.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    languageSelectorLabel: 'Language selector',
    menuToggleOpenAria: 'Open menu',
    menuToggleCloseAria: 'Close menu',
  },
  hero: {
    availability: 'Open to new ideas',
    greetingTemplate: 'Hi, I’m {name}.',
    role: 'Software Developer',
    intro: 'I am a Computer Engineering student focused on React, TypeScript, and modern web technologies, continuing to grow through personal projects and research.',
    viewProjects: 'View Projects',
    contact: 'Get in touch',
    artworkAriaLabel: 'Decorative purple geometric artwork',
  },
  techStrip: {
    label: 'Core technology skill areas',
    coreBadge: 'Core',
    learningBadge: 'Learning',
  },
  projects: {
    title: 'Featured Projects',
    allProjects: 'All projects',
    allProjectsDisabledTooltip: 'Link not added yet',
    sampleBadge: 'Sample project',
    viewProject: 'View',
    viewProjectDisabledTooltip: 'Project link not added yet',
    items: {
      portfolio: {
        title: 'Portfolio Website',
        description: 'A personal software developer portfolio website built with React, TypeScript, and Vite, featuring bilingual TR/EN support.',
        technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
        viewButton: 'View on GitHub',
        statusBadge: 'In development',
      },
      tubitak: {
        title: 'TÜBİTAK 2209-A Project',
        description: 'A university student research project approved under the TÜBİTAK 2209-A programme. Project work will begin soon.',
        technologies: ['Research'],
        statusBadge: 'Approved — Coming soon',
      },
    },
  },
  about: {
    title: 'About Me',
    bioParagraphs: [
      'I am a 3rd-year Computer Engineering student at İnönü University, with a strong focus on software engineering, artificial intelligence, and user-centric mobile application development using Java, Python, and Kotlin.',
      'Currently, I am conducting a TÜBİTAK 2209-A research project focused on deep learning. Alongside my studies, I am an active contributor to the Huawei Student Developers (HSD) community and volunteer as a visual programming instructor for youth through the Habitat Association.',
      'As an analytical problem-solver, I am focused on bridging AI and mobile technologies to build innovative, scalable software solutions.',
    ],
    research: {
      title: 'Research',
      badge: 'TÜBİTAK 2209-A',
      description: 'Currently conducting a TÜBİTAK 2209-A research project on deep learning.',
    },
    skills: {
      coreTitle: 'Core Technologies',
      coreItems: ['Python', 'Java', 'Kotlin'],
      learningTitle: 'Currently Learning',
      learningItems: ['React', 'SQL'],
      interestsTitle: 'Interests',
      interestsItems: ['Artificial Intelligence', 'Machine Learning', 'Mobile Application Development'],
    },
    education: {
      title: 'Education',
      degree: 'Bachelor of Science in Computer Engineering',
      university: 'İnönü University',
      dates: '08/2023 – 07/2028',
      location: 'Malatya, Turkey',
    },
  },
  experience: {
    title: 'Experience',
    certificateLabel: 'Certificate',
    organizations: {
      softwarePersona: {
        name: 'Software Persona',
        roles: {
          intern: {
            title: 'Software Engineering Intern',
            dates: '02/2026 – 03/2026',
            location: 'Istanbul, Turkey (Remote)',
            bullets: [
              'Developed independent projects across diverse technical disciplines, including web component development using JavaScript, database modeling with SQL, and mobile application prototyping for Android/iOS.',
              'Demonstrated strong analytical problem-solving capabilities, modular development skills, and the agility to rapidly adapt to and implement new technologies.',
            ],
          },
        },
      },
      hsd: {
        name: 'Huawei Student Developers (HSD) İnönü',
        roles: {
          vp: {
            title: 'Vice President of Social Media',
            dates: '02/2025 – 12/2025',
            location: 'Malatya, Turkey',
            bullets: [
              'Managed intra-team task distribution, content production calendars, and publication standards.',
              'Directed shooting and editing operations for events while ensuring cross-departmental coordination to optimize revision workflows.',
              'Successfully increased the digital brand visibility of the community through strategic content management.',
            ],
          },
          member: {
            title: 'Social Media and Design Team Member',
            dates: '01/2026 – Present',
            location: 'Malatya, Turkey',
            bullets: [
              'Conducted photography and video shoots during community events, coordinating collaborative editing and post-production workflows.',
              'Designed visual materials and event announcements for social media platforms.',
              'Accelerated content production and boosted overall engagement by developing modular design templates for rapid execution of revisions.',
            ],
          },
        },
      },
      habitat: {
        name: 'Habitat Association',
        roles: {
          ai: {
            title: 'Artificial Intelligence Tools Instructor',
            dates: '12/2025 – Present',
            location: 'Turkey',
            bullets: [
              'Designed level-adapted training modules and presentation decks on practical AI tools for middle and high school students.',
              'Conducted active school workshops focusing on prompt engineering, generative AI applications, and responsible digital literacy.',
              'Facilitated interactive learning sessions to empower students with future-ready AI competencies for academic and personal growth.',
            ],
          },
          scratch: {
            title: 'Scratch Instructor',
            dates: '01/2025 – Present',
            location: 'Turkey',
            bullets: [
              'Delivered interactive visual programming training tailored for primary school students using Scratch.',
              'Authored custom presentation materials and structured lesson plans to teach core algorithmic thinking, logic, and early STEM fundamentals.',
              'Conducted on-site training sessions across various schools, guiding students to design their own interactive games and animations.',
            ],
          },
        },
      },
    },
  },
  contact: {
    title: 'Get in touch',
    description: 'Feel free to reach out for new projects, collaborations, or software development opportunities.',
    emailButton: 'Send an email',
    linkedinButton: 'View my LinkedIn profile',
    githubButton: 'Explore my GitHub projects',
  },
  footer: {
    copyrightTemplate: '© {year} Abdulkadir Işık. All rights reserved.',
    backToTop: 'Back to top',
  },
  common: {
    trLabel: 'Turkish',
    enLabel: 'English',
  },
};
