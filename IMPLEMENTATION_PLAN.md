# DekoDizayn Mimarlık İnşaat — Implementation Plan

Bu doküman projenin aşama aşama geliştirilmesi için kullanılacaktır. Her görev tamamlandığında ilgili satırdaki `- [ ]` ifadesi `- [x]` olarak değiştirilecektir. Bir batch, altındaki görevler ve batch kabul kriterleri tamamlanmadan kapatılmayacaktır.

## Proje kararları

- Next.js App Router, React ve TypeScript kullanılacak.
- CSS altyapısı Tailwind CSS v4 olacak.
- Node.js 24 LTS ve npm kullanılacak.
- Site Türkçe ve tek sayfalı olacak.
- Arayüz sade bir kurumsal şablon görünümünde değil; güçlü, premium ve proje odaklı bir mimarlık vitrini olarak tasarlanacak.
- Görsel yön; Vesya'nın kurumsal mimari yapısı, Ward & Co'nun rafine proje sunumu ve YODEZEEN'in kontrollü sinematik etkisini birleştirecek; hiçbir site birebir kopyalanmayacak.
- Tam ekran proje fotoğrafları, güçlü tipografi, asimetrik yerleşimler, antrasit yüzeyler ve kontrollü mat bronz/şampanya vurgular kullanılacak.
- Premium algı yalnızca hero bölümünde kalmayacak; hizmetler, projeler, süreç, hakkımızda, iletişim ve footer aynı tasarım dilini sürdürecek.
- Gold/bronz renk ve glassmorphism yalnızca vurgu amacıyla kullanılacak; aşırı parlak altın, yoğun efekt ve hazır tema hissinden kaçınılacak.
- İçerikler merkezi, tip güvenli TypeScript dosyalarında tutulacak.
- Proje görselleri ilk sürümde repository içinde saklanacak.
- Yayın sürümünde firmanın gerçek işlerini temsil etmeyen villa, render veya stok proje görseli kullanılmayacak.
- Admin paneli, CMS, veritabanı, iletişim formu ve kullanıcı hesabı olmayacak.
- Analitik, reklam etiketi ve kapsamlı SEO çalışması yapılmayacak.
- Hosting ve domain bağlantısı ayrı bir batch olarak daha sonra ele alınacak.
- GitHub, hosting ve domain hesapları ajans tarafından yönetilecek.

---

## Batch 0 — İçerik ve materyal hazırlığı

**Amaç:** Kodlama sırasında geçici içeriklerin tasarım ve geliştirme kararlarını bozmasını önlemek.

### Görevler

- [ ] Logo dosyalarını teslim al (`SVG` tercih edilir; gerekirse yüksek çözünürlüklü `PNG`).
- [ ] Logonun açık ve koyu zemin sürümlerini kontrol et.
- [ ] Firmanın kesin sloganını teslim al.
- [ ] Hero ana başlığını müşteriyle kesinleştir (`Hayallerinizi İnşa Ediyoruz`, `Mekânları Dönüştürüyoruz` veya onaylanan başka bir ifade).
- [ ] Kullanılacak profesyonel proje fotoğraflarını teslim al.
- [ ] Hero için yatay kadrajda, yüksek çözünürlüklü ve metne güvenli alan bırakan ana proje görselini belirle.
- [ ] Hero görselinin firmanın gerçek hizmet ve proje ölçeğini doğru temsil ettiğini doğrula.
- [ ] Hizmet kartları ve kapanış CTA alanı için kullanılacak destekleyici görselleri belirle.
- [ ] Her proje fotoğrafı için kategori bilgisini belirle.
- [ ] Her proje için ilçe/bölge bilgisini belirle.
- [ ] Her proje için yapılan işi anlatan kısa açıklamayı belirle.
- [ ] WhatsApp numarasını uluslararası E.164 formatında teslim al.
- [ ] WhatsApp'ta kullanılacak hazır mesajı onaylat.
- [ ] Telefon, e-posta ve varsa açık adres bilgilerini teslim al.
- [ ] Instagram ve diğer sosyal medya bağlantılarını teslim al.
- [ ] Kısa firma tanıtım metnini teslim al.
- [ ] Kullanılabilecek gerçek deneyim ve proje rakamlarını doğrula.
- [ ] Eksik veya kullanılmayacak içerikleri açıkça listele.

