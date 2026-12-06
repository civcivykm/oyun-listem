# Oyun Listem

Oynadığın oyunları kaydedip puanladığın, puanlarına göre de yeni oyun önerileri aldığın bir web uygulaması. Her kullanıcı kendi hesabıyla giriş yapar ve kendi listesini görür. Veriler tarayıcıda (LocalStorage) saklanır; sunucu gerekmez.

> Software Persona — Web Geliştirme; JavaScript eğitimi bitirme projesidir.

**Canlı sürüm:** https://oyun-listem.netlify.app

![Oyunlarım sayfası](docs/oyunlarim.png)

## Özellikler

**CRUD işlemleri**

| İşlem | Nasıl yapılır? |
|---|---|
| Ekle | Üstteki **Oyun ekle** butonu. Oyun adı yazılırken hazır katalogdan öneri gelir; katalogdaki bir oyun seçilirse tür ve platform otomatik dolar. |
| Listele | **Oyunlarım** sayfası. Oyunlar kapaklarıyla raf düzeninde listelenir. Durum sekmeleri (sayılarıyla), ada göre arama, türe ve platforma göre filtreleme; son eklenen, puan veya ada göre sıralama. |
| Güncelle | Kartın üzerindeki **Düzenle** butonu. |
| Sil | Kartın üzerindeki **Sil** butonu (onay penceresiyle). |

**Kullanıcı hesapları**

- **Kayıt ve giriş:** Kullanıcı adı ve şifreyle hesap oluşturulur. Kullanıcı adı 3–20 karakter (harf, rakam, alt çizgi), şifre en az 6 karakter olmalıdır; aynı kullanıcı adı ikinci kez alınamaz.
- **Kişiye özel liste:** Her hesabın oyun listesi ayrı tutulur; bir kullanıcı diğerinin listesini göremez.
- **Korumalı sayfalar:** Giriş yapılmadan Oyunlarım ve Öneriler sayfaları açılmaz, giriş sayfasına yönlendirilir. Giriş yapınca açılmak istenen sayfaya dönülür.
- **Şifre güvenliği:** Şifreler düz metin olarak saklanmaz. Her kullanıcıya rastgele bir *tuz* üretilir ve şifre Web Crypto API'nin PBKDF2 (SHA-256) yöntemiyle özetlenerek kaydedilir.
- Oturum sayfa yenilendiğinde açık kalır; **Çıkış yap** ile kapatılır.

> Not: Proje sunucusuz olduğu için hesaplar yalnızca kullanıldığı tarayıcıda geçerlidir. Gerçek bir üründe hesap bilgileri bir sunucuda tutulmalıdır.

![Giriş sayfası](docs/giris.png)

**Diğer özellikler**

- **Öneriler sayfası:** Yüksek puan verdiğin oyunların türlerine ve özelliklerine (açık dünya, hikaye odaklı vb.) göre 633 oyunluk katalogdan öneri yapar. Katalogda 1997–2026 arası oyunlar, Call of Duty gibi serilerin tüm oyunları, Metin2, Knight Online, Aion 2 gibi MMORPG'ler ve mobil oyunlar bulunur. En uygun öneri büyük gösterilir; **Daha fazla öner** ile liste uzatılabilir. Düşük puan verdiğin oyunlara benzeyenleri geri plana atar. Önerilen oyun tek tıkla listeye eklenebilir.
- **Oyun görselleri:** Kapaklarda oyunun görseli [RAWG](https://rawg.io) veritabanından otomatik çekilir ve tarayıcıda önbelleğe alınır. Görsel bulunamazsa türüne göre renk ve desenle çizilmiş bir kapak gösterilir. Üstteki şerit platformu gösterir (PlayStation mavi, Xbox yeşil, Switch kırmızı).
- **Tema:** Siyah-kırmızı renkler, arka planda örümcek ağı deseni ve çizgi roman baskısını andıran Ben-Day noktaları.
- **Kalıcı veri:** Liste LocalStorage'da tutulur; sayfa yenilense de kaybolmaz. Yeni hesap boş listeyle başlar; istenirse **Örnek oyunlarla dene** butonuyla hazır örnekler yüklenebilir.
- **Doğrulama:** Aynı oyun iki kez eklenemez; oynanan oyunlar için 1–10 arası puan zorunludur.
- **Mobil uyumlu** tasarım.

## Kullanılan Teknolojiler

- [React 19](https://react.dev) ve **TypeScript**
- [Vite](https://vite.dev) (derleme aracı)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router](https://reactrouter.com) (sayfa yönlendirme)
- React **Context API** (uygulama genelinde veri yönetimi) ve **LocalStorage**
- [RAWG API](https://rawg.io/apidocs) (oyun görselleri)
- [Netlify](https://www.netlify.com) (yayın)

## Kurulum

[Node.js](https://nodejs.org) 20 veya üzeri gerekir.

```bash
git clone https://github.com/civcivykm/oyun-listem.git
cd oyun-listem
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

### Oyun görselleri için RAWG anahtarı (isteğe bağlı)

1. [rawg.io/apidocs](https://rawg.io/apidocs) adresinden ücretsiz bir API anahtarı alın.
2. Proje klasöründe `.env.example` dosyasını `.env` adıyla kopyalayıp anahtarı yazın: `VITE_RAWG_ANAHTARI=anahtarınız`
3. Netlify'da aynı değişkeni **Site configuration → Environment variables** bölümüne ekleyin.

Anahtar girilmezse site çizim kapaklarla çalışmaya devam eder.

Yayına hazır sürümü üretmek için:

```bash
npm run build
```

Çıktı `dist/` klasörüne yazılır.

## Klasör Yapısı

```
src/
├── components/        # Tekrar kullanılan arayüz parçaları
│   ├── Navbar.tsx
│   ├── Logo.tsx
│   ├── HesapCercevesi.tsx  # Giriş/kayıt sayfalarının ortak kartı
│   ├── HesapAlani.tsx      # Kullanıcı adı ve şifre alanı
│   ├── OyunKarti.tsx
│   ├── OyunFormu.tsx       # Ekleme ve düzenleme penceresi
│   ├── FiltreCubugu.tsx
│   ├── OnayPenceresi.tsx
│   ├── Ozet.tsx
│   ├── PuanRozeti.tsx
│   ├── Kapak.tsx           # Oyun kapağı
│   └── DurumSekmeleri.tsx
├── pages/             # Sayfalar
│   ├── OyunlarimSayfasi.tsx
│   ├── OnerilerSayfasi.tsx
│   ├── GirisSayfasi.tsx
│   ├── KayitSayfasi.tsx
│   └── BulunamadiSayfasi.tsx
├── interfaces/        # TypeScript tipleri
│   ├── Oyun.ts
│   ├── Katalog.ts
│   └── Kullanici.ts
├── context/
│   ├── OturumContext.tsx   # Kayıt, giriş, çıkış
│   └── OyunContext.tsx     # Kullanıcının oyun listesi + LocalStorage
├── data/
│   ├── katalog.ts          # Öneriler için oyun kataloğu
│   └── ornekOyunlar.ts     # "Örnek oyunlarla dene" verileri
├── utils/
│   ├── oneri.ts            # Öneri algoritması
│   ├── sifre.ts            # Şifre özetleme (PBKDF2)
│   ├── kapak.ts            # Kapak renkleri ve desenleri
│   ├── gorsel.ts           # RAWG'den görsel çekme ve önbellek
│   └── sabitler.ts         # Türler, platformlar, durumlar
├── App.tsx
├── main.tsx
└── index.css               # Tailwind ve tema renkleri
```

## Öneri Algoritması

1. Puanlanan her oyun için **ağırlık = puan − 5** hesaplanır (10 puan +5, 3 puan −2).
2. Bu ağırlık, oyunun türüne ve katalogdaki etiketlerine eklenerek bir **zevk profili** çıkarılır.
3. Listede olmayan katalog oyunları puanlanır: tür eşleşmesi ×2, etiket eşleşmesi ×1.
4. Puanı sıfırdan büyük olanlar büyükten küçüğe sıralanır; en iyi 9 tanesi gösterilir.

## Ekran Görüntüleri

| Öneriler | Mobil |
|---|---|
| ![Öneriler sayfası](docs/oneriler.png) | ![Mobil görünüm](docs/mobil.png) |
