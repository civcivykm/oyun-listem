import { useEffect, useSyncExternalStore } from 'react'

const ANAHTAR = import.meta.env.VITE_RAWG_ANAHTARI?.trim() ?? ''
const ONBELLEK_ANAHTARI = 'oyun-listem:gorseller'
const BULUNAMADI = ''

interface RawgSonucu {
  name: string
  background_image: string | null
}

function onbellegiOku(): Map<string, string> {
  try {
    const kayit = localStorage.getItem(ONBELLEK_ANAHTARI)
    return new Map(kayit ? (Object.entries(JSON.parse(kayit)) as [string, string][]) : [])
  } catch {
    return new Map()
  }
}

const onbellek = onbellegiOku()
const bekleyenler = new Set<string>()
const dinleyiciler = new Set<() => void>()

function anahtarYap(ad: string) {
  return ad.trim().toLocaleLowerCase('en')
}

function kaydet(ad: string, adres: string) {
  onbellek.set(anahtarYap(ad), adres)
  try {
    localStorage.setItem(ONBELLEK_ANAHTARI, JSON.stringify(Object.fromEntries(onbellek)))
  } catch {
    console.warn('Oyun görseli tarayıcıya kaydedilemedi')
  }
  dinleyiciler.forEach((dinleyici) => dinleyici())
}

function kucult(adres: string) {
  return adres.replace('/media/games/', '/media/resize/640/-/games/').replace('/media/screenshots/', '/media/resize/640/-/screenshots/')
}

function enIyiSonuc(ad: string, sonuclar: RawgSonucu[]) {
  const aranan = anahtarYap(ad)
  return sonuclar.find((s) => anahtarYap(s.name) === aranan && s.background_image) ?? sonuclar.find((s) => s.background_image)
}

async function getir(ad: string) {
  const anahtar = anahtarYap(ad)
  if (bekleyenler.has(anahtar)) return
  bekleyenler.add(anahtar)

  try {
    const adres = `https://api.rawg.io/api/games?key=${ANAHTAR}&search=${encodeURIComponent(ad)}&search_precise=true&page_size=5`
    const yanit = await fetch(adres)
    if (!yanit.ok) throw new Error(`RAWG yanıtı: ${yanit.status}`)
    const veri = (await yanit.json()) as { results: RawgSonucu[] }
    const sonuc = enIyiSonuc(ad, veri.results ?? [])
    kaydet(ad, sonuc?.background_image ? kucult(sonuc.background_image) : BULUNAMADI)
  } catch (hata) {
    console.warn('Oyun görseli alınamadı:', hata)
  } finally {
    bekleyenler.delete(anahtar)
  }
}

export function gorselBozuk(ad: string) {
  kaydet(ad, BULUNAMADI)
}

function abone(dinleyici: () => void) {
  dinleyiciler.add(dinleyici)
  return () => dinleyiciler.delete(dinleyici)
}

export const gorselServisiAcik = ANAHTAR.length > 0

export function useOyunGorseli(ad: string, etkin = true) {
  const anahtar = anahtarYap(ad)
  const aktif = gorselServisiAcik && etkin && anahtar.length >= 2
  const adres = useSyncExternalStore(abone, () => (aktif ? onbellek.get(anahtar) : BULUNAMADI))

  useEffect(() => {
    if (aktif && adres === undefined) void getir(ad)
  }, [aktif, adres, ad])

  return adres || null
}
