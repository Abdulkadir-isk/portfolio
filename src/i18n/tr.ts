import type { TranslationSchema } from './types';

export const tr: TranslationSchema = {
  meta: {
    title: 'Abdulkadir Işık | Yazılım Geliştirici Portföyü',
    description: 'React, TypeScript ve modern web teknolojileriyle geliştirilen kişisel yazılım geliştirici portföyü.',
  },
  nav: {
    skipToContent: 'Ana içeriğe atla',
    home: 'Ana sayfa',
    about: 'Hakkımda',
    projects: 'Projeler',
    experience: 'Deneyim',
    contact: 'İletişim',
    languageSelectorLabel: 'Dil seçimi',
    menuToggleOpenAria: 'Menüyü aç',
    menuToggleCloseAria: 'Menüyü kapat',
  },
  hero: {
    availability: 'Yeni fikirlere açık',
    greetingTemplate: 'Merhaba, ben {name}.',
    role: 'Yazılım Geliştirici',
    intro: 'Bilgisayar mühendisliği öğrencisiyim. React, TypeScript ve modern web teknolojileri üzerine çalışıyor, kişisel projeler ve araştırma alanlarımda gelişmeye devam ediyorum.',
    viewProjects: 'Projelerimi incele',
    contact: 'İletişime geç',
    artworkAriaLabel: 'Dekoratif mor geometrik görsel',
  },
  techStrip: {
    label: 'Kişisel teknoloji alanları',
    coreBadge: 'Güçlü',
    learningBadge: 'Öğreniliyor',
  },
  projects: {
    title: 'Seçilmiş projeler',
    allProjects: 'Tüm projeler',
    allProjectsDisabledTooltip: 'Bağlantı henüz eklenmedi',
    sampleBadge: 'Örnek proje',
    viewProject: 'İncele',
    viewProjectDisabledTooltip: 'Proje bağlantısı henüz eklenmedi',
    items: {
      portfolio: {
        title: 'Portfolio Website',
        description: 'React, TypeScript ve Vite ile geliştirilen, Türkçe/İngilizce destekli kişisel yazılım geliştirici portföy web sitesi.',
        technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
        viewButton: 'GitHub’da incele',
        statusBadge: 'Geliştirme aşamasında',
      },
      tubitak: {
        title: 'TÜBİTAK 2209-A Projesi',
        description: 'TÜBİTAK 2209-A kapsamında onaylanan üniversite öğrencisi araştırma projesi. Proje çalışmaları yakında başlayacaktır.',
        technologies: ['Araştırma'],
        statusBadge: 'Onaylandı — Yakında',
      },
    },
  },
  about: {
    title: 'Hakkımda',
    bioParagraphs: [
      'İnönü Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Java, Python ve Kotlin kullanarak yazılım mühendisliği, yapay zekâ ve kullanıcı odaklı mobil uygulama geliştirme alanlarına odaklanıyorum.',
      'Şu anda TÜBİTAK 2209-A programı kapsamında derin öğrenme üzerine araştırma yürütüyorum. Bununla birlikte Huawei Student Developers (HSD) topluluğuna aktif katkı sağlıyor ve Habitat Derneği bünyesinde gençlere görsel programlama eğitimleri vererek gönüllü çalışmalarda bulunuyorum.',
      'Yapay zekâ ve mobil teknolojileri bir araya getirerek yenilikçi ve ölçeklenebilir yazılım çözümleri üretmeye odaklanan analitik bir problem çözücüyüm.',
    ],
    research: {
      title: 'Araştırma',
      badge: 'TÜBİTAK 2209-A',
      description: 'TÜBİTAK 2209-A kapsamında derin öğrenme üzerine araştırma yürütülüyor.',
    },
    skills: {
      coreTitle: 'Güçlü olduğum teknolojiler',
      coreItems: ['Python', 'Java', 'Kotlin'],
      learningTitle: 'Öğrenmekte olduğum teknolojiler',
      learningItems: ['React', 'SQL'],
      interestsTitle: 'İlgi alanları',
      interestsItems: ['Yapay Zekâ', 'Makine Öğrenmesi', 'Mobil Uygulama Geliştirme'],
    },
    education: {
      title: 'Eğitim',
      degree: 'Bilgisayar Mühendisliği Lisansı',
      university: 'İnönü Üniversitesi',
      dates: '08/2023 – 07/2028',
      location: 'Malatya, Türkiye',
    },
  },
  experience: {
    title: 'Deneyim',
    certificateLabel: 'Sertifika',
    organizations: {
      softwarePersona: {
        name: 'Software Persona',
        roles: {
          intern: {
            title: 'Software Engineering Intern',
            dates: '02/2026 – 03/2026',
            location: 'İstanbul, Türkiye (Uzaktan)',
            bullets: [
              'JavaScript ile web bileşeni geliştirme, SQL ile veritabanı modelleme ve Android/iOS için mobil uygulama prototipleme dahil olmak üzere çeşitli teknik alanlarda bağımsız projeler geliştirdi.',
              'Güçlü analitik problem çözme becerileri, modüler geliştirme yetkinliği ve yeni teknolojilere hızla uyum sağlama çevikliği sergiledi.',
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
            location: 'Malatya, Türkiye',
            bullets: [
              'Ekip içi görev dağılımını, içerik üretim takvimlerini ve yayın standartlarını yönetti.',
              'Revizyon iş akışlarını optimize etmek için departmanlar arası koordinasyonu sağlayarak etkinliklerin çekim ve kurgu süreçlerini yönetti.',
              'Stratejik içerik yönetimiyle topluluğun dijital marka görünürlüğünü başarıyla artırdı.',
            ],
          },
          member: {
            title: 'Social Media and Design Team Member',
            dates: '01/2026 – Günümüz',
            location: 'Malatya, Türkiye',
            bullets: [
              'Topluluk etkinliklerinde fotoğraf ve video çekimleri gerçekleştirdi; ortak kurgu ve post-prodüksiyon iş akışlarını koordine etti.',
              'Sosyal medya platformları için görsel materyaller ve etkinlik duyuruları tasarladı.',
              'Hızlı revizyonlar için modüler tasarım şablonları geliştirerek içerik üretimini hızlandırdı ve genel etkileşimi artırdı.',
            ],
          },
        },
      },
      habitat: {
        name: 'Habitat Association',
        roles: {
          ai: {
            title: 'Artificial Intelligence Tools Instructor',
            dates: '12/2025 – Günümüz',
            location: 'Türkiye',
            bullets: [
              'Ortaokul ve lise öğrencileri için pratik yapay zekâ araçlarına yönelik seviyeye uygun eğitim modülleri ve sunumlar tasarladı.',
              'Prompt mühendisliği, üretken yapay zekâ uygulamaları ve sorumlu dijital okuryazarlık odaklı okul atölyeleri gerçekleştirdi.',
              'Öğrencilerin akademik ve kişisel gelişimleri için geleceğe hazır yapay zekâ yetkinlikleri kazanmalarını sağlayan etkileşimli öğrenme oturumları yürüttü.',
            ],
          },
          scratch: {
            title: 'Scratch Instructor',
            dates: '01/2025 – Günümüz',
            location: 'Türkiye',
            bullets: [
              'İlkokul öğrencilerine yönelik Scratch kullanarak etkileşimli görsel programlama eğitimleri verdi.',
              'Temel algoritmik düşünme, mantık ve erken STEM temellerini öğretmek için özel sunum materyalleri ve yapılandırılmış ders planları hazırladı.',
              'Çeşitli okullarda yüz yüze eğitim oturumları düzenleyerek öğrencilere kendi etkileşimli oyunlarını ve animasyonlarını tasarlama sürecinde rehberlik etti.',
            ],
          },
        },
      },
    },
  },
  contact: {
    title: 'İletişime geçin',
    description: 'Yeni projeler, iş birlikleri veya yazılım geliştirme fırsatları için bana ulaşabilirsiniz.',
    emailButton: 'E-posta gönder',
    linkedinButton: 'LinkedIn profilimi görüntüle',
    githubButton: 'GitHub projelerimi incele',
  },
  footer: {
    copyrightTemplate: '© {year} Abdulkadir Işık. Tüm hakları saklıdır.',
    backToTop: 'Başa dön',
  },
  common: {
    trLabel: 'Türkçe',
    enLabel: 'İngilizce',
  },
};