### Batch kabul kriterleri

- [ ] Gerçek içeriklerle devam edilebilecek materyal listesi hazır.
- [ ] Eksik güven rakamlarının sitede gösterilmeyeceği doğrulandı.
- [ ] Yayına çıkabilecek ve yalnızca geliştirmede kullanılabilecek materyaller ayrıldı.
- [ ] Hero, hizmetler, projeler, hakkımızda ve iletişim alanları için yeterli görsel çeşitliliği sağlandı.
- [ ] **BATCH 0 TAMAMLANDI**

---

## Batch 1 — Teknik temel

**Amaç:** Tasarımdan bağımsız, sürdürülebilir ve doğrulanabilir proje altyapısını kurmak.

### Görevler

- [ ] Next.js App Router projesini oluştur.
- [ ] TypeScript strict yapılandırmasını etkinleştir.
- [ ] Tailwind CSS v4 ve PostCSS yapılandırmasını kur.
- [ ] Node.js 24 LTS sürüm tanımını ekle.
- [ ] npm ve `package-lock.json` kullanımını sabitle.
- [ ] ESLint yapılandırmasını doğrula.
- [ ] Ayrı `type-check` komutu ekle.
- [ ] Production build komutunu doğrula.
- [ ] `src/` tabanlı klasör mimarisini oluştur.
- [ ] `@/*` import alias yapılandırmasını doğrula.
- [ ] Merkezi içerik ve yapılandırma klasörlerini oluştur.
- [ ] `SiteConfig` tipini oluştur.
- [ ] `Service` tipini oluştur.
- [ ] `Project` ve `ProjectCategory` tiplerini oluştur.
- [ ] `ProcessStep` tipini oluştur.
- [ ] `TrustMetric` tipini oluştur.
- [ ] Gerekli `.gitignore` kurallarını doğrula.
- [ ] Gerekirse `.env.example` oluştur; gizli veya gerçek değer ekleme.

### Batch kabul kriterleri

- [ ] Geliştirme sunucusu hatasız çalışıyor.
- [ ] TypeScript kontrolü hatasız tamamlanıyor.
- [ ] ESLint kontrolü hatasız tamamlanıyor.
- [ ] Production build hatasız tamamlanıyor.
- [ ] Hosting veya domain bağlantısı yapılmadı.
- [ ] **BATCH 1 TAMAMLANDI**

---

## Batch 2 — Tasarım sistemi ve sayfa kabuğu

**Amaç:** DekoDizayn'ın güçlü ve premium mimarlık vitrini kimliğini, sayfanın tamamında kullanılacak tasarım sistemini ve temel arayüz bileşenlerini oluşturmak.

### Görevler

- [ ] Logo renklerinden ana vurgu rengini belirle.
- [ ] Kırık beyaz, sıcak gri, koyu antrasit ve doğal toprak tonlarından oluşan ana paleti tanımla.
- [ ] Mat bronz/şampanya vurgu rengini ve sınırlı kullanım kurallarını tanımla.
- [ ] Tailwind tema değişkenlerini oluştur.
- [ ] Türkçe karakter desteği olan başlık ve metin fontlarını belirle.
- [ ] Büyük, yüksek etkili hero ve bölüm başlıklarını destekleyen responsive tipografi ölçeğini tanımla.
- [ ] İnce, geniş harf aralıklı yardımcı metin ve kategori etiketlerini tanımla.
- [ ] Geniş ekranlarda asimetrik kompozisyonları destekleyen boşluk, maksimum genişlik ve responsive grid sistemini tanımla.
- [ ] Ana ve ikincil buton bileşenlerini oluştur.
- [ ] Bölüm başlığı bileşenini oluştur.
- [ ] Koyu ve açık bölüm yüzeyleri için ortak tasarım kurallarını oluştur.
- [ ] Büyük görsel kartlar, proje kaplamaları ve numaralandırılmış içerik blokları için ortak bileşen kurallarını oluştur.
- [ ] Hero üzerinde çalışan transparan/glass masaüstü üst menüyü oluştur.
- [ ] Sayfa kaydırıldığında okunabilirliği koruyan sabit menü durumunu oluştur.
- [ ] Erişilebilir mobil menüyü oluştur.
- [ ] Sayfa içi bölüm bağlantılarını bağla.
- [ ] Koyu ve premium tasarım dilini sürdüren footer iskeletini oluştur.
- [ ] Fade, kontrollü görsel zoom ve içerik ortaya çıkma hareketleri için motion token'larını tanımla.
- [ ] Ağır animasyon kütüphanesi eklemeden hafif CSS geçişlerini uygula.
- [ ] `prefers-reduced-motion` desteğini ekle.
- [ ] Görünür klavye focus stillerini tanımla.

