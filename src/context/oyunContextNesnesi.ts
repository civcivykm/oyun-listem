import { createContext } from 'react'
import type { Oyun, OyunFormVerisi } from '../interfaces/Oyun'

export interface OyunContextDegeri {
  oyunlar: Oyun[]
  oyunEkle: (veri: OyunFormVerisi) => Oyun
  oyunGuncelle: (id: string, veri: OyunFormVerisi) => void
  oyunSil: (id: string) => void
  ornekleriYukle: () => void
}

export const OyunContext = createContext<OyunContextDegeri | null>(null)
