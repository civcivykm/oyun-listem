import { useEffect, useState, type ReactNode } from 'react'
import type { Oyun, OyunFormVerisi } from '../interfaces/Oyun'
import { ORNEK_OYUNLAR } from '../data/ornekOyunlar'
import { DEPOLAMA_ANAHTARI } from '../utils/sabitler'
import { OyunContext } from './oyunContextNesnesi'

function kayitliOyunlariOku(): Oyun[] {
  try {
    const kayit = localStorage.getItem(DEPOLAMA_ANAHTARI)
    return kayit ? (JSON.parse(kayit) as Oyun[]) : ORNEK_OYUNLAR
  } catch {
    return ORNEK_OYUNLAR
  }
}

export function OyunProvider({ children }: { children: ReactNode }) {
  const [oyunlar, setOyunlar] = useState<Oyun[]>(kayitliOyunlariOku)

  useEffect(() => {
    try {
      localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(oyunlar))
    } catch {
      console.warn('Oyunlar tarayıcıya kaydedilemedi')
    }
  }, [oyunlar])

  function oyunEkle(veri: OyunFormVerisi) {
    const simdi = new Date().toISOString()
    const yeniOyun: Oyun = { ...veri, id: crypto.randomUUID(), eklenmeTarihi: simdi, guncellenmeTarihi: simdi }

    setOyunlar((onceki) => [yeniOyun, ...onceki])
    return yeniOyun
  }

  function oyunGuncelle(id: string, veri: OyunFormVerisi) {
    setOyunlar((onceki) =>
      onceki.map((oyun) => (oyun.id === id ? { ...oyun, ...veri, guncellenmeTarihi: new Date().toISOString() } : oyun)),
    )
  }

  function oyunSil(id: string) {
    setOyunlar((onceki) => onceki.filter((oyun) => oyun.id !== id))
  }

  return (
    <OyunContext.Provider value={{ oyunlar, oyunEkle, oyunGuncelle, oyunSil }}>{children}</OyunContext.Provider>
  )
}
