# Yazılım Geliştirici Portföyü (İlk İterasyon)

Bu proje, kişisel yazılım geliştirici portföy web sitesinin **ilk iterasyon** (First Iteration) uygulamasıdır. Amacı, ölçeklenebilir, bakımı kolay ve modern bir frontend mimarisi kurarak kullanıcıya hem çalışan bir portföy temeli sunmak hem de sonraki iterasyonlarda genişletilmeye hazır bir yapı sağlamaktır.

---

## 1. İlk İterasyon Kapsamı (First-Iteration Scope)

Bu sürümde yalnızca onaylanan çekirdek temel ve ilk bölüm uygulanmıştır:

- **React 18 + TypeScript (Strict) + Vite** proje mimarisi.
- **Tasarım Tokenları & Global Stiller** (`tokens.css`, `globals.css`).
- **Merkezi Tip Tanımları & Örnek Veri** (`src/types/`, `src/data/portfolio.ts`).
- **Hafif Çift Dilli (TR / EN) İçerik Mimarisi** (harici kütüphane gerektirmeyen React Context tabanlı yapı).
- **Duyarlı Header & Logo** ("AS" monogramı, `#home` bağlantısı).
- **Erişilebilir Dil Değiştirici** (TR / EN butonları, `aria-pressed`, klavye erişimi).
- **Erişilebilir Mobil Menü** (`Escape` ile kapanma, odak yönetimi, `aria-expanded`, link tıklamasıyla kapanma).
- **Duyarlı Hero Bölümü** (Semantik `<h1>`, unvan, tanıtım paragrafı, turkuaz noktalı durum etiketi).
- **Yerel SVG / CSS Soyut Sanat Çalışması** (Referans görseldeki mor tonlu soyut formdan esinlenmiş, `aria-hidden` hafif vektörel illüstrasyon).
- **Dinamik Belge Üst Verileri (Metadata)** (`document.documentElement.lang`, `title`, `meta[name="description"]`).
- **Özel SVG Favicon** (`public/favicon.svg`).

### Kasıtlı Olarak Kapsam Dışı Bırakılan & Beklemede Olanlar (Pending)
İlk iterasyon yönergesi uyarınca aşağıdaki bölümler ve çağrı butonları henüz eklenmemiştir:
- **Projeler** ("Seçilmiş projeler" kartları)
- **Teknoloji Şeridi**
- **Hakkımda** ve **Teknoloji Setim**
- **Deneyim**
- **İletişim** ve **Footer**
- **Hero CTA Butonları**: "Projelerimi incele" ve "İletişime geç" butonları (olmayan bölümlere boş ya da geçersiz link vermemek adına bu iterasyonda atlanmış olup beklemededir).

---

## 2. Sistem Gereksinimleri

- **Node.js**: `v18.0.0` veya üzeri (Önerilen: LTS `v20.x` veya `v24.x`).
- **npm**: `v9.x` veya üzeri.

---

## 3. Kurulum ve Çalıştırma

Projeyi yerel ortamınızda ayağa kaldırmak için:

```bash
# Proje dizinine geçin
cd "C:\Users\Abdulkadir\Developer\projects\portfolio"

# Bağımlılıkları yükleyin
npm ci

# Geliştirme sunucusunu başlatın (http://localhost:3000)
npm run dev
```

### Mevcut NPM Komutları

| Komut | Açıklama |
| :--- | :--- |
| `npm run dev` | Yerel Vite geliştirme sunucusunu başlatır. |
| `npm run build` | TypeScript tip denetimi yapar ve üretim derlemesini (`dist/`) oluşturur. |
| `npm run preview` | Oluşturulan üretim derlemesini yerel olarak önizler. |
| `npm run lint` | ESLint ile kod kalitesi ve stil denetimi yapar. |
| `npm run typecheck` | TypeScript derleyicisi ile tip denetimi (`tsc --noEmit`) çalıştırır. |

---

## 4. Proje Klasör Yapısı

```
portfolio/
├── public/
│   └── favicon.svg               # "AS" monogramlı vektörel favicon
├── src/
│   ├── components/
│   │   ├── Header/               # Masaüstü/mobil uyumlu başlık ve logo
│   │   ├── LanguageSwitcher/     # TR / EN dil değiştirici buton grubu
│   │   └── MobileNav/            # Açılır mobil navigasyon ve klavye etkileşimi
│   ├── sections/
│   │   └── Hero/                 # Karşılama, unvan, durum rozeti ve dekoratif sanat
│   ├── data/
│   │   └── portfolio.ts          # Çevrilmeyen kimlik verisi (Ad, monogram, bağlantılar)
│   ├── i18n/
│   │   ├── types.ts              # TranslationSchema ve Locale tipleri
│   │   ├── tr.ts                 # Türkçe metin çevirileri
│   │   ├── en.ts                 # İngilizce metin çevirileri
│   │   ├── LanguageContext.ts    # React Context tanımı
│   │   ├── LanguageProvider.tsx  # Kalıcılık ve metadata senkronizasyonu
│   │   └── useLanguage.ts        # Dil tüketimi için custom hook
│   ├── styles/
│   │   ├── tokens.css            # Renk, tipografi, aralık ve gölge değişkenleri
│   │   └── globals.css           # CSS sıfırlama, fontlar, atlama linki ve erişilebilirlik
│   ├── types/
│   │   └── portfolio.ts          # Portföy kimlik ve veri modelleri
│   ├── App.tsx                   # Kök bileşen ve semantic iskelet
│   └── main.tsx                  # Giriş noktası ve StrictMode
├── eslint.config.js              # ESLint yapılandırması
├── index.html                    # Varsayılan HTML şablonu (tr)
├── package.json                  # Bağımlılıklar ve scriptler
├── tsconfig.json                 # TypeScript kök yapılandırması
├── tsconfig.app.json             # Uygulama kodları için TS yapılandırması
├── tsconfig.node.json            # Vite ve Node araçları için TS yapılandırması
└── vite.config.ts                # Vite yapılandırması
```

---

## 5. Kişiselleştirme ve İçerik Yönetimi

### Kimlik Bilgilerini Değiştirme
Kişisel ad, baş harfler ve sosyal medya/iletişim bağlantıları `src/data/portfolio.ts` dosyasından yönetilir:
```ts
export const portfolioData: PortfolioIdentity = {
  name: 'Ad Soyad', // Kendi adınızı buraya yazın
  initials: 'AS',   // Monogramınızı buraya yazın
  email: undefined,
  // ...
};
```

### Çevirileri Düzenleme
- Türkçe metinler: `src/i18n/tr.ts`
- İngilizce metinler: `src/i18n/en.ts`
- Çeviri şeması (`src/i18n/types.ts`) sayesinde TypeScript, eksik veya hatalı anahtarları anında yakalar.

### Dil Kalıcılığı ve Sıfırlama (Locale Persistence)
- Seçilen dil tarayıcının `localStorage` alanında `portfolio.locale` anahtarıyla saklanır.
- Sayfa yenilendiğinde saklanan geçerli değer (`tr` veya `en`) otomatik yüklenir.
- Dil tercihini sıfırlamak için tarayıcı geliştirici konsolunda:
  ```js
  localStorage.removeItem('portfolio.locale');
  location.reload();
  ```
  çalıştırmak yeterlidir.

---

## 6. Bilinen Sınırlamalar ve Sonraki Adımlar

- Bu sürüm sadece ilk iterasyondur; sonraki iterasyonlarda Projeler, Hakkımda, Teknoloji Listesi, İletişim kartı ve Footer eklenecektir.
- Hero bölümündeki dekoratif görsel saf CSS/SVG kullanılarak oluşturulmuş olup harici 3D veya WebGL motoru gerektirmez.
