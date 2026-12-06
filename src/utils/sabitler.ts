import type { OyunDurumu } from '../interfaces/Oyun'

export const TURLER = [
  'Aksiyon',
  'Macera',
  'RPG',
  'FPS',
  'Strateji',
  'Simülasyon',
  'Spor',
  'Yarış',
  'Korku',
  'Platform',
  'Bulmaca',
  'MOBA',
  'Sandbox',
  'Roguelike',
]

export const PLATFORMLAR = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobil']

export const DURUMLAR: { deger: OyunDurumu; ad: string; renk: string }[] = [
  { deger: 'oynuyor', ad: 'Oynuyorum', renk: 'var(--color-oynuyor)' },
  { deger: 'bitirdi', ad: 'Bitirdim', renk: 'var(--color-bitirdi)' },
  { deger: 'oynayacak', ad: 'Oynayacağım', renk: 'var(--color-oynayacak)' },
  { deger: 'birakti', ad: 'Bıraktım', renk: 'var(--color-birakti)' },
]

export function durumBilgisi(durum: OyunDurumu) {
  return DURUMLAR.find((d) => d.deger === durum) ?? DURUMLAR[0]
}

export const DEPOLAMA_ANAHTARI = 'oyun-listem:oyunlar'
