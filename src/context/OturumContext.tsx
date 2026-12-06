import { useState, type ReactNode } from 'react'
import type { Kullanici } from '../interfaces/Kullanici'
import { sifreyiOzetle, tuzUret } from '../utils/sifre'
import { ESKI_OYUN_ANAHTARI, KULLANICILAR_ANAHTARI, OTURUM_ANAHTARI, oyunAnahtari } from '../utils/sabitler'
import { OturumContext } from './oturumContextNesnesi'

const KULLANICI_ADI_KURALI = /^[A-Za-z0-9_çğıöşüÇĞİÖŞÜ]{3,20}$/

function kullanicilariOku(): Kullanici[] {
  try {
    const kayit = localStorage.getItem(KULLANICILAR_ANAHTARI)
    return kayit ? (JSON.parse(kayit) as Kullanici[]) : []
  } catch {
    return []
  }
}

function kullaniciBul(kullanicilar: Kullanici[], kullaniciAdi: string) {
  const aranan = kullaniciAdi.toLocaleLowerCase('tr')
  return kullanicilar.find((k) => k.kullaniciAdi.toLocaleLowerCase('tr') === aranan)
}

function kayitliOturumuOku() {
  try {
    const ad = localStorage.getItem(OTURUM_ANAHTARI)
    return ad ? (kullaniciBul(kullanicilariOku(), ad)?.kullaniciAdi ?? null) : null
  } catch {
    return null
  }
}

function oturumuKaydet(kullaniciAdi: string | null) {
  try {
    if (kullaniciAdi) localStorage.setItem(OTURUM_ANAHTARI, kullaniciAdi)
    else localStorage.removeItem(OTURUM_ANAHTARI)
  } catch {
    console.warn('Oturum bilgisi tarayıcıya kaydedilemedi')
  }
}

function eskiListeyiTasi(kullaniciAdi: string) {
  const eskiListe = localStorage.getItem(ESKI_OYUN_ANAHTARI)
  if (eskiListe) {
    localStorage.setItem(oyunAnahtari(kullaniciAdi), eskiListe)
    localStorage.removeItem(ESKI_OYUN_ANAHTARI)
  }
}

export function OturumProvider({ children }: { children: ReactNode }) {
  const [kullanici, setKullanici] = useState<string | null>(kayitliOturumuOku)

  async function kayitOl(kullaniciAdi: string, sifre: string) {
    const ad = kullaniciAdi.trim()

    if (!KULLANICI_ADI_KURALI.test(ad)) {
      return 'Kullanıcı adı 3–20 karakter olmalı; harf, rakam ve alt çizgi kullanabilirsin.'
    }
    if (sifre.length < 6) {
      return 'Şifre en az 6 karakter olmalı.'
    }

    const kullanicilar = kullanicilariOku()
    if (kullaniciBul(kullanicilar, ad)) {
      return 'Bu kullanıcı adı alınmış, başka bir tane dene.'
    }

    const tuz = tuzUret()
    const yeniKullanici: Kullanici = {
      kullaniciAdi: ad,
      sifreOzeti: await sifreyiOzetle(sifre, tuz),
      tuz,
      kayitTarihi: new Date().toISOString(),
    }

    try {
      localStorage.setItem(KULLANICILAR_ANAHTARI, JSON.stringify([...kullanicilar, yeniKullanici]))
      if (kullanicilar.length === 0) eskiListeyiTasi(ad)
    } catch {
      return 'Hesap tarayıcıya kaydedilemedi. Tarayıcının depolama iznini kontrol et.'
    }

    oturumuKaydet(ad)
    setKullanici(ad)
    return null
  }

  async function girisYap(kullaniciAdi: string, sifre: string) {
    const kayitli = kullaniciBul(kullanicilariOku(), kullaniciAdi.trim())
    const ozet = kayitli ? await sifreyiOzetle(sifre, kayitli.tuz) : null

    if (!kayitli || ozet !== kayitli.sifreOzeti) {
      return 'Kullanıcı adı veya şifre hatalı.'
    }

    oturumuKaydet(kayitli.kullaniciAdi)
    setKullanici(kayitli.kullaniciAdi)
    return null
  }

  function cikisYap() {
    oturumuKaydet(null)
    setKullanici(null)
  }

  return (
    <OturumContext.Provider value={{ kullanici, kayitOl, girisYap, cikisYap }}>{children}</OturumContext.Provider>
  )
}
