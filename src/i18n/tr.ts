import type { TranslationSchema } from './types';

export const tr: TranslationSchema = {
  meta: {
    title: 'Ad Soyad | Yazılım Geliştirici',
    description: 'Ad Soyad - Yazılım Geliştirici portföyü. Fikirleri sade, güçlü ve kullanışlı dijital deneyimlere dönüştürüyorum.',
  },
  nav: {
    skipToContent: 'Ana içeriğe atla',
    home: 'Ana sayfa',
    projects: 'Projeler',
    languageSelectorLabel: 'Dil seçimi',
    menuToggleOpenAria: 'Menüyü aç',
    menuToggleCloseAria: 'Menüyü kapat',
  },
  hero: {
    availability: 'Yeni fikirlere açık',
    greetingTemplate: 'Merhaba, ben {name}.',
    role: 'Yazılım Geliştirici',
    intro: 'Fikirleri sade, güçlü ve kullanışlı dijital deneyimlere dönüştürüyorum.',
    viewProjects: 'Projelerimi incele',
    artworkAriaLabel: 'Dekoratif mor geometrik görsel',
  },
  techStrip: {
    label: 'Kişisel teknoloji alanları',
  },
  projects: {
    title: 'Seçilmiş projeler',
    allProjects: 'Tüm projeler',
    allProjectsDisabledTooltip: 'Bağlantı henüz eklenmedi',
    sampleBadge: 'Örnek proje',
    viewProject: 'İncele',
    viewProjectDisabledTooltip: 'Proje bağlantısı henüz eklenmedi',
    items: {
      analytics: {
        title: 'Analitik Panel',
        description: 'React ve D3.js ile geliştirdiğim veri görselleştirme dashboard\'u.',
      },
      tasks: {
        title: 'Görev Yönetimi',
        description: 'Node.js ve MongoDB kullanarak yapılandırdığım görev yönetim API\'si.',
      },
    },
  },
  common: {
    trLabel: 'Türkçe',
    enLabel: 'İngilizce',
  },
};
