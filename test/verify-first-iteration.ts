import test from 'node:test';
import assert from 'node:assert/strict';
import { tr } from '../src/i18n/tr.ts';
import { en } from '../src/i18n/en.ts';
import { portfolioData } from '../src/data/portfolio.ts';

test('Identity data adheres to specifications', () => {
  assert.equal(portfolioData.name, 'Ad Soyad');
  assert.equal(portfolioData.initials, 'AS');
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

test('Turkish translations match required texts', () => {
  assert.equal(tr.hero.availability, 'Yeni fikirlere açık');
  assert.equal(tr.hero.role, 'Yazılım Geliştirici');
  assert.equal(tr.hero.intro, 'Bilgisayar mühendisliği öğrencisiyim. React, TypeScript ve modern web teknolojileri üzerine çalışıyor, kişisel projeler ve araştırma alanlarımda gelişmeye devam ediyorum.');
  assert.equal(tr.hero.viewProjects, 'Projelerimi incele');
  assert.equal(tr.hero.contact, 'İletişime geç');
  assert.equal(tr.nav.home, 'Ana sayfa');
  assert.equal(tr.nav.about, 'Hakkımda');
  assert.equal(tr.nav.projects, 'Projeler');
  assert.equal(tr.nav.experience, 'Deneyim');
  assert.equal(tr.nav.contact, 'İletişim');
  assert.equal(tr.projects.title, 'Seçilmiş projeler');
  assert.equal(tr.projects.allProjects, 'Tüm projeler');
  assert.equal(tr.projects.sampleBadge, 'Örnek proje');
  assert.equal(tr.projects.items.portfolio.title, 'Portfolio Website');
  assert.equal(tr.projects.items.tubitak.title, 'TÜBİTAK 2209-A Projesi');
  assert.equal(tr.about.title, 'Hakkımda');
  assert.equal(tr.about.research.badge, 'TÜBİTAK 2209-A');
  assert.equal(tr.experience.title, 'Deneyim');
  assert.equal(tr.contact.title, 'İletişime geçin');
  assert.equal(tr.contact.emailButton, 'E-posta gönder');
  assert.equal(tr.footer.backToTop, 'Başa dön');
  assert.equal(tr.meta.title, 'Abdulkadir Işık | Yazılım Geliştirici Portföyü');
  const greeting = tr.hero.greetingTemplate.replace('{name}', portfolioData.name);
  assert.equal(greeting, 'Merhaba, ben Ad Soyad.');
});

test('English translations match required texts', () => {
  assert.equal(en.hero.availability, 'Open to new ideas');
  assert.equal(en.hero.role, 'Software Developer');
  assert.equal(en.hero.intro, 'I am a Computer Engineering student focused on React, TypeScript, and modern web technologies, continuing to grow through personal projects and research.');
  assert.equal(en.hero.viewProjects, 'View Projects');
  assert.equal(en.hero.contact, 'Get in touch');
  assert.equal(en.nav.home, 'Home');
  assert.equal(en.nav.about, 'About');
  assert.equal(en.nav.projects, 'Projects');
  assert.equal(en.nav.experience, 'Experience');
  assert.equal(en.nav.contact, 'Contact');
  assert.equal(en.projects.title, 'Featured Projects');
  assert.equal(en.projects.allProjects, 'All projects');
  assert.equal(en.projects.sampleBadge, 'Sample project');
  assert.equal(en.projects.items.portfolio.title, 'Portfolio Website');
  assert.equal(en.projects.items.tubitak.title, 'TÜBİTAK 2209-A Project');
  assert.equal(en.about.title, 'About Me');
  assert.equal(en.about.research.badge, 'TÜBİTAK 2209-A');
  assert.equal(en.experience.title, 'Experience');
  assert.equal(en.contact.title, 'Get in touch');
  assert.equal(en.contact.emailButton, 'Send an email');
  assert.equal(en.footer.backToTop, 'Back to top');
  assert.equal(en.meta.title, 'Abdulkadir Işık | Software Developer Portfolio');
  const greeting = en.hero.greetingTemplate.replace('{name}', portfolioData.name);
  assert.equal(greeting, 'Hi, I’m Ad Soyad.');
});

test('Both locales implement the exact same schema keys', () => {
  const getKeys = (obj: Record<string, unknown>, prefix = ''): string[] => {
    let keys: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'object' && v !== null) {
        keys = keys.concat(getKeys(v, fullKey));
      } else {
        keys.push(fullKey);
      }
    }
    return keys.sort();
  };

  const trKeys = getKeys(tr);
  const enKeys = getKeys(en);
  assert.deepEqual(trKeys, enKeys);
});
