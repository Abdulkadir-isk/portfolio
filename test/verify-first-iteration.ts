import test from 'node:test';
import assert from 'node:assert/strict';
import { tr } from '../src/i18n/tr.ts';
import { en } from '../src/i18n/en.ts';
import { portfolioData } from '../src/data/portfolio.ts';

test('Identity data adheres to specifications', () => {
  assert.equal(portfolioData.name, 'Abdulkadir Işık');
  assert.equal(portfolioData.initials, 'AI');
  assert.equal(typeof portfolioData.email, 'string');
  assert.ok(portfolioData.email && portfolioData.email.includes('@'));
  assert.equal(portfolioData.githubUrl, 'https://github.com/Abdulkadir-isk');
  assert.equal(portfolioData.siteUrl, undefined);
  assert.equal(portfolioData.allProjectsUrl, undefined);
  assert.equal(portfolioData.projects.length, 2);
  assert.equal(portfolioData.projects[0].id, 'portfolio-website');
  assert.equal(portfolioData.projects[0].isSample, false);
  assert.equal(portfolioData.projects[1].id, 'tubitak-2209-a');
  assert.equal(portfolioData.projects[1].isSample, false);
  assert.equal(portfolioData.experience.length, 3);
  assert.equal(portfolioData.experience[0].organization, 'Software Persona');
  assert.equal(portfolioData.experience[1].organization, 'Huawei Student Developers (HSD) İnönü');
  assert.equal(portfolioData.experience[2].organization, 'Habitat Association');
  assert.equal(portfolioData.education.university, 'İnönü University');
});

test('Separate About section and Overview quickLinks are removed cleanly', () => {
  assert.equal('about' in tr.nav, false);
  assert.equal('about' in en.nav, false);
  assert.equal('about' in tr, false);
  assert.equal('about' in en, false);
  assert.equal('quickLinks' in tr.hero, false);
  assert.equal('quickLinks' in en.hero, false);
});

test('Community Activities role badge dynamically reflects real role counts in TR and EN', () => {
  const trActivityRoleCount =
    Object.keys(tr.experience.organizations.hsd.roles).length +
    Object.keys(tr.experience.organizations.habitat.roles).length;
  const enActivityRoleCount =
    Object.keys(en.experience.organizations.hsd.roles).length +
    Object.keys(en.experience.organizations.habitat.roles).length;

  assert.equal(trActivityRoleCount, 4);
  assert.equal(enActivityRoleCount, 4);

  const formatTr = (count: number) =>
    (count === 1
      ? tr.credentials.tabs.activitiesRoleSingular
      : tr.credentials.tabs.activitiesRolePlural
    ).replace('{count}', String(count));

  const formatEn = (count: number) =>
    (count === 1
      ? en.credentials.tabs.activitiesRoleSingular
      : en.credentials.tabs.activitiesRolePlural
    ).replace('{count}', String(count));

  assert.equal(formatTr(1), '1 Rol');
  assert.equal(formatEn(1), '1 Role');
  assert.equal(formatTr(2), '2 Rol');
  assert.equal(formatEn(2), '2 Roles');
  assert.equal(formatTr(trActivityRoleCount), '4 Rol');
  assert.equal(formatEn(enActivityRoleCount), '4 Roles');
});

test('Turkish translations match required texts and relocated personal overview data', () => {
  assert.equal(tr.landing.enterPortfolio, 'Portföyü Keşfet');
  assert.equal(tr.hero.availability, 'Yeni fikirlere açık');
  assert.equal(tr.hero.role, 'Yazılım Geliştirici');
  assert.equal(tr.hero.metrics.education.value, 'Bilgisayar Müh.');
  assert.equal(tr.credentials.educationPanel.university, 'İnönü Üniversitesi');
  assert.equal(tr.credentials.educationPanel.dates, '08/2023 – 07/2028');
  assert.equal(
    tr.hero.intro,
    'Bilgisayar mühendisliği öğrencisiyim. React, TypeScript ve modern web teknolojileri üzerine çalışıyor, kişisel projeler ve araştırma alanlarımda gelişmeye devam ediyorum.'
  );
  assert.equal(tr.hero.bioParagraphs.length, 2);
  assert.ok(tr.hero.bioParagraphs[0].includes('İnönü Üniversitesi'));
  assert.ok(tr.hero.bioParagraphs[1].includes('TÜBİTAK 2209-A'));
  assert.equal(tr.hero.highlights.research.badge, 'TÜBİTAK 2209-A');
  assert.equal(tr.hero.highlights.education.badge, '08/2023 – 07/2028');
  assert.deepEqual(tr.hero.techOverview.coreItems, ['Python', 'Java', 'Kotlin']);
  assert.deepEqual(tr.hero.techOverview.learningItems, ['React', 'SQL']);
  assert.equal(tr.hero.viewProjects, 'Projelerimi incele');
  assert.equal(tr.hero.contact, 'İletişime geç');
  assert.equal(tr.nav.home, 'Ana sayfa');
  assert.equal(tr.nav.intro, 'Tanıtım');
  assert.equal(tr.nav.projects, 'Projeler');
  assert.equal(tr.nav.skills, 'Yetenekler');
  assert.equal(tr.nav.experience, 'Deneyim');
  assert.equal(tr.nav.contact, 'İletişim');
  assert.equal(tr.projects.title, 'Seçilmiş projeler');
  assert.equal(tr.projects.allProjects, 'Tüm projeler');
  assert.equal(tr.projects.sampleBadge, 'Örnek proje');
  assert.equal(tr.projects.items.portfolio.title, 'Portfolio Website');
  assert.equal(tr.projects.items.tubitak.title, 'TÜBİTAK 2209-A Projesi');
  assert.equal(tr.skillsSection.title, 'Yetenekler ve Teknolojiler');
  assert.equal(tr.credentials.title, 'Eğitim, Sertifikalar ve Aktiviteler');
  assert.equal(tr.experience.title, 'Deneyim');
  assert.equal(tr.contact.heading, 'İletişim');
  assert.equal(tr.contact.title, 'İletişime geçin');
  assert.equal(tr.contact.emailButton, 'E-posta gönder');
  assert.equal(tr.contact.form.submitButton, 'Gönder');
  assert.equal(tr.footer.backToTop, 'Başa dön');
  assert.equal(tr.meta.title, 'Abdulkadir Işık | Yazılım Geliştirici Portföyü');
  assert.ok(tr.meta.description.includes('Abdulkadir Işık'));
  const greeting = tr.hero.greetingTemplate.replace('{name}', portfolioData.name);
  assert.equal(greeting, 'Merhaba, ben Abdulkadir Işık.');
});

