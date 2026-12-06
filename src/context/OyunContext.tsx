import { useEffect, useState, type ReactNode } from 'react'
import type { Oyun, OyunFormVerisi } from '../interfaces/Oyun'
import { ORNEK_OYUNLAR } from '../data/ornekOyunlar'
import { ESKI_OYUN_ANAHTARI, oyunAnahtari } from '../utils/sabitler'
import { OyunContext } from './oyunContextNesnesi'

function kayitliOyunlariOku(anahtar: string): Oyun[] {
  try {
    localStorage.removeItem(ESKI_OYUN_ANAHTARI)
    const kayit = localStorage.getItem(anahtar)
    const oyunlar = kayit ? (JSON.parse(kayit) as Oyun[]) : []
    return oyunlar.filter((oyun) => !oyun.id.startsWith('ornek-'))
  } catch {
    return []
  }
}

interface Props {
  kullaniciAdi: string
  children: ReactNode
}

export function OyunProvider({ kullaniciAdi, children }: Props) {
  const anahtar = oyunAnahtari(kullaniciAdi)
  const [oyunlar, setOyunlar] = useState<Oyun[]>(() => kayitliOyunlariOku(anahtar))

  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(oyunlar))
    } catch {
      console.warn('Oyunlar tarayıcıya kaydedilemedi')
    }
  }, [anahtar, oyunlar])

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

  function ornekleriYukle() {
    setOyunlar(ORNEK_OYUNLAR.map((oyun) => ({ ...oyun, id: crypto.randomUUID() })))
  }

  return (
    <OyunContext.Provider value={{ oyunlar, oyunEkle, oyunGuncelle, oyunSil, ornekleriYukle }}>
      {children}
    </OyunContext.Provider>
  )
}
