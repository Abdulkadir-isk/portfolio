# Yazılım Geliştirici Portföyü — Proje İlerleme Raporu

**Rapor sürümü:** 4.0  
**Son güncelleme:** 30 Ekim 2026  
**Mevcut durum:** İterasyon 1, 2, 3, 4, 5A, 5B, 6, 7, 8, 9, 10 ve 10B tamamlandı.  
**Sonraki aşama:** İterasyon 11 — Kalan arayüz eksikleri, içerik tamamlama ve yayına hazırlık.

## Proje Durumu Özeti

| İterasyon | Durum | Özet |
|---|---|---|
| 1 | Tamamlandı | Temel altyapı, TR/EN dil desteği, Header, mobil menü ve Hero bölümü kuruldu; ilk commit yapıldı. |
| 2 | Tamamlandı | Hero iyileştirildi; TechStrip ve Projeler bölümü eklendi; navigasyon ve TR/EN destek güncellendi. |
| 3 | Tamamlandı | Hakkımda, TÜBİTAK araştırma vurgusu, eğitim, teknoloji kategorileri ve gruplanmış deneyimler eklendi. |
| 4 | Tamamlandı | İletişim bölümü, kopyalanabilir e-posta alanı, Footer bileşeni, Hero CTA bağlantıları, Header/MobileNav tam navigasyonu eklendi. |
| 5A | Tamamlandı | Gerçek proje içerikleri, Hero metni kişiselleştirmesi, SEO ve meta optimizasyonları yapıldı. |
| 5B | Tamamlandı | Tipografi hiyerarşisi, bölüm boşlukları, kart/buton mikro etkileşimleri, responsive denge ve erişilebilirlik iyileştirmeleri yapıldı. |
| 6 | Tamamlandı | Karbon–Kırmızı temel görünüm değerlendirildi; referans tabanlı renk ve yüzey denemeleri yapıldı. |
| 7 | Tamamlandı | Karbon–Kırmızı temel görünüm uygulandı; kömür zemin, grafit kartlar ve kiremit kırmızısı vurgu sistemi kuruldu. |
| 8 | Tamamlandı | AI. kişisel kimliği, açılış animasyonu, proje vitrini, etkileşimli yetenekler paneli ve üç sekmeli eğitim/sertifika/aktiviteler bölümü eklendi. |
| 9 | Tamamlandı | Sabit üst menü, kayan aktif bölüm göstergesi, proje geçiş efektleri, ScrollReveal, isim güncellemesi, renkli teknoloji logoları, yerleşim dengesi, kompakt iletişim bölümü ve yuvarlak profil fotoğrafı uygulandı. |
| 10 | Tamamlandı | Referans esaslı menü switch davranışı düzeltildi; yerleşim, bölüm ritmi ve görsel hiyerarşi iyileştirildi. |
| 10B | Tamamlandı | Ayrı Hakkımda bölümü kaldırıldı; birleşik Tanıtım/Overview bölümü oluşturuldu ve sade açılış/landing bölümü eklendi. |
| 11 | Planlandı | Kalan arayüz eksikleri, gerçek iletişim bilgileri, içerik tamamlama, kalite kontrolleri ve yayına hazırlık. |

---

## 1. Sabit Proje Bilgileri

### 1.1. Proje Tanımı

- **Proje adı:** Yazılım Geliştirici Portföyü
- **Proje sahibi:** Abdulkadir Işık
- **Proje amacı:** Türkçe ve İngilizce kullanılabilen, modern, duyarlı ve erişilebilir bir kişisel yazılım geliştirici portföyü oluşturmak.
- **Hedef kullanıcı:** Portföy sahibi olan yazılım geliştiricisi.
- **Hedef diller:** Türkçe ve İngilizce.
- **Hedef cihazlar:** Masaüstü, tablet ve mobil tarayıcılar.

### 1.2. Kalıcı Proje Konumu

Projenin kalıcı çalışma klasörü aşağıdaki konumdadır:

```text
C:\Users\Abdulkadir\Developer\projects\portfolio
```

Bu klasör, projenin tek geçerli çalışma alanı olarak kabul edilir.