test('English translations match required texts and relocated personal overview data', () => {
  assert.equal(en.landing.enterPortfolio, 'Explore Portfolio');
  assert.equal(en.hero.availability, 'Open to new ideas');
  assert.equal(en.hero.role, 'Software Developer');
  assert.equal(en.hero.metrics.education.value, 'Computer Engineering');
  assert.equal(en.credentials.educationPanel.university, 'İnönü University');
  assert.equal(en.credentials.educationPanel.dates, '08/2023 – 07/2028');
  assert.equal(
    en.hero.intro,
    'I am a Computer Engineering student focused on React, TypeScript, and modern web technologies, continuing to grow through personal projects and research.'
  );
  assert.equal(en.hero.bioParagraphs.length, 2);
  assert.ok(en.hero.bioParagraphs[0].includes('İnönü University'));
  assert.ok(en.hero.bioParagraphs[1].includes('TÜBİTAK 2209-A'));
  assert.equal(en.hero.highlights.research.badge, 'TÜBİTAK 2209-A');
  assert.equal(en.hero.highlights.education.badge, '08/2023 – 07/2028');
  assert.deepEqual(en.hero.techOverview.coreItems, ['Python', 'Java', 'Kotlin']);
  assert.deepEqual(en.hero.techOverview.learningItems, ['React', 'SQL']);
  assert.equal(en.hero.viewProjects, 'View Projects');
  assert.equal(en.hero.contact, 'Get in touch');
  assert.equal(en.nav.home, 'Home');
  assert.equal(en.nav.intro, 'Overview');
  assert.equal(en.nav.projects, 'Projects');
  assert.equal(en.nav.skills, 'Skills');
  assert.equal(en.nav.experience, 'Experience');
  assert.equal(en.nav.contact, 'Contact');
  assert.equal(en.projects.title, 'Featured Projects');
  assert.equal(en.projects.allProjects, 'All projects');
  assert.equal(en.projects.sampleBadge, 'Sample project');
  assert.equal(en.projects.items.portfolio.title, 'Portfolio Website');
  assert.equal(en.projects.items.tubitak.title, 'TÜBİTAK 2209-A Project');
  assert.equal(en.skillsSection.title, 'Skills & Technologies');
  assert.equal(en.credentials.title, 'Education, Certifications & Activities');
  assert.equal(en.experience.title, 'Experience');
  assert.equal(en.contact.heading, 'Contact');
  assert.equal(en.contact.title, 'Get in touch');
  assert.equal(en.contact.emailButton, 'Send an email');
  assert.equal(en.contact.form.submitButton, 'Send');
  assert.equal(en.footer.backToTop, 'Back to top');
  assert.equal(en.meta.title, 'Abdulkadir Işık | Software Developer Portfolio');
  assert.ok(en.meta.description.includes('Abdulkadir Işık'));
  const greeting = en.hero.greetingTemplate.replace('{name}', portfolioData.name);
  assert.equal(greeting, 'Hi, I’m Abdulkadir Işık.');
});

test('Both locales implement the exact same schema keys', () => {
  const getKeys = (obj: Record<string, unknown>, prefix = ''): string[] => {
    let keys: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
        keys = keys.concat(getKeys(v as Record<string, unknown>, fullKey));
      } else {
        keys.push(fullKey);
      }
    }
    return keys.sort();
  };

  const trKeys = getKeys(tr as unknown as Record<string, unknown>);
  const enKeys = getKeys(en as unknown as Record<string, unknown>);
  assert.deepEqual(trKeys, enKeys);
});
