Yazılım Geliştirici Portföyü — Proje İlerleme Raporu
Rapor sürümü: 1.0
Son güncelleme: 22 Ekim 2026, 15:00
Mevcut durum: İterasyon 1 tamamlandı; ayrıntılı kalite kontrollerinin bir bölümü sonraki aşamalarda yapılacak.
Sonraki aşama: İterasyon 2 planlaması ve uygulaması.

Proje Durumu Özeti
İterasyon	Durum	Özet
1	Tamamlandı	Temel altyapı, TR/EN dil desteği, Header, mobil menü ve Hero bölümü kuruldu; ilk commit yapıldı.
2	Planlandı	Hero iyileştirmesi, Projeler bölümü ve teknoloji şeridi.
3	Planlandı	Hakkımda ve teknik profil.
4	Planlandı	İletişim, Footer ve tam navigasyon.
5	Planlandı	Bütünleşik kalite kontrolleri.
6	Planlandı	Yayın ve teslim.
1. Sabit Proje Bilgileri
1.1. Proje Tanımı
Proje adı: Yazılım Geliştirici Portföyü

Proje amacı: Türkçe ve İngilizce kullanılabilen, modern, duyarlı ve erişilebilir bir kişisel yazılım geliştirici portföyü oluşturmak.

Hedef kullanıcı: Portföy sahibi olan yazılım geliştiricisi.

Hedef diller: Türkçe ve İngilizce.

Hedef cihazlar: Masaüstü, tablet ve mobil tarayıcılar.

1.2. Kalıcı Proje Konumu
Projenin kalıcı çalışma klasörü aşağıdaki konumdadır:

text
C:\Users\Abdulkadir\Developer\projects\portfolio
Bu klasör, projenin tek geçerli çalışma alanı olarak kabul edilir.

1.3. Referans Dosyaları
Proje referansları aşağıdaki klasörde tutulur:

text
C:\Users\Abdulkadir\Developer\projects\portfolio\references
Bu klasörde aşağıdaki kaynaklar bulunur:

FIRST_ITERATION.pdf

MASTER_PROMPT.pdf

portfoy_proje_raporu_ve_kodlama_promptu.pdf

PROJECT_STATUS.pdf

generated-image.jpg

references/ klasörü proje dokümantasyonu ve tasarım referansları için kullanılır. Bu klasör .gitignore dosyasına eklenmiştir; Git tarafından takip edilmez, ancak diskte korunur.

1.4. Teknoloji ve Mimari Kararları
Alan	Karar
Arayüz kütüphanesi	React
Dil	TypeScript
Derleme aracı	Vite
Stil yaklaşımı	CSS Modules
Tasarım değişkenleri	Merkezi CSS değişkenleri
Dil yönetimi	Harici i18n kütüphanesi olmadan Context tabanlı hafif yapı
Veri yönetimi	Tipli TypeScript veri dosyaları
Test altyapısı	Vitest
Sürüm kontrolü	Git
Uzak depo	Henüz bağlanmadı
Yayın	Henüz yapılmadı
1.5. Tasarım Yönelimi
Koyu zeminli arayüz.

Lavanta ve mor tonlarında vurgu renkleri.

Turkuaz renkte durum ve aksiyon vurguları.

Sade, modern ve okunabilir tipografi.

Masaüstünde çok sütunlu, mobilde tek sütunlu duyarlı düzen.

Aşırı görsel karmaşıklık yerine sade ve kontrollü görsel öğeler.

Hero bölümünde SVG ve CSS tabanlı mor dekoratif obje.

Harici 3D motoru veya WebGL kullanılmaması.

1.6. Çalışma Yöntemi
Proje, kapsamı belirlenmiş iterasyonlar hâlinde geliştirilir. Her iterasyonda şu akış izlenir:

İterasyonun kapsamı ve kabul kriterleri belirlenir.

Antigravity’ye ilgili aşamanın talimatı verilir.

Uygulama yapılır.

Antigravity tarafından uygulama ve kontrol sonuçları raporlanır.

Kullanıcı uygulamayı tarayıcıda inceler.

