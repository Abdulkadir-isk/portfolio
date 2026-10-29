import type { PortfolioIdentity } from '../types/portfolio';

export const portfolioData: PortfolioIdentity = {
  name: 'Abdulkadir Işık',
  initials: 'AI',
  email: 'abdulkadir232723@gmail.com',
  githubUrl: 'https://github.com/Abdulkadir-isk',
  linkedinUrl: 'https://www.linkedin.com/in/abdulkadir-ışık/',
  siteUrl: undefined,
  allProjectsUrl: undefined,
  technologies: ['Python', 'Java', 'React', 'SQL'],
  projects: [
    {
      id: 'portfolio-website',
      title: 'Portfolio Website',
      description: 'React, TypeScript ve Vite ile geliştirilen, Türkçe/İngilizce destekli kişisel yazılım geliştirici portföy web sitesi.',
      technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
      demoUrl: undefined,
      repoUrl: 'https://github.com/Abdulkadir-isk/portfolio',
      isSample: false,
    },
    {
      id: 'tubitak-2209-a',
      title: 'TÜBİTAK 2209-A Projesi',
      description: 'TÜBİTAK 2209-A kapsamında onaylanan üniversite öğrencisi araştırma projesi. Proje çalışmaları yakında başlayacaktır.',
      technologies: ['Araştırma'],
      demoUrl: undefined,
      repoUrl: undefined,
      isSample: false,
    },
  ],
  education: {
    degree: 'Bachelor of Science in Computer Engineering',
    university: 'İnönü University',
    startDate: '08/2023',
    endDate: '07/2028',
    location: 'Malatya, Turkey',
  },
  experience: [
    {
      id: 'software-persona',
      organization: 'Software Persona',
      roles: [
        {
          id: 'sp-intern',
          role: 'Software Engineering Intern',
          startDate: '02/2026',
          endDate: '03/2026',
          location: 'Istanbul, Turkey (Remote)',
          certificateUrl: 'https://drive.google.com/file/d/1PsseSXCXhERdnGlzrh2uisRwcgqTEI1Z/view?usp=sharing',
          bullets: [
            'Developed independent projects across diverse technical disciplines, including web component development using JavaScript, database modeling with SQL, and mobile application prototyping for Android/iOS.',
            'Demonstrated strong analytical problem-solving capabilities, modular development skills, and the agility to rapidly adapt to and implement new technologies.',
          ],
        },
      ],
    },
    {
      id: 'hsd-inonu',
      organization: 'Huawei Student Developers (HSD) İnönü',
      roles: [
        {
          id: 'hsd-vp',
          role: 'Vice President of Social Media',
          startDate: '02/2025',
          endDate: '12/2025',
          location: 'Malatya, Turkey',
          certificateUrl: 'https://drive.google.com/file/d/1QnSxMV8oafL-ZgGMD-8F9xJY7cQfu3UZ/view?usp=sharing',
          bullets: [
            'Managed intra-team task distribution, content production calendars, and publication standards.',
            'Directed shooting and editing operations for events while ensuring cross-departmental coordination to optimize revision workflows.',
            'Successfully increased the digital brand visibility of the community through strategic content management.',
          ],
        },
        {
          id: 'hsd-member',
          role: 'Social Media and Design Team Member',
          startDate: '01/2026',
          endDate: 'Present',
          location: 'Malatya, Turkey',
          certificateUrl: undefined,
          bullets: [
            'Conducted photography and video shoots during community events, coordinating collaborative editing and post-production workflows.',
            'Designed visual materials and event announcements for social media platforms.',
            'Accelerated content production and boosted overall engagement by developing modular design templates for rapid execution of revisions.',
          ],
        },
      ],
    },
    {
      id: 'habitat-association',
      organization: 'Habitat Association',
      roles: [
        {
          id: 'habitat-ai',
          role: 'Artificial Intelligence Tools Instructor',
          startDate: '12/2025',
          endDate: 'Present',
          location: 'Turkey',
          certificateUrl: 'https://drive.google.com/file/d/18HX3zk32nXhYt-qnnYDVINKEhJ-bKM9L/view?usp=sharing',
          bullets: [
            'Designed level-adapted training modules and presentation decks on practical AI tools for middle and high school students.',
            'Conducted active school workshops focusing on prompt engineering, generative AI applications, and responsible digital literacy.',
            'Facilitated interactive learning sessions to empower students with future-ready AI competencies for academic and personal growth.',
          ],
        },
        {
          id: 'habitat-scratch',
          role: 'Scratch Instructor',
          startDate: '01/2025',
          endDate: 'Present',
          location: 'Turkey',
          certificateUrl: undefined,
          bullets: [
            'Delivered interactive visual programming training tailored for primary school students using Scratch.',
            'Authored custom presentation materials and structured lesson plans to teach core algorithmic thinking, logic, and early STEM fundamentals.',
            'Conducted on-site training sessions across various schools, guiding students to design their own interactive games and animations.',
          ],
        },
      ],
    },
  ],
};