### 1.3. Referans Dosyaları

Proje referansları aşağıdaki klasörde tutulur:

```text
C:\Users\Abdulkadir\Developer\projects\portfolio\references
```

`references/` klasörü proje dokümantasyonu ve tasarım referansları için kullanılır. Bu klasör `.gitignore` dosyasına eklenmiştir; Git tarafından takip edilmez, ancak diskte korunur.

### 1.4. Teknoloji ve Mimari Kararları

| Alan | Karar |
|---|---|
| Arayüz kütüphanesi | React |
| Dil | TypeScript |
| Derleme aracı | Vite |
| Stil yaklaşımı | CSS Modules |
| Tasarım değişkenleri | Merkezi CSS değişkenleri |
| Dil yönetimi | Harici i18n kütüphanesi olmadan Context tabanlı hafif yapı |
| Veri yönetimi | Tipli TypeScript veri dosyaları |
| Test altyapısı | Vitest |
| Sürüm kontrolü | Git |
| Uzak depo | GitHub |
| Yayın | Henüz yapılmadı |

### 1.5. Güncel Tasarım Yönelimi

- Karbon–Kırmızı tema: `#0D0D0D` zemin, `#1A1A1A` kart yüzeyleri, `#F3F5F9` ana metin, `#B8BDD0` ikincil metin ve `#BA2D0B` ana aksiyon vurgusu.
- Nötr koyu zemin üzerine sınırlı ve kontrollü kırmızı vurgu.
- Grafit kart yüzeyleri, ince kenarlıklar ve hafif derinlik.
- Aşırı parlama, neon çerçeve, hareketli arka plan veya yoğun gradyan kullanılmaması.
- `prefers-reduced-motion` tercihine saygı gösteren kısa ve kontrollü mikro etkileşimler.
- Masaüstünde çok sütunlu, mobilde tek sütunlu duyarlı düzen.
- Harici 3D motoru veya WebGL kullanılmaması.
- Kişisel kimlik olarak “Abdulkadir Işık” ismi ve “AI.” monogramı.

### 1.6. Çalışma Yöntemi

Proje, kapsamı belirlenmiş iterasyonlar hâlinde geliştirilir. Her iterasyonda şu akış izlenir:

1. İterasyonun kapsamı ve kabul kriterleri belirlenir.
2. Antigravity’ye ilgili aşamanın talimatı verilir.
3. Uygulama yapılır.
4. Antigravity tarafından uygulama ve kontrol sonuçları raporlanır.
5. Kullanıcı uygulamayı tarayıcıda inceler.
6. Gereken düzeltmeler belirlenir ve onaylanır.
7. Durum belgeleri güncellenir.
8. Uygun noktada Git commit’i oluşturulur.
9. İterasyon bu rapora “tamamlanan işler” olarak eklenir.

Aşağıdaki ilkeler benimsenmiştir:

- Kod incelemesi, otomatik komut sonuçları ve kullanıcı tarafından yapılan tarayıcı kontrolleri ayrı ayrı belirtilir.
- Yapılmayan veya araç eksikliği nedeniyle yapılamayan kontroller başarılı kabul edilmez.
- Gerçek kişisel bilgi, proje, deneyim veya sosyal bağlantı sağlanmadıkça uydurma içerik eklenmez.
- Planlanan işler, tamamlanmış işler gibi raporlanmaz.
- Her iterasyonun sonunda bu rapor güncellenir.

### 1.7. Mevcut Proje Durumu

| Konu | Durum |
|---|---|
| Aktif dal | `main` |
| Güncel kod commit’i | `20e9cd8` |
| İterasyon 1–10B | Tamamlandı |
| GitHub bağlantısı | Kuruldu |
| GitHub’a gönderim | Henüz yapılmadı |
| Canlı yayın | Yapılmadı |
| AI asistanı | Planlandı; henüz uygulanmadı |
| `design/green-orange` dalı | `main`’e merge edildi; henüz silinmedi |

---

## 2. Tamamlanan İterasyon 1

### 2.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Temel Altyapı, Dil Desteği ve İlk Ekran |
| Durum | Tamamlandı |
| Kapsam | Proje kurulumu, tasarım temeli, TR/EN dil desteği, Header, mobil menü, Hero bölümü |
| Sonuç | Temel portföy altyapısı ve Hero ekranı çalışır durumda |

### 2.2. Yapılan İşler

- React, TypeScript ve Vite tabanlı uygulama oluşturuldu.
- CSS Modules ile bileşen bazlı stil yapısı kuruldu.
- Merkezi tasarım değişkenleri `tokens.css` dosyasında tanımlandı.
- Context tabanlı hafif TR/EN dil yönetimi kuruldu.
- Header, dil seçici, mobil menü ve Hero bölümü oluşturuldu.
- `prefers-reduced-motion` desteği eklendi.
- İlk commit `3761c4e` olarak `main` dalında oluşturuldu.

### 2.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- TR/EN dil geçişi, mobil menü davranışı ve temel responsive görünüm kullanıcı tarafından doğrulandı.

---

## 3. Tamamlanan İterasyon 2

### 3.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Hero İyileştirmesi, Teknoloji Şeridi ve Projeler Bölümü |
| Durum | Tamamlandı |
| Kapsam | Hero iyileştirmesi, TechStrip, Projeler bölümü, navigasyon güncellemesi, TR/EN çeviriler ve veri modeli |
| Sonuç | Otomatik kontroller ve kullanıcı tarayıcı kontrolleri başarılı |

### 3.2. Yapılan İşler

- Hero bölümü iyileştirildi ve `#projects` hedefli CTA butonu eklendi.
- TechStrip bölümü eklendi.
- Projeler bölümü ve proje kartı bileşeni oluşturuldu.
- Header ve mobil menüye Projeler bağlantısı eklendi.
- TR/EN çeviri yapısı ve tipli veri modeli güncellendi.

### 3.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- TR/EN geçişi, proje bölümüne erişim ve responsive düzen kullanıcı tarafından doğrulandı.

---

## 4. Tamamlanan İterasyon 3

### 4.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Hakkımda, Araştırma, Eğitim ve Deneyim Bölümleri |
| Durum | Tamamlandı |
| Kapsam | Hakkımda, TÜBİTAK araştırma vurgusu, eğitim, teknoloji kategorileri, deneyim grupları, navigasyon ve TR/EN destek |
| Sonuç | Otomatik kontroller ve kullanıcı tarayıcı kontrolleri başarılı |

### 4.2. Yapılan İşler

- Hakkımda bölümü, TÜBİTAK 2209-A araştırma vurgusu, eğitim bilgisi ve teknoloji kategorileri eklendi.
- Deneyimler Software Persona, HSD İnönü ve Habitat Association gruplarına göre yapılandırıldı.
- Gerçek Google Drive sertifika bağlantıları eklendi.
- Header ve mobil menü güncellendi.
- TR/EN çeviri yapısı genişletildi.

### 4.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Yeni bölümler, sertifika bağlantıları ve responsive görünüm kullanıcı tarafından doğrulandı.

---

## 5. Tamamlanan İterasyon 4

### 5.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | İletişim, Footer ve Navigasyon Tamamlama |
| Durum | Tamamlandı |
| Kapsam | İletişim bölümü, kopyalanabilir e-posta alanı, Footer, Hero CTA bağlantıları, Header/MobileNav navigasyonu |
| Sonuç | Otomatik kontroller ve kullanıcı tarayıcı kontrolleri başarılı |

### 5.2. Yapılan İşler

- `#contact` hedefli İletişim bölümü oluşturuldu.
- `mailto:` tabanlı e-posta bağlantısı ve kopyalanabilir e-posta alanı eklendi.
- LinkedIn ve GitHub bağlantıları güvenli dış bağlantı olarak yapılandırıldı.
- Footer bileşeni, telif satırı, sosyal bağlantılar ve başa dön bağlantısı eklendi.
- Header ve mobil menüye İletişim bağlantısı eklendi.
- Hero CTA butonları ilgili bölümlere bağlandı.

### 5.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- TR/EN geçişi, iletişim bölümü, Footer ve navigasyon kullanıcı tarafından doğrulandı.

---

## 6. Tamamlanan İterasyon 5A

### 6.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Gerçek Projeler ve İçerik Dürüstlüğü |
| Durum | Tamamlandı |
| Kapsam | Gerçek proje içerikleri, Hero kişiselleştirmesi, SEO ve meta optimizasyonları |
| Sonuç | Örnek proje verileri kaldırıldı; gerçek proje içerikleri eklendi |

### 6.2. Yapılan İşler

- Örnek analitik panel ve görev yönetimi projeleri kaldırıldı.
- Portfolio Website ve TÜBİTAK 2209-A gerçek proje içerikleri eklendi.
- Portfolio Website kartına GitHub bağlantısı eklendi.
- TÜBİTAK 2209-A kartına onay durumu rozeti eklendi.
- Hero metni Abdulkadir Işık’ın gerçek akademik ve teknik odağına göre güncellendi.
- `index.html` başlığı, meta açıklaması ve dinamik dil desteği güncellendi.

### 6.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Gerçek proje içerikleri, GitHub bağlantısı ve SEO güncellemeleri doğrulandı.

---

## 7. Tamamlanan İterasyon 5B

### 7.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Görsel Rafinasyon, Tipografi ve Mikro Etkileşimler |
| Durum | Tamamlandı |
| Kapsam | Tipografi, bölüm boşlukları, kart/buton mikro etkileşimleri, responsive denge ve erişilebilirlik |
| Sonuç | Görsel hiyerarşi ve responsive denge iyileştirildi |

### 7.2. Yapılan İşler

- Bölüm başlıkları, Hero hiyerarşisi ve paragraf genişlikleri standartlaştırıldı.
- Ritmik boşluk sistemi genişletildi.
- Proje kartları, butonlar, teknoloji etiketleri ve Footer için mikro etkileşimler eklendi.
- Klavye odak görünürlüğü ve `prefers-reduced-motion` desteği güçlendirildi.
- 320px–1440px aralığında yatay taşma kontrolü yapıldı.

### 7.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Responsive görünüm ve mikro etkileşimler kullanıcı tarafından doğrulandı.

---

## 8. Tamamlanan İterasyon 6

### 8.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Referans Esaslı Renk ve Yüzey Denemeleri |
| Durum | Tamamlandı |
| Kapsam | Referans site incelemesi, Karbon–Çelik ve Karbon–Kırmızı karşılaştırma önizlemesi |
| Sonuç | Karbon–Kırmızı tasarım yönü kullanıcı tarafından seçildi |

### 8.2. Yapılan İşler

- Referans site kaynak dosyaları üzerinden renk, kart, kenarlık ve animasyon tanımları incelendi.
- `preview-comparison.html` dosyası ile Karbon–Çelik ve Karbon–Kırmızı seçenekleri karşılaştırıldı.
- Karbon–Kırmızı yönü kullanıcı tarafından tercih edildi.

### 8.3. Karar

- Kömür siyahı zemin, grafit kartlar, açık nötr metinler ve kiremit kırmızısı ana buton vurgusu benimsendi.
- Referans site birebir kopyalanmadı; yalnızca görsel atmosfer ve yerleşim mantığından yararlanıldı.

---

## 9. Tamamlanan İterasyon 7

### 9.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Karbon–Kırmızı Temel Görünümün Uygulanması |
| Durum | Tamamlandı |
| Kapsam | Renk sistemi, kart yüzeyleri, metin hiyerarşisi ve temel görsel derinlik |
| Sonuç | Karbon–Kırmızı tema portföye uygulandı |

### 9.2. Yapılan İşler

- Ana zemin `#0D0D0D`, kart yüzeyleri `#1A1A1A`, ana metin `#F3F5F9`, ikincil metin `#B8BDD0` ve ana vurgu `#BA2D0B` olarak tanımlandı.
- Lacivert ve yeşil deneme yüzeyleri nötr Karbon–Kırmızı yapıya uyumlandırıldı.
- Hafif radyal arka plan derinliği ve ince kart kenarlıkları eklendi.
- Aşırı parlama, neon çerçeve ve hareketli arka plan kullanılmadı.

### 9.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Renk temasının temel bölümlerde tutarlı çalıştığı doğrulandı.

---

## 10. Tamamlanan İterasyon 8

### 10.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | AI. Kimliği, Açılış Animasyonu, Proje Vitrini, Yetenekler Paneli ve Credentials Sekmeleri |
| Durum | Tamamlandı |
| Kapsam | Karbon–Kırmızı temel, görsel atmosfer, yeni etkileşimler ve yapısal bölüm güncellemeleri |
| Sonuç | Yeni etkileşimli portföy yapısı kuruldu |

### 10.2. Yapılan İşler

- “Abdulkadir Işık” kimliği ve “AI.” kişisel monogramı siteye uygulandı.
- `IntroSplash` bileşeni ile kısa, atlanabilir açılış animasyonu eklendi.
- `sessionStorage` ile açılış animasyonunun gereksiz tekrarı engellendi.
- `prefers-reduced-motion` desteği korundu.
- Projeler bölümü, sayfa kaydırmasını ele geçirmeden çalışan yatay vitrin yapısına dönüştürüldü.
- Yetenekler bölümünde teknoloji logolarına tıklandığında ilgili detay kartlarının açılması sağlandı.
- Eğitim, Sertifikalar ve Topluluk Aktiviteleri için üç sekmeli `Credentials` bölümü eklendi.
- Gerçek Google Drive sertifika bağlantıları korundu; eksik içerik için boş durum tasarımı kullanıldı.
- Hero’daki soyut ribbon vektörü kaldırıldı ve profil fotoğrafı için görsel alan oluşturuldu.

### 10.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Canlı tarayıcı otomasyonu bulunmadığı için bazı görsel ve etkileşimli kontroller kullanıcı incelemesine bırakıldı.

---

## 11. Tamamlanan İterasyon 9

### 11.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Arayüz İyileştirmeleri ve Mikro Etkileşimler |
| Durum | Tamamlandı |
| Kapsam | Sabit menü, menü geçişleri, proje geçiş efektleri, ScrollReveal, isim güncellemesi, renkli logolar, yerleşim dengesi, iletişim düzeni ve yuvarlak profil fotoğrafı |
| Sonuç | Arayüz daha akıcı, dengeli ve kişisel hâle getirildi |

### 11.2. Yapılan İşler

- Üst menü `position: sticky` ile sabitlendi.
- Masaüstü ve mobil menülerde aktif bölümü gösteren kayan switch göstergesi eklendi.
- Projeler bölümünde kısa fade-in/fade-out geçişleri ve merkez odaklı vitrin düzeni uygulandı.
- `ScrollReveal` bileşeni ile bölümlerin kaydırıldıkça tek seferlik yumuşak şekilde görünmesi sağlandı.
- “Ad Soyad” ve “AS” yer tutucuları “Abdulkadir Işık” ve “AI.” ile değiştirildi.
- Python, Java, Kotlin ve React için resmî renkli teknoloji ikonları kullanıldı.
- SQL için resmî marka logosu bulunmadığından nötr, markasız veritabanı yer tutucu ikonu kullanıldı.
- İçerik genişliği, kenar boşlukları ve bölüm hizalamaları dengelendi.
- İletişim bölümü kompakt forma getirildi.
- Hero’daki profil fotoğrafı yuvarlak çerçeveye alındı.

### 11.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Canlı tarayıcı otomasyonu bulunmadığı için görsel yerleşim, menü davranışı ve etkileşimler kullanıcı incelemesine bırakıldı.

---

## 12. Tamamlanan İterasyon 10

### 12.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Referans Esaslı Menü Davranışı ve Yerleşim İyileştirmeleri |
| Durum | Tamamlandı |
| Kapsam | Menü switch davranışı, kaydırma senkronu, yerleşim dengesi ve bölüm geçişleri |
| Sonuç | Aktif menü göstergesi tıklama ve kaydırma konumuna göre doğru şekilde çalışacak şekilde güncellendi |

### 12.2. Yapılan İşler

- Menü göstergesinin sürekli “Ana sayfa” üzerinde kalmasına neden olan ölçüm sorunu düzeltildi.
- `getBoundingClientRect()` tabanlı hassas konum hesaplaması eklendi.
- `IntersectionObserver` ve `requestAnimationFrame` ile kaydırma konumuna göre aktif bölüm algılaması kuruldu.
- Menü tıklamalarında hedef bölüm geçici olarak kilitlenerek göstergenin doğru öğeye kayması sağlandı.
- TR/EN dil değişiminde menü metin uzunluklarına uyum sağlandı.
- Sabit menünün bölüm başlıklarını kapatmaması için `scroll-margin-top` güncellendi.
- İçerik genişliği, kenar boşlukları ve dikey bölüm ritmi yeniden dengelendi.
- About, Contact, Skills, Projects ve Hero stillerinde Karbon–Kırmızı uyumu güçlendirildi.

### 12.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- Canlı tarayıcı otomasyonu bulunmadığı için menü hareketi, kaydırma senkronu ve responsive davranış kullanıcı incelemesine bırakıldı.

---

## 13. Tamamlanan İterasyon 10B

### 13.1. İterasyon Bilgileri

| Alan | Bilgi |
|---|---|
| İterasyon adı | Hakkımda Bölümünün Yeniden Yapılandırılması ve Açılış Sayfasının Eklenmesi |
| Durum | Tamamlandı |
| Kapsam | Ayrı Hakkımda bölümünün kaldırılması, birleşik Tanıtım/Overview bölümü ve Landing açılış bölümü |
| Sonuç | Portföy daha odaklı bir açılış ve kişisel tanıtım akışına kavuştu |

### 13.2. Yapılan İşler

- Ayrı `#about` Hakkımda bölümü, menü bağlantısı ve ilgili TR/EN çeviri anahtarları kaldırıldı.
- Eski Hakkımda verileri bilgi kaybı olmadan birleşik Tanıtım/Overview bölümüne taşındı.
- `#intro` hedefli birleşik kişisel tanıtım bölümü oluşturuldu.
- Bu bölümde yuvarlak profil fotoğrafı, kısa biyografi, özet göstergeler, teknoloji şeridi, öne çıkan bilgi kartları ve ilgili bölümlere geçiş bağlantıları yer aldı.
- TÜBİTAK 2209-A, İnönü Üniversitesi eğitimi ve topluluk çalışmaları ilgili kartlara ve `Credentials` sekmelerine bağlandı.
- `#home` hedefli sade Landing açılış bölümü eklendi.
- Landing bölümünde yalnızca “Abdulkadir Işık” ismi, koyu temalı yer tutucu görsel alanı ve “Portföyü Keşfet” aksiyonu yer aldı.
- `TechIcon` bileşeni ile Python, Java, Kotlin ve React için resmî renkli ikonlar; SQL için nötr markasız yer tutucu ikon kullanıldı.
- Sıralı ScrollReveal geçişleri güçlendirildi.
- Yeni sayfa akışı şu şekilde oluşturuldu: `#home` → `#intro` → `#projects` → `#skills` → `#credentials` → `#contact`.

### 13.3. Kontrol Sonuçları

- `npm run lint`, `npm run typecheck`, `npm test` ve `npm run build` başarılı tamamlandı.
- 5/5 birim test başarılı geçti.
- Canlı tarayıcı otomasyonu bulunmadığı için responsive yerleşim, menü davranışı, kaydırma efektleri ve etkileşimler kullanıcı incelemesine bırakıldı.

---

## 14. Git Durumu

| Konu | Durum |
|---|---|
| Aktif dal | `main` |
| Önceki kararlı commit | `14726a0` |
| Güncel kod commit’i | `20e9cd8` |
| Commit mesajı | `feat(ui): add landing page, unified overview section, carbon-red theme, project showcase, skills panel and credentials tabs` |
| Merge durumu | `design/green-orange` dalı `main` dalına çakışmasız şekilde merge edildi |
| `main` durumu | `origin/main`’e göre 1 commit ileride |
| `design/green-orange` dalı | `main` ile aynı commit’te; henüz silinmedi |
| GitHub’a gönderim | Henüz yapılmadı |
| Force push | Gerekmiyor |
| Bu docs güncellemesi | Kullanıcı tarafından manuel olarak commit edilecek |
| Planlanan docs commit mesajı | `docs: update progress report after iteration 10B` |