### Batch kabul kriterleri

- [ ] Sayfa kabuğu mobil ve masaüstünde düzgün görünüyor.
- [ ] Masaüstü ve mobil menü doğru bölümlere gidiyor.
- [ ] Mobil menü klavye ile açılıp kapatılabiliyor.
- [ ] Renk kontrastları ve focus durumları kullanılabilir durumda.
- [ ] Tasarım sistemi sıradan ikon kartı veya hazır WordPress tema hissi oluşturmuyor.
- [ ] Koyu, açık ve görsel ağırlıklı bölümler arasında tutarlı bir premium ritim bulunuyor.
- [ ] **BATCH 2 TAMAMLANDI**

---

## Batch 2.5 — Three.js görsel prototipi

**Amaç:** Hero alanına, gerçek proje görselleriyle rekabet etmeyen; DekoDizayn'ın premium mimarlık kimliğini destekleyen hafif ve kontrollü bir 3D görsel imza eklenmesinin uygunluğunu prototiple doğrulamak.

> Bu batch deneysel bir karar kapısıdır. Prototip tasarıma yeterli değer katmazsa veya performans hedeflerini karşılamazsa Three.js entegrasyonu ana geliştirmeye alınmayacaktır.

### Görevler

- [ ] Hero yerleşimi, renk paleti ve tipografi kesinleştikten sonra 3D sahnenin görsel konseptini tanımla.
- [ ] Traverten, ahşap, antrasit ve sınırlı bronz/şampanya vurgularından oluşan malzeme yönünü belirle.
- [ ] Tam bina veya oda modeli yerine basit geometrilerden oluşan soyut mimari hacim kompozisyonu hazırla.
- [ ] Sahnenin metin, CTA ve gerçek proje görselleriyle görsel hiyerarşisini belirle.
- [ ] `three`, `@react-three/fiber` ve yalnızca gereken `@react-three/drei` araçlarıyla bağımsız prototip oluştur.
- [ ] 3D sahneyi ayrı ve dinamik yüklenen bir Client Component olarak yapılandır.
- [ ] Sayfanın ilk HTML içeriğini ve hero metnini Three.js yüklenmesine bağımlı bırakma.
- [ ] 2–3 saniyelik kontrollü açılış hareketini uygula.
- [ ] Fare veya dokunma hareketine çok hafif perspektif tepkisi ekle.
- [ ] Kullanıcı etkileşimi sona erdiğinde gereksiz sürekli render işlemini durdur.
- [ ] Canvas piksel oranını düşük ve yüksek yoğunluklu ekranlar için güvenli bir aralıkta sınırla.
- [ ] Sahne ekran dışında kaldığında render işlemini duraklat.
- [ ] `prefers-reduced-motion` etkin olduğunda hareketleri kapat veya statik duruma geçir.
- [ ] WebGL desteklenmediğinde veya sahne yüklenemediğinde kullanılacak statik hero fallback görselini hazırla.
- [ ] Mobil cihazlarda sadeleştirilmiş sahne veya statik fallback kullanma kararını performans sonucuna göre uygula.
- [ ] Ağır post-processing, gerçek zamanlı yansıma ve maliyetli gölge efektlerini kullanma.
- [ ] Kullanılan geometri, materyal ve texture kaynaklarının component kaldırıldığında temizlendiğini doğrula.
- [ ] Prototipi masaüstü ve mobil hedeflerde görsel kalite, akıcılık ve içerik okunabilirliği açısından değerlendir.
- [ ] Prototip için “ana hero'ya dahil et” veya “Three.js kullanma” kararını kaydet.

