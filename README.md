# Abdulkadir Işık — Kişisel Portföy Web Sitesi

Modern, duyarlı ve Türkçe/İngilizce destekli kişisel yazılım geliştirici portföy web sitesi. React, TypeScript, Vite ve Tailwind CSS yaklaşımıyla geliştirilmektedir.

## Genel Bakış

Bu proje, yazılım geliştirme becerilerimi, projelerimi, araştırma ilgi alanlarımı ve deneyimimi tek bir erişilebilir web arayüzünde sunmayı amaçlar.

Proje aşamalı olarak geliştirilmektedir. Her iterasyonda yeni bir bölüm, iyileştirme veya erişilebilirlik özelliği eklenmektedir.

## Teknolojiler

- React 18
- TypeScript (Strict Mode)
- Vite
- CSS Custom Properties
- React Context
- ESLint
- Git & GitHub

## Öne Çıkan Özellikler

- Türkçe / İngilizce çift dil desteği
- Dil tercihinin `localStorage` ile kalıcı hâle getirilmesi
- Duyarlı header, mobil menü ve hero bölümü
- Erişilebilir dil değiştirici ve mobil navigasyon
- Seçilmiş projeler bölümü
- Teknoloji şeridi
- Hakkımda, araştırma ilgi alanları ve eğitim bölümü
- Gruplanmış deneyim bölümü
- Semantik HTML yapısı ve klavye erişimi
- Ölçeklenebilir bileşen ve bölüm mimarisi

## Proje Durumu

Proje aktif olarak geliştirilmektedir.

Tamamlanan ana aşamalar:

- Temel proje mimarisi, tasarım tokenları ve global stiller
- Çift dilli içerik mimarisi
- Header, mobil menü ve hero bölümü
- Seçilmiş projeler bölümü
- Teknoloji şeridi
- Hakkımda, araştırma ve eğitim bölümleri
- Gruplanmış deneyim bölümü

Sonraki aşamalarda iletişim bölümü, footer, proje detay sayfaları ve canlı yayın süreçleri planlanmaktadır.

## Kurulum

Gereksinimler:

- Node.js v18 veya üzeri
- npm v9 veya üzeri

Projeyi yerel ortamda çalıştırmak için:

```bash
git clone [https://github.com/Abdulkadir-isk/portfolio.git](https://github.com/Abdulkadir-isk/portfolio.git)
cd portfolio
npm ci
npm run dev
```

Geliştirme sunucusu varsayılan olarak şu adreste çalışır:

```text
http://localhost:3000
```

## Kullanılabilir Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | TypeScript tip denetimi yapar ve üretim derlemesini oluşturur |
| `npm run preview` | Üretim derlemesini yerel olarak önizler |
| `npm run lint` | ESLint denetimini çalıştırır |
| `npm run typecheck` | TypeScript tip denetimini çalıştırır |

## Proje Yapısı

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── LanguageSwitcher/
│   │   └── MobileNav/
│   ├── sections/
│   │   ├── Hero/
│   │   ├── FeaturedProjects/
│   │   ├── TechStrip/
│   │   ├── About/
│   │   └── Experience/
│   ├── data/
│   ├── i18n/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## İçerik Yönetimi

Kişisel bilgiler, sosyal medya bağlantıları ve e-posta gibi kimlik verileri `src/data/portfolio.ts` dosyasında tutulur.

Türkçe metinler `src/i18n/tr.ts`, İngilizce metinler ise `src/i18n/en.ts` dosyalarında yönetilir.

## Lisans

Bu proje kişisel portföy amaçlı geliştirilmiştir.