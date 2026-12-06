import { createContext } from 'react'

export interface OturumContextDegeri {
  kullanici: string | null
  kayitOl: (kullaniciAdi: string, sifre: string) => Promise<string | null>
  girisYap: (kullaniciAdi: string, sifre: string) => Promise<string | null>
  cikisYap: () => void
}

export const OturumContext = createContext<OturumContextDegeri | null>(null)
