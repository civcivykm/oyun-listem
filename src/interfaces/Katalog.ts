export interface KatalogOyunu {
  ad: string
  tur: string
  platformlar: string[]
  etiketler: string[]
  yil: number | null
}

export interface Oneri {
  oyun: KatalogOyunu
  skor: number
  nedenler: string[]
}