### Batch kabul kriterleri

- [ ] 3D sahne hero başlığının, açıklamasının veya CTA butonlarının okunabilirliğini azaltmıyor.
- [ ] Sahne DekoDizayn'ın mimarlık/dekorasyon kimliğiyle ilişkili ve sade görünüyor.
- [ ] Site, Three.js yüklenmeden veya WebGL çalışmadan da eksiksiz kullanılabiliyor.
- [ ] Mobilde belirgin takılma, aşırı pil/GPU kullanımı veya kontrol çakışması oluşmuyor.
- [ ] Kullanıcı hareket azaltma tercihi doğru uygulanıyor.
- [ ] Prototip onaylanırsa Batch 3 hero uygulamasına dahil edilmek üzere hazır.
- [ ] Prototip reddedilirse diğer batchlerde ek söküm veya yeniden tasarım gerekmiyor.
- [ ] **BATCH 2.5 KARARI TAMAMLANDI**

---

## Batch 3 — Ana içerik bölümleri

**Amaç:** Proje galerisi dışındaki kurumsal anlatımı tamamlamak.

### Görevler

- [ ] Minimum `100svh` yüksekliğinde tam ekran hero bölümünü oluştur.
- [ ] Gerçek ve onaylı yüksek çözünürlüklü hero görselini tam ekran yerleştir.
- [ ] Metin okunabilirliği için kontrollü koyu gradient/overlay uygula.
- [ ] Açık renk logo sürümünü hero üzerinde doğru güvenli alanla konumlandır.
- [ ] Onaylanan büyük hero başlığını ve anahtar teslim dönüşüm mesajını yerleştir.
- [ ] Hero başlığını masaüstünde güçlü, mobilde taşmadan okunabilir olacak şekilde ölçeklendir.
- [ ] Hero WhatsApp CTA butonunu ekle.
- [ ] “Projeleri İncele” CTA butonunu ekle.
- [ ] Kullanıcıyı aşağıdaki içeriğe yönlendiren zarif kaydırma göstergesini ekle.
- [ ] Hero'dan sonraki bölüme yumuşak fakat belirgin görsel geçiş oluştur.
- [ ] Koyu zemin ve büyük rakamlarla premium güven göstergeleri bölümünü oluştur.
- [ ] Yalnızca doğrulanmış güven rakamlarını göster.
- [ ] Hizmetleri küçük ikon kartları yerine büyük, görsel ve numaralandırılmış premium bloklar olarak tasarla.
- [ ] `01` Mimari Tasarım ve Projelendirme hizmet bloğunu oluştur.
- [ ] `02` Anahtar Teslim İç ve Dış Dekorasyon hizmet bloğunu oluştur.
- [ ] `03` Konut ve İş Yeri Tadilatı hizmet bloğunu oluştur.
- [ ] `04` Cephe Giydirme ve İnşaat Uygulamaları hizmet bloğunu oluştur.
- [ ] Hizmet bloklarında hover/focus sırasında görsel zoom, koyu kaplama, kısa açıklama ve yön oku göster.
- [ ] Dört aşamalı çalışma sürecini büyük numaralar ve mimari çizgi sistemiyle oluştur.
- [ ] Hakkımızda bölümünü büyük görsel ve kısa firma anlatımından oluşan split layout olarak oluştur.
- [ ] İstanbul ve çevresi hizmet vurgusunu ekle.
- [ ] Bütün metinleri merkezi TypeScript içerik dosyalarına taşı.

### Batch kabul kriterleri

- [ ] Ziyaretçi ilk ekranda firmanın ne yaptığını anlayabiliyor.
- [ ] İstanbul ve çevresi hizmet bölgesi açıkça görülüyor.
- [ ] İçerik metinleri arayüz bileşenlerinin içine dağılmamış durumda.
- [ ] Uydurma rakam veya müşteri yorumu bulunmuyor.
- [ ] Hero mobilde okunabilir ve doğru kırpılıyor.
- [ ] Hero, hizmetler, güven alanı, süreç ve hakkımızda bölümleri aynı premium tasarım dilini sürdürüyor.
- [ ] Hiçbir bölüm görsel olarak hero'nun kalitesinin belirgin biçimde altında kalmıyor.
- [ ] **BATCH 3 TAMAMLANDI**

