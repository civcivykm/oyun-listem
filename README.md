# Oyun Listem

Oynadığın oyunları kaydedip puanladığın, puanlarına göre de yeni oyun önerileri aldığın bir web uygulaması. Veriler tarayıcıda (LocalStorage) saklanır; hesap ya da sunucu gerekmez.

> Software Persona — Web Geliştirme; JavaScript eğitimi bitirme projesidir.

**Canlı sürüm:** _Netlify linki buraya eklenecek_

![Oyunlarım sayfası](docs/oyunlarim.png)

## Özellikler

**CRUD işlemleri**

| İşlem | Nasıl yapılır? |
|---|---|
| Ekle | Üstteki **Oyun ekle** butonu. Oyun adı yazılırken hazır katalogdan öneri gelir; katalogdaki bir oyun seçilirse tür ve platform otomatik dolar. |
| Listele | **Oyunlarım** sayfası. Ada göre arama; duruma, türe ve platforma göre filtreleme; son eklenen, puan veya ada göre sıralama. |
| Güncelle | Kartın üzerindeki **Düzenle** butonu. |
| Sil | Kartın üzerindeki **Sil** butonu (onay penceresiyle). |

**Diğer özellikler**

- **Öneriler sayfası:** Yüksek puan verdiğin oyunların türlerine ve özelliklerine (açık dünya, hikaye odaklı vb.) göre 35 oyunluk katalogdan öneri yapar. Düşük puan verdiğin oyunlara benzeyenleri geri plana atar. Önerilen oyun tek tıkla listeye eklenebilir.
- **Kalıcı veri:** Liste LocalStorage'da tutulur; sayfa yenilense de kaybolmaz. İlk açılışta örnek oyunlar gelir.
- **Doğrulama:** Aynı oyun iki kez eklenemez; oynanan oyunlar için 1–10 arası puan zorunludur.
- **Mobil uyumlu** tasarım.

## Kullanılan Teknolojiler

- [React 19](https://react.dev) ve **TypeScript**
- [Vite](https://vite.dev) (derleme aracı)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router](https://reactrouter.com) (sayfa yönlendirme)
- React **Context API** (uygulama genelinde veri yönetimi) ve **LocalStorage**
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
│   ├── OyunKarti.tsx
│   ├── OyunFormu.tsx       # Ekleme ve düzenleme penceresi
│   ├── FiltreCubugu.tsx
│   ├── OnayPenceresi.tsx
│   ├── Ozet.tsx
│   └── PuanRozeti.tsx
├── pages/             # Sayfalar
│   ├── OyunlarimSayfasi.tsx
│   ├── OnerilerSayfasi.tsx
│   └── BulunamadiSayfasi.tsx
├── interfaces/        # TypeScript tipleri
│   ├── Oyun.ts
│   └── Katalog.ts
├── context/
│   └── OyunContext.tsx     # Oyun listesi + LocalStorage
├── data/
│   ├── katalog.ts          # Öneriler için oyun kataloğu
│   └── ornekOyunlar.ts     # İlk açılıştaki örnek veriler
├── utils/
│   ├── oneri.ts            # Öneri algoritması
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