Gereken düzeltmeler belirlenir ve onaylanır.

Durum belgeleri güncellenir.

Uygun noktada Git commit’i oluşturulur.

İterasyon bu rapora “tamamlanan işler” olarak eklenir.

Aşağıdaki ilkeler benimsenmiştir:

Kod incelemesi, otomatik komut sonuçları ve kullanıcı tarafından yapılan tarayıcı kontrolleri ayrı ayrı belirtilir.

Yapılmayan veya araç eksikliği nedeniyle yapılamayan kontroller başarılı kabul edilmez.

Gerçek kişisel bilgi, proje, deneyim veya sosyal bağlantı sağlanmadıkça uydurma içerik eklenmez.

Planlanan işler, tamamlanmış işler gibi raporlanmaz.

Her iterasyonun sonunda bu rapor güncellenir.

1.7. Mevcut Proje Durumu
Konu	Durum
İterasyon 1	Tamamlandı
İterasyon 2	Planlandı; uygulanmadı
İterasyon 3	Planlandı; uygulanmadı
İterasyon 4	Planlandı; uygulanmadı
İterasyon 5	Planlandı; uygulanmadı
İterasyon 6	Planlandı; uygulanmadı
Yerel Git deposu	Kuruldu
İlk commit	Yapıldı
GitHub bağlantısı	Yapılmadı
GitHub’a gönderim	Yapılmadı
Canlı yayın	Yapılmadı
2. Tamamlanan İterasyon 1
2.1. İterasyon Bilgileri
Alan	Bilgi
İterasyon adı	Temel Altyapı, Dil Desteği ve İlk Ekran
Durum	Tamamlandı
Kapsam	Proje kurulumu, tasarım temeli, TR/EN dil desteği, Header, mobil menü, Hero bölümü
Kapsam dışı	Projeler, Hakkımda, Deneyim, Teknoloji şeridi, İletişim, Footer, yayın
Sonuç	Temel portföy altyapısı ve Hero ekranı çalışır durumda
2.2. İterasyon Hedefi
İterasyon 1’in amacı, projenin teknik temelini kurmak, Türkçe/İngilizce dil desteğini sağlamak ve kullanıcının ilk gördüğü Hero bölümünü oluşturmaktı.

Bu iterasyonda yalnızca aşağıdaki bileşenlerin geliştirilmesi hedeflendi:

Proje altyapısı.

Tasarım sistemi.

Tipli veri yapısı.

Türkçe ve İngilizce dil desteği.

Header.

Dil seçici.

Mobil navigasyon.

Hero bölümü.

Projeler, Hakkımda, Deneyim, İletişim, Footer ve yayın süreçleri bu iterasyona dahil edilmedi.

2.3. Proje Altyapısı
React, TypeScript ve Vite tabanlı uygulama oluşturuldu.

Bileşen stilleri CSS Modules ile yönetilecek şekilde yapılandırıldı.

Proje yapılandırmasında aşağıdaki sürümler raporlandı:

React: 18.3.1

TypeScript: 5.6.2

Vite: 5.4.8

ESLint yapılandırması oluşturuldu.

Aşağıdaki npm komutları tanımlandı:

dev: Geliştirme sunucusunu başlatır.

build: Üretim derlemesi oluşturur.

preview: Üretim derlemesini yerel olarak önizler.

lint: Kod kalitesi kontrolü yapar.

typecheck: TypeScript tip kontrolü yapar.

test: Testleri çalıştırır.

Uygulama kaynakları aşağıdaki mantıkla ayrıştırıldı:

Bileşenler.

Bölümler.

Veri.

Tipler.

Çeviriler.

Stiller.

2.4. Tasarım Sistemi
tokens.css dosyasında merkezi tasarım değişkenleri tanımlandı.

Koyu arka plan, yüzey renkleri, lavanta vurgu ve turkuaz yardımcı renk tanımlandı.

Boşluk, köşe yuvarlama, gölge ve benzeri temel görsel değerler merkezi olarak yönetildi.

