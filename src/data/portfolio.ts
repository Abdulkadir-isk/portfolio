import type { PortfolioIdentity } from '../types/portfolio';

export const portfolioData: PortfolioIdentity = {
  name: 'Ad Soyad',
  initials: 'AS',
  email: undefined,
  githubUrl: undefined,
  linkedinUrl: undefined,
  siteUrl: undefined,
  allProjectsUrl: undefined,
  technologies: ['React', 'TypeScript', 'Node.js', 'Python'],
  projects: [
    {
      id: 'analytics-dashboard',
      title: 'Analitik Panel',
      description: 'React ve D3.js ile geliştirdiğim veri görselleştirme dashboard\'u.',
      technologies: ['React', 'TypeScript', 'D3.js'],
      demoUrl: undefined,
      repoUrl: undefined,
      isSample: true,
    },
    {
      id: 'task-management',
      title: 'Görev Yönetimi',
      description: 'Node.js ve MongoDB kullanarak yapılandırdığım görev yönetim API\'si.',
      technologies: ['Node.js', 'MongoDB', 'Express'],
      demoUrl: undefined,
      repoUrl: undefined,
      isSample: true,
    },
  ],
  experience: [],
};