---

## 15. Bilinen Sınırlamalar ve Açık Maddeler

- İletişim bölümündeki e-posta adresi hâlâ örnek/yer tutucu değerdir: `abdkadirisk@example.com`. Yayın öncesinde gerçek e-posta adresiyle değiştirilmelidir.
- `preview-comparison.html` dosyası geçici karşılaştırma önizlemesi olarak diskte korunmaktadır; son kod commit’ine dahil edilmedi.
- Antigravity ortamında etkileşimli gerçek tarayıcı otomasyonu bulunmadığı için aşağıdaki kontroller tam olarak doğrulanamadı:
  - Tüm ekran genişliklerinde görsel yerleşim ve yatay taşma kontrolü.
  - Üst menü switch göstergesinin canlı tıklama ve kaydırma davranışı.
  - TR/EN geçişinde menü göstergesinin canlı davranışı.
  - Proje vitrininin dokunmatik ve klavye etkileşimleri.
  - ScrollReveal animasyonlarının canlı görünümü.
  - Hero profil fotoğrafının farklı ekran boyutlarındaki kadrajı.
  - Klavye odak gezintisi ve kapsamlı erişilebilirlik denetimi.
- Java logosu ticari marka kısıtlamalarına tabidir. Kişisel portföy kullanımında risk görülürse sade, markasız bir ikonla değiştirilebilir.
- AI asistanı henüz eklenmedi; ayrı bir iterasyonda değerlendirilecektir.
- Canlı yayın henüz yapılmadı.

---

## 16. Sonraki Aşamalar

### İterasyon 11 — Kalan Arayüz Eksikleri ve İçerik Tamamlama

- Kullanıcı tarafından tespit edilen küçük görsel ve etkileşim eksiklerinin giderilmesi.
- Gerçek e-posta adresinin eklenmesi.
- Gerekirse gerçek sosyal medya ve proje bağlantılarının güncellenmesi.
- TR/EN metinlerinin son kez gözden geçirilmesi.
- Masaüstü, tablet ve mobil görünümde kapsamlı kontrol.
- Klavye erişilebilirliği ve odak davranışının kontrolü.
- Lighthouse veya benzeri performans/erişilebilirlik denetimi.

### İterasyon 12 — Yayına Alma ve Teslim

- Yayın platformunun seçilmesi: Vercel, Cloudflare Pages veya GitHub Pages.
- Üretim derlemesinin canlı ortamda test edilmesi.
- Alan adı, meta etiketler ve SEO kontrollerinin tamamlanması.
- İlk canlı dağıtımın yapılması.
- Canlı sitede TR/EN, mobil, masaüstü ve erişilebilirlik kontrollerinin yapılması.

### İterasyon 13 — Kişisel AI Chatbot / Portföy Asistanı

- Portföy asistanı ihtiyacının ve kapsamının netleştirilmesi.
- Projeler, biyografi, eğitim ve iletişim konularında yanıt verebilecek yapı tasarımı.
- Kullanılacak yapay zekâ servisinin, maliyetinin ve gizlilik politikasının değerlendirilmesi.
- API anahtarı güvenliği ve kötüye kullanım korumalarının planlanması.
- Ayrı bir iterasyon olarak uygulanması.

---

## 17. Tahmini Kalan Çalışma Süresi

Aşağıdaki süreler güncel planlama tahminleridir:

| İterasyon | Tahmini aktif çalışma |
|---|---:|
| 11 — Kalan arayüz eksikleri ve içerik tamamlama | 2–5 saat |
| 12 — Yayına alma ve teslim | 2–4 saat |
| 13 — Kişisel AI chatbot / portföy asistanı | 6–12 saat |
| Toplam kalan | 10–21 saat |