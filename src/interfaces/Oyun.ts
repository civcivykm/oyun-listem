export type OyunDurumu = 'oynuyor' | 'bitirdi' | 'birakti' | 'oynayacak'

export interface Oyun {
  id: string
  ad: string
  tur: string
  platform: string
  durum: OyunDurumu
  puan: number | null
  not: string
  eklenmeTarihi: string
  guncellenmeTarihi: string
}

export type OyunFormVerisi = Omit<Oyun, 'id' | 'eklenmeTarihi' | 'guncellenmeTarihi'>

export type Siralama = 'yeni' | 'puan' | 'ad'

export interface Filtre {
  arama: string
  tur: string
  platform: string
  durum: OyunDurumu | ''
  siralama: Siralama
}
