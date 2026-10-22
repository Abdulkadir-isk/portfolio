import test from 'node:test';
import assert from 'node:assert/strict';
import { tr } from '../src/i18n/tr.ts';
import { en } from '../src/i18n/en.ts';
import { portfolioData } from '../src/data/portfolio.ts';

test('Identity data adheres to specifications', () => {
  assert.equal(portfolioData.name, 'Ad Soyad');
  assert.equal(portfolioData.initials, 'AS');
  assert.equal(portfolioData.email, undefined);
  assert.equal(portfolioData.githubUrl, undefined);
  assert.equal(portfolioData.linkedinUrl, undefined);
  assert.equal(portfolioData.siteUrl, undefined);
  assert.equal(portfolioData.allProjectsUrl, undefined);
  assert.equal(portfolioData.projects.length, 2);
  assert.equal(portfolioData.projects[0].isSample, true);
  assert.equal(portfolioData.projects[1].isSample, true);
  assert.deepEqual(portfolioData.experience, []);
});

test('Turkish translations match required texts', () => {
  assert.equal(tr.hero.availability, 'Yeni fikirlere açık');
  assert.equal(tr.hero.role, 'Yazılım Geliştirici');
  assert.equal(tr.hero.intro, 'Fikirleri sade, güçlü ve kullanışlı dijital deneyimlere dönüştürüyorum.');
  assert.equal(tr.hero.viewProjects, 'Projelerimi incele');
  assert.equal(tr.nav.home, 'Ana sayfa');
  assert.equal(tr.nav.projects, 'Projeler');
  assert.equal(tr.projects.title, 'Seçilmiş projeler');
  assert.equal(tr.projects.allProjects, 'Tüm projeler');
  assert.equal(tr.projects.sampleBadge, 'Örnek proje');
  assert.equal(tr.meta.title, 'Ad Soyad | Yazılım Geliştirici');
  const greeting = tr.hero.greetingTemplate.replace('{name}', portfolioData.name);
  assert.equal(greeting, 'Merhaba, ben Ad Soyad.');
});

test('English translations match required texts', () => {
  assert.equal(en.hero.availability, 'Open to new ideas');
  assert.equal(en.hero.role, 'Software Developer');
  assert.equal(en.hero.intro, 'I turn ideas into simple, robust, and useful digital experiences.');
  assert.equal(en.hero.viewProjects, 'View Projects');
  assert.equal(en.nav.home, 'Home');
  assert.equal(en.nav.projects, 'Projects');
  assert.equal(en.projects.title, 'Featured Projects');
  assert.equal(en.projects.allProjects, 'All projects');
  assert.equal(en.projects.sampleBadge, 'Sample project');
  assert.equal(en.meta.title, 'Ad Soyad | Software Developer');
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