---

## Batch 4 — Proje galerisi

**Amaç:** Firmanın yaptığı işleri güçlü, düzenli ve erişilebilir bir portföy deneyimiyle göstermek.

### Görevler

- [ ] Proje görsellerini dosya adı ve klasör yapısı açısından düzenle.
- [ ] Görsellerin boyut ve kalite kontrolünü yap.
- [ ] Proje verilerini merkezi içerik dosyasına ekle.
- [ ] Her proje için erişilebilir alternatif metin yaz.
- [ ] Görselleri `next/image` ile bağla.
- [ ] Hero dışındaki görsellerde lazy loading kullan.
- [ ] Responsive `sizes` değerlerini tanımla.
- [ ] Seçili projeleri daha büyük gösteren editoryal ve asimetrik galeri grid düzenini oluştur.
- [ ] Öne çıkarılacak projeler için `featured` sunum davranışını tanımla.
- [ ] “Tümü” filtresini oluştur.
- [ ] “Mimari Tasarım” filtresini oluştur.
- [ ] “Dekorasyon” filtresini oluştur.
- [ ] “Tadilat” filtresini oluştur.
- [ ] “Cephe ve İnşaat” filtresini oluştur.
- [ ] Proje künyelerini görsellere bağla.
- [ ] Proje kartlarında hover/focus sırasında zarif zoom, koyu kaplama, proje adı, bölge ve kategori göster.
- [ ] Proje kartlarının görsel oranlarını tutarlı fakat monoton olmayan bir düzende kullan.
- [ ] Lightbox görünümünü oluştur.
- [ ] Önceki ve sonraki proje kontrollerini ekle.
- [ ] Escape tuşuyla kapatma davranışını ekle.
- [ ] Sağ ve sol ok tuşlarıyla gezinmeyi ekle.
- [ ] Lightbox focus yönetimini ekle.
- [ ] Lightbox açıkken arka plan kaydırmasını kilitle.

### Batch kabul kriterleri

- [ ] Her filtre yalnızca doğru projeleri gösteriyor.
- [ ] Galeri mobil, tablet ve masaüstünde bozulmuyor.
- [ ] Lightbox fare, dokunmatik ekran ve klavyeyle kullanılabiliyor.
- [ ] Görseller yüklenirken belirgin layout shift oluşmuyor.
- [ ] Eksik alt metin veya bozuk görsel bulunmuyor.
- [ ] Galeri standart eşit kutulu bir şablon gibi görünmüyor; seçilmiş mimarlık portföyü hissi veriyor.
- [ ] Hover ve lightbox hareketleri premium hissi destekliyor fakat kullanımı yavaşlatmıyor.
- [ ] **BATCH 4 TAMAMLANDI**

---

## Batch 5 — İletişim ve WhatsApp dönüşümü

**Amaç:** Ziyaretçinin firmaya hızlı ve hatasız biçimde ulaşmasını sağlamak.

### Görevler

- [ ] Büyük proje görseli veya güçlü koyu yüzey üzerinde premium kapanış CTA bölümünü oluştur.
- [ ] “Mekânınızı birlikte dönüştürelim” veya onaylanan kapanış mesajını büyük tipografiyle yerleştir.
- [ ] WhatsApp numarasını merkezi yapılandırmaya ekle.
- [ ] Hazır WhatsApp mesajını merkezi yapılandırmaya ekle.
- [ ] E.164 numarasından güvenli `wa.me` bağlantısı üreten yardımcı fonksiyonu oluştur.
- [ ] Hazır mesajı URL-encode et.
- [ ] Masaüstü WhatsApp CTA bağlantılarını bağla.
- [ ] Marka paletine uyumlu, zarif ve erişilebilir mobil sabit WhatsApp butonunu oluştur.
- [ ] Telefon bağlantısını ekle.
- [ ] E-posta bağlantısını ekle.
- [ ] Sosyal medya bağlantılarını ekle.
- [ ] Harici bağlantılarda gerekli güvenlik özelliklerini ekle.
- [ ] Footer'ı gerçek iletişim bilgileriyle tamamla.
- [ ] Form veya veri toplama davranışı bulunmadığını doğrula.

### Batch kabul kriterleri

- [ ] WhatsApp bağlantısı doğru numarayla açılıyor.
- [ ] WhatsApp bağlantısı doğru hazır mesajı içeriyor.
- [ ] Mobil sabit buton diğer içerik ve kontrolleri kapatmıyor.
- [ ] Telefon ve e-posta bağlantıları doğru çalışıyor.
- [ ] Geçici iletişim bilgisi kalmadı.
- [ ] İletişim ve footer alanları sitenin geri kalanından kopuk veya standart hazır şablon gibi görünmüyor.
- [ ] **BATCH 5 TAMAMLANDI**

---

## Batch 6 — Responsive tasarım ve erişilebilirlik

**Amaç:** Siteyi farklı ekranlar, giriş yöntemleri ve erişilebilirlik ihtiyaçları için sağlamlaştırmak.

### Görevler

- [ ] 390 px mobil genişlikte tüm bölümleri kontrol et.
- [ ] Tablet genişliklerinde tüm bölümleri kontrol et.
- [ ] 1440 px masaüstü genişlikte tüm bölümleri kontrol et.
- [ ] Uzun Türkçe başlık ve metinlerin satır kırılımlarını kontrol et.
- [ ] Büyük hero başlığının 320–430 px mobil genişliklerde kontrollü ölçeklendiğini doğrula.
- [ ] Tam ekran hero görselinin farklı ekran oranlarında doğru odak noktasını koruduğunu doğrula.
- [ ] Asimetrik hizmet ve proje düzenlerinin mobilde anlamlı tek sütun sırasına dönüştüğünü doğrula.
- [ ] Yatay taşmaları gider.
- [ ] Semantik başlık sırasını kontrol et.
- [ ] Menü, filtre ve lightbox klavye kullanımını kontrol et.
- [ ] Bütün interaktif öğelerde görünür focus durumunu kontrol et.
- [ ] Renk kontrastlarını kontrol et.
- [ ] Hareket azaltma tercihini doğrula.
- [ ] Mobil sabit WhatsApp butonunun güvenli alan boşluklarını kontrol et.
- [ ] Hero görselinin yükleme önceliğini doğrula.
- [ ] Galeri görsellerinin lazy loading davranışını doğrula.
- [ ] Layout shift oluşturan görselleri veya bileşenleri düzelt.
- [ ] Scroll ve hover hareketlerinin düşük güçlü cihazlarda akıcı olduğunu doğrula.
- [ ] Premium görünüm için eklenen overlay ve cam yüzeylerin metin kontrastını bozmadığını doğrula.

### Batch kabul kriterleri

- [ ] 390×844 mobil görünüm onaylandı.
- [ ] 1440×900 masaüstü görünüm onaylandı.
- [ ] Mobil menü, galeri ve WhatsApp butonu birlikte sorunsuz çalışıyor.
- [ ] Kritik erişilebilirlik hatası bulunmuyor.
- [ ] Yatay taşma bulunmuyor.
- [ ] Mobil görünüm, masaüstü tasarımın zayıflatılmış bir kopyası değil; kendi içinde güçlü ve premium görünüyor.
- [ ] **BATCH 6 TAMAMLANDI**

---

## Batch 7 — Paylaşım görünümü ve final kalite kontrolü

**Amaç:** Uygulamayı teknik olarak yayınlanabilir fakat henüz yayınlanmamış bir sürüme getirmek.

### Görevler

- [ ] Site başlığını ekle.
- [ ] Site açıklamasını ekle.
- [ ] Favicon dosyalarını ekle.
- [ ] WhatsApp ve sosyal medya paylaşım görselini hazırla.
- [ ] Paylaşım görselini hero ile aynı premium renk, tipografi ve proje fotoğrafı diliyle hazırla.
- [ ] Open Graph paylaşım bilgilerini ekle.
- [ ] Özel 404 görünümünü oluştur.
- [ ] Playwright test altyapısını kur.
- [ ] Masaüstü menü senaryosunu test et.
- [ ] Mobil menü senaryosunu test et.
- [ ] Galeri filtrelerini test et.
- [ ] Lightbox açma, gezinme ve kapatma davranışlarını test et.
- [ ] WhatsApp URL'sini test et.
- [ ] Kritik erişilebilirlik kontrollerini çalıştır.
- [ ] TypeScript kontrolünü çalıştır.
- [ ] ESLint kontrolünü çalıştır.
- [ ] Production build çalıştır.
- [ ] Geçici metin ve demo iletişim bilgisi araması yap.
- [ ] Bozuk bağlantı ve eksik görsel kontrolü yap.
- [ ] Tüm bölümlerde tipografi, renk, boşluk, radius, overlay ve hareket tutarlılığı denetimi yap.
- [ ] Hazır tema kalıntısı, yabancı dilde demo metin, boş sosyal bağlantı veya jenerik stok içerik bulunmadığını doğrula.
- [ ] Hero kalitesi ile sayfanın devamı arasında belirgin tasarım seviyesi düşüşü bulunmadığını doğrula.
- [ ] Sitemap, schema, Search Console veya analitik eklenmediğini doğrula.

### Batch kabul kriterleri

- [ ] Otomatik testler hatasız tamamlanıyor.
- [ ] TypeScript ve ESLint kontrolleri hatasız tamamlanıyor.
- [ ] Production build hatasız tamamlanıyor.
- [ ] Demo iletişim bilgisi veya geçici görsel kalmadı.
- [ ] Premium tasarım yönü masaüstü ve mobil ekranlarda müşteri referansıyla uyumlu biçimde onaylandı.
- [ ] Site teknik olarak yayına hazır ancak henüz yayınlanmadı.
- [ ] **BATCH 7 TAMAMLANDI**

---

## Batch 8 — Yayınlama (şimdilik beklemede)

**Amaç:** Hosting kararı verildikten sonra siteyi özel domaine bağlayarak canlıya almak.

> Bu batch, ayrıca onay verilmeden başlatılmayacaktır.

### Görevler

- [ ] Hosting sağlayıcısını kesinleştir.
- [ ] Ticari kullanım koşullarını ve güncel maliyeti doğrula.
- [ ] Vercel seçilirse ticari kullanıma uygun planı etkinleştir.
- [ ] Ücretsiz alternatif seçilirse gerekli statik export uyarlamasını planla.
- [ ] Private GitHub deposunu hosting sağlayıcısına bağla.
- [ ] Production ortam değerlerini tanımla.
- [ ] İlk preview deployment'ı doğrula.
- [ ] GoDaddy üzerinden domaini satın al veya mevcut domaini doğrula.
- [ ] Domain DNS kayıtlarını hosting sağlayıcısına bağla.
- [ ] Apex domain ve `www` yönlendirmesini yapılandır.
- [ ] HTTPS sertifikasını doğrula.
- [ ] Canlı sitede mobil ve masaüstü temel kontrolleri tekrarla.
- [ ] WhatsApp, telefon ve e-posta bağlantılarını canlı ortamda test et.
- [ ] Domain yenileme ve hesap sorumluluklarını kaydet.
- [ ] Geri alma/rollback yöntemini belgele.

### Batch kabul kriterleri

- [ ] Canlı domain HTTPS ile açılıyor.
- [ ] Apex ve `www` yönlendirmeleri doğru çalışıyor.
- [ ] Canlı sitede kritik bağlantılar ve görseller çalışıyor.
- [ ] Hesap ve yenileme sorumlulukları belgelendi.
- [ ] **BATCH 8 TAMAMLANDI**

---

## Batch çalışma kuralı

Her batch için aşağıdaki sıra izlenecektir:

- [ ] Batch başlamadan mevcut repository durumu kontrol edildi.
- [ ] Yalnızca aktif batch kapsamındaki işler yapıldı.
- [ ] Batch'e ait teknik kontroller çalıştırıldı.
- [ ] Değiştirilen dosyalar ve sonuçlar raporlandı.
- [ ] Eksikler ve sonraki batch için gereken materyaller belirtildi.
- [ ] Kullanıcı onayı alınmadan sonraki batche geçilmedi.