globals.css dosyasında genel sayfa stilleri oluşturuldu.

Klavye odak görünümü için stil desteği eklendi.

Klavye kullanıcılarının içeriğe atlamasını sağlayan atlama bağlantısı eklendi.

Kullanıcının işletim sistemi düzeyinde azaltılmış hareket tercihine saygı gösterilmesi için destek eklendiği raporlandı.

2.5. Tipli Veri Yapısı
Portföy verileri için TypeScript tipleri oluşturuldu.

Kimlik verileri ile arayüz metinleri ayrı tutuldu.

İsim için Ad Soyad yer tutucusu kullanıldı.

Monogram için AS yer tutucusu kullanıldı.

Sağlanmamış sosyal bağlantılar eklenmedi.

Deneyim listesi boş bırakıldı.

Gerçek olmayan iş deneyimi, istatistik veya başarı iddiası eklenmedi.

Veri yapısı, sonraki iterasyonlarda gerçek bilgilerin kolayca eklenmesine uygun hâle getirildi.

2.6. Türkçe / İngilizce Dil Altyapısı
Harici bir i18n kütüphanesi eklenmeden hafif bir dil yönetimi yapısı kuruldu.

Türkçe ve İngilizce metinler ayrı çeviri dosyalarında tutuldu.

Çeviri anahtarları için ortak TypeScript şeması oluşturuldu.

Dil durumunu yönetmek için Context, Provider ve özel hook yapısı kullanıldı.

Kullanıcının dil tercihi portfolio.locale anahtarıyla saklandı.

Dil değişiminde aşağıdaki alanların güncellenmesi için kod eklendi:

Görünür arayüz metinleri.

html lang özniteliği.

Sayfa başlığı.

Meta açıklama.

Kullanıcı adı, çeviri dosyalarında tekrarlanmak yerine kimlik verisinden alındı.

Böylece isim değiştiğinde yalnızca kimlik verisinin güncellenmesi yeterli olacak.

2.7. Header Bileşeni
AS monogramlı Header oluşturuldu.

Mevcut olan #home hedefi için “Ana sayfa” / “Home” bağlantısı eklendi.

Henüz oluşturulmamış bölümlere bağlantı eklenmedi.

Bu karar, kırık veya işlevsiz sayfa içi bağlantıların oluşmasını önlemek için alındı.

Header, masaüstü görünümünde sabit navigasyon alanı olarak çalışacak şekilde tasarlandı.

2.8. Dil Seçici
TR / EN dil seçici oluşturuldu.

Seçili dili gösteren görsel durum tasarlandı.

Dil düğmelerine erişilebilirlik öznitelikleri eklendiği raporlandı.

Kullanıcı, tarayıcıda EN seçeneğine geçtiğinde mevcut arayüz metinlerinin İngilizceye döndüğünü doğruladı.

Sayfa yenilendiğinde İngilizce tercihinin korunduğu kullanıcı tarafından doğrulandı.

2.9. Mobil Navigasyon
Dar ekranlar için açılır mobil menü oluşturuldu.

Menü açma/kapama düğmesinin durumu yönetildi.

Mobil menü, masaüstü navigasyonunun dar ekranlardaki karşılığı olarak tasarlandı.

Escape tuşu ile menünün kapanması uygulandı.

Kapalı menü bağlantılarının klavye odak sırasından çıkarılması için kod eklendiği raporlandı.

Escape ile menü kapandıktan sonra odağın menü düğmesine dönmesi için kod eklendiği raporlandı.

Ekran genişliği masaüstü eşiğini geçtiğinde mobil menünün kapanması için davranış uygulandı.

Kullanıcı, mobil menünün düğmeyle açıldığını, düğmeyle kapandığını ve Escape ile kapandığını doğruladı.

2.10. Hero Bölümü
Karşılama başlığı eklendi.

Yazılım geliştirici unvanı eklendi.

Kısa açıklama metni eklendi.

Turkuaz noktalı durum rozeti oluşturuldu.

Masaüstünde metin ve görselin yan yana göründüğü düzen kuruldu.

Mobil görünümde düzenin tek sütuna geçmesi sağlandı.

Sağ tarafta SVG ve CSS tabanlı mor dekoratif obje oluşturuldu.

Harici 3D motoru veya WebGL kullanılmadı.

Görselin referanstaki cam düğümün birebir kopyası olmadığı raporlandı.

Henüz Projeler ve İletişim bölümleri bulunmadığı için proje ve iletişim CTA butonları eklenmedi.

Bu butonlar, ilgili bölümler oluşturulduktan sonra eklenecek.

2.11. Dokümantasyon
Kurulum ve çalıştırma yönergeleri için README.md oluşturuldu.

Aşama, doğrulama ve bilinen sınırlamaların takibi için PROJECT_STATUS.md oluşturuldu.

Tamamlanan işler, ertelenen işler ve doğrulama sınırları belgelendi.

Proje konumu, kalıcı klasöre taşındıktan sonra belgelerde güncellendi.

3. İterasyon 1 Sırasında Yapılan Proje Konumu Düzeltmesi
3.1. Tespit Edilen Sorun
Uygulamanın başlangıçta kalıcı proje klasörü yerine aşağıdaki geçici dizinde oluşturulduğu tespit edildi:

text
C:\Users\Abdulkadir\.gemini\antigravity\scratch\developer-portfolio
Kullanılması istenen kalıcı proje konumu ise aşağıdaki dizindi:

text
C:\Users\Abdulkadir\Developer\projects\portfolio
3.2. Aktarım Öncesi Kontrol
Kaynak klasörün içeriği kontrol ettirildi.

Hedef klasörün içeriği kontrol ettirildi.

Hedef klasörde yalnızca references/ klasörünün bulunduğu raporlandı.

Dosya çakışması bulunmadığı bildirildi.

Aktarımın güvenli olması için önce kontrol, sonra kopyalama sırası izlendi.

3.3. Yapılan Aktarım
Kaynak projeye ait önizleme sunucusu durduruldu.

Kaynak kodlar, yapılandırma dosyaları, testler ve belgeler hedef klasöre kopyalandı.

package-lock.json korunarak aktarıldı.

Aşağıdaki üretilmiş klasör ve dosyalar kopyalanmadı:

node_modules/

dist/

*.tsbuildinfo

Kaynak klasör silinmedi; yedek amaçlı korundu.

Hedefteki references/ klasörüne dokunulmadı.

README.md ve PROJECT_STATUS.md içindeki proje konumu bilgileri güncellendi.

3.4. Yeni Konumda Yapılan Kontroller
Antigravity raporuna göre aşağıdaki işlemler kalıcı proje klasöründe başarılı şekilde tamamlandı:

bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
Ek olarak:

Dört otomatik testin başarılı olduğu bildirildi.

Testlerin kimlik verileri, Türkçe ve İngilizce çeviriler ile çeviri şeması anahtarlarının eşitliğine yönelik olduğu belirtildi.

Önizleme sunucusunun kalıcı proje klasöründen çalıştığı raporlandı.

Sunucudan HTTP yanıtı alınması, tam tarayıcı doğrulamasından ayrı değerlendirildi.

Tam tarayıcı doğrulaması, kullanıcı kontrolleri ve sonraki kalite kontrolleriyle tamamlanacaktır.

4. Antigravity Proje ve Sohbet Bağlamının Düzenlenmesi
4.1. Sorunun Tespiti
portfolio klasörü Antigravity’nin Projects bölümüne eklendi.

Ancak önceki sohbetin proje bağlamının dışında kaldığı tespit edildi.

Eski sohbeti zorla projeye bağlamak yerine, proje içinde yeni bir sohbet açılmasına karar verildi.

4.2. Yeni Sohbete Verilen Talimat
Yeni sohbet açıldığında aşağıdaki bilgiler verildi:

Mevcut çalışmanın özeti.

Projenin kalıcı klasör konumu.

İlk iterasyonun tamamlandığı bilgisi.

Sıfırdan kurulum veya yeniden geliştirme yapılmaması gerektiği.

Mevcut kodun ve belgelerin incelenmesi gerektiği.

4.3. Yeni Sohbete Verilen İnceleme Talimatı
Yeni sohbetten aşağıdaki dosya ve klasörleri incelemesi istendi:

Gerçek proje kökü.

src/

public/

references/

package.json

README.md

PROJECT_STATUS.md

4.4. Sonuç
Yeni sohbet, çalışma alanını kalıcı proje klasörü olarak bildirdi.

Mevcut dosyaların bulunduğunu raporladı.

İlk iterasyon kapsamını anladığını bildirdi.

Böylece sonraki iterasyonların doğru proje bağlamında yürütülmesi sağlandı.

5. İterasyon 1 — Tarayıcı Doğrulaması
5.1. Araç Sınırlaması
Antigravity, mevcut ortamında tarayıcı otomasyonu ve tarayıcı içi ekran görüntüsü aracı bulunmadığını bildirdi.

Yeni araç veya paket kurulmadı.

İşletim sistemi düzeyinde ekran yakalama yapılmadı.

Yapılmayan tarayıcı kontrolleri başarılı olarak raporlanmadı.

Geliştirme sunucusunun http://localhost:3000/ adresinde çalıştığı raporlandı.

5.2. Kullanıcı Tarafından Doğrulananlar
Aşağıdaki kontroller kullanıcı tarafından bilgisayar tarayıcısında yapıldı:

Sayfa bilgisayar tarayıcısında açıldı.

EN seçildiğinde mevcut arayüz metinleri İngilizceye geçti.

Sayfa yenilendiğinde İngilizce tercih korundu.

Bilgisayar tarayıcısındaki mobil görünümde belirgin bozulma gözlemlenmedi.

Mobil menü düğmeyle açıldı.

Mobil menü düğmeyle kapandı.

Escape tuşu mobil menüyü kapattı.

5.3. Henüz Doğrulanmayan Kontroller
Aşağıdaki maddeler bu iterasyonda doğrulanmadı ve sonraki kalite kontrol aşamasında incelenecektir:

Tarayıcı konsolunda hata bulunmaması.

html lang, sayfa başlığı ve meta açıklamanın çalışma zamanında doğru güncellenmesi.

ARIA durumlarının doğruluğu.

Kapalı mobil menü bağlantılarının Tab odak sırasına girmemesi.

Escape sonrasında odağın menü düğmesine dönmesi.

Mobil menü açıkken masaüstü genişliğine geçiş davranışı.

Tüm hedef ekran genişliklerinde Türkçe ve İngilizce görünümlerin kontrolü.

Lighthouse denetimi.

Kapsamlı erişilebilirlik denetimi.

Farklı tarayıcılarda uyumluluk kontrolü.

5.4. Doğrulama Sınırları
Mobil kontrol fiziksel telefonla değil, bilgisayar tarayıcısının mobil görünümünde yapıldı.

Tüm ekran genişlikleri, tüm dil kombinasyonları ve tüm etkileşim senaryoları kontrol edilmedi.

Sonuçlar PROJECT_STATUS.md dosyasına kullanıcı tarafından yapılan kontroller olarak kaydedildi.

Bu sınırlar, İterasyon 1’in başarısız olduğu anlamına gelmez; ancak tam kalite doğrulamasının henüz yapılmadığını gösterir.

6. İterasyon 1 — Git Hazırlığı ve İlk Commit
6.1. Git Hazırlığı
Git’in kullanılabilir olduğu kontrol edildi.

Proje klasöründe veya üst dizinlerinde mevcut bir Git deposu bulunmadığı tespit edildi.

Git yazar adı ve e-posta ayarlarının tanımlı olduğu doğrulandı.

Mevcut Git kullanıcı ayarları değiştirilmedi.

Git, commit, dal, stage ve GitHub kavramları üzerinden açıklandı.

İşlemlerin anlamı öğrenildikten sonra ilk commit’e geçildi.

6.2. .gitignore Güncellemesi
Mevcut kurallar korunarak aşağıdaki kurallar eklendi:

text
# TypeScript build cache
*.tsbuildinfo

# Environment files
.env
.env.*
!.env.example

# OS generated files
Thumbs.db

# Local project references
/references/
references/ klasörü silinmedi.

references/ klasörü yalnızca Git takibinin dışında bırakıldı.

node_modules/ ve dist/ mevcut kurallarla hariç tutuldu.

İlk kayıt sırasında kaynak kod veya proje belgeleri değiştirilmedi.

6.3. İlk Yerel Commit
Proje kökünde Git deposu başlatıldı.

Başlangıç dalının adı main olarak belirlendi.

Onaylanan kaynak kodlar, yapılandırmalar, testler ve belgeler kayda alındı.

İlk commit bilgileri aşağıdaki gibidir:

text
Commit: 3761c4e
Dal: main
Mesaj: feat: add initial portfolio foundation with TR/EN support
Değişiklik: 34 dosya, 4.856 ekleme
Commit sonrası çalışma alanının temiz olduğu raporlandı.

git status çıktısında yalnızca ## main görüldüğü belirtildi.

Kullanıcı, commit’i GitHub Desktop uygulamasının History bölümünden görüntüleyerek doğruladı.

Remote depo eklenmedi.

GitHub’a push yapılmadı.

Site yayına alınmadı.

6.4. Git Durumu
Konu	Durum
Yerel Git deposu	Kuruldu
Ana dal	main
İlk commit	3761c4e
Çalışma alanı	Temiz
Remote depo	Yok
GitHub bağlantısı	Yapılmadı
Push	Yapılmadı
Yayın	Yapılmadı
7. İterasyon 1 Sonucu
İterasyon 1 başarıyla tamamlandı. Projenin teknik temeli kuruldu, Türkçe/İngilizce dil desteği eklendi, Header, mobil menü ve Hero bölümü oluşturuldu.

Kullanıcı tarafından yapılan temel kontroller başarılı oldu. Ancak tarayıcı konsolu, ARIA, odak yönetimi, tüm ekran genişlikleri, erişilebilirlik ve performans denetimleri henüz tam olarak yapılmadı. Bu kontroller, sonraki kalite kontrol iterasyonunda tamamlanacaktır.

Proje şu anda yerel Git deposunda main dalında ve ilk commit ile kayıtlıdır. GitHub bağlantısı, uzak depoya gönderim ve canlı yayın henüz yapılmadı.

8. Rapor Güncelleme Kuralı
Bu rapor, her iterasyon tamamlandığında güncellenecektir.

Her yeni iterasyon için rapora şu bilgiler eklenecektir:

İterasyon adı ve amacı.

Başlangıç ve tamamlanma tarihi.

Yapılan işlerin ayrıntılı listesi.

Yapılan otomatik kontroller.

Antigravity raporlarındaki sonuçlar.

Kullanıcı tarafından yapılan manuel kontroller.

Alınan tasarım ve içerik kararları.

Değişen veya ertelenen işler.

Açık kalan maddeler.

Git commit bilgisi.

GitHub ve yayın durumu.

Planlanan ancak henüz yapılmayan işler, tamamlanmış işler bölümüne eklenmeyecektir. Bunun yerine “Sonraki Aşamalar” bölümünde ayrı tutulacaktır.

9. Sonraki Aşamalar
İterasyon 2 — Hero İyileştirmesi, Projeler ve Teknoloji Şeridi
Referans belgelerin ve tasarım görselinin yeniden incelenmesi.

Hero’nun dikey boşluklarının değerlendirilmesi.

Metin ve dekoratif görsel dengesinin iyileştirilmesi.

Başlık satır kırılımlarının değerlendirilmesi.

Mor SVG objesi için mevcut SVG/CSS yaklaşımı içinde iyileştirme önerilmesi.

#projects hedefli Projeler bölümünün oluşturulması.

Tipli veri yapısıyla yönetilen duyarlı proje kartlarının eklenmesi.

Proje içeriklerinin Türkçe ve İngilizce hazırlanması.

Sade ve duyarlı teknoloji şeridinin oluşturulması.

Projeler bölümü oluştuktan sonra Header ve mobil menüye Projeler bağlantısının eklenmesi.

Hero’ya proje butonunun eklenmesi.

İterasyon 3 — Hakkımda ve Teknik Profil
Hakkımda bölümünün oluşturulması.

Gerçek biyografi bilgilerinin yerleştirilmesi.

Türkçe ve İngilizce metinlerin hazırlanması.

Teknoloji ve yeteneklerin kategorilere ayrılması.

Veri sağlanması hâlinde Deneyim bölümünün eklenmesi.

Veri bulunmuyorsa boş veya uydurma deneyim alanı oluşturulmaması.

Mobil ve masaüstü düzenlerinin kontrol edilmesi.

İterasyon 4 — İletişim, Footer ve Tam Navigasyon
#contact hedefli İletişim bölümünün oluşturulması.

E-posta aksiyonunun eklenmesi.

Sağlanan gerçek sosyal bağlantıların yerleştirilmesi.

Footer’ın oluşturulması.

Oluşturulan bölümlere göre Header ve mobil navigasyonun tamamlanması.

İletişim bölümü oluştuktan sonra Hero iletişim butonunun eklenmesi.

Yer tutucu kimlik bilgilerinin gerçek bilgilerle değiştirilmesi.

Sayfa içi bağlantıların ve dış bağlantıların kontrol edilmesi.

İterasyon 5 — Bütünleşik Kalite Kontrolleri
Tüm bölümlerin Türkçe ve İngilizce kontrol edilmesi.

Hedef ekran genişliklerinde taşma ve yerleşim kontrolleri.

Klavye ile gezinme ve odak davranışlarının kontrolü.

İlk iterasyondan kalan açık doğrulama maddelerinin tamamlanması.

Uygun araçlar mevcutsa erişilebilirlik ve performans ölçümleri.

Görsel dosyaların ve hareketli öğelerin değerlendirilmesi.

Seçilen tarayıcılarda uyumluluk kontrolü.

Son tip kontrolü, lint, test ve üretim derlemesi.

Bulunan hataların düzeltilmesi ve yeniden kontrol edilmesi.

Kalan sınırlamaların belgelenmesi.

İterasyon 6 — Yayına Alma ve Teslim
Yayın platformunun seçilmesi.

GitHub depo ve gönderim durumunun kontrol edilmesi.

Daha önce yapılmadıysa kullanıcı onayıyla GitHub bağlantısının kurulması.

Yayın platformuyla gerekli bağlantıların kurulması.

İlk canlı dağıtımın yapılması.

İstenirse özel alan adının bağlanması.

Canlı ortamda sayfa, dil, navigasyon, görsel ve bağlantı kontrolleri.

README ve proje durum belgesinin son hâle getirilmesi.

Son sürümün Git geçmişinde kayıt altına alınması.

Projenin nasıl çalıştırılacağı ve güncelleneceğinin belgelenmesi.

10. Tahmini Kalan Çalışma Süresi
Aşağıdaki süreler birinci iterasyonun kapanışı sonrasındaki planlama tahminleridir. Garanti edilen süreler veya ölçülmüş gerçekleşme süreleri değildir.

İterasyon	Tahmini aktif çalışma
2 — Hero, Projeler ve teknoloji şeridi	5–8 saat
3 — Hakkımda ve teknik profil	3–6 saat
4 — İletişim, Footer ve navigasyon	3–5 saat
5 — Kalite kontrolleri ve düzeltmeler	5–9 saat
6 — Yayın ve teslim	2–5 saat
Toplam kalan	18–33 saat
Tahminler; uygulama, inceleme, test ve makul düzeltme turlarını kapsar.

İçerik hazırlığı, karar bekleme süreleri ve dış servis gecikmeleri takvimi uzatabilir.

Gerçekçi tamamlanma tahmini, her iterasyonun sonunda yeniden değerlendirilecektir.

Önceden harcanan süre ölçülmediği için projenin toplam gerçekleşmiş çalışma süresi henüz hesaplanmamıştır.