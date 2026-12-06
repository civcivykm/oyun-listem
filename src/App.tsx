import { useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import type { Oyun, OyunFormVerisi } from './interfaces/Oyun'
import type { KatalogOyunu } from './interfaces/Katalog'
import { OyunProvider } from './context/OyunContext'
import { useOyunlar } from './context/useOyunlar'
import { OturumProvider } from './context/OturumContext'
import { useOturum } from './context/useOturum'
import AgArkaPlan from './components/AgArkaPlan'
import KaynakNotu from './components/KaynakNotu'
import Navbar from './components/Navbar'
import OyunFormu from './components/OyunFormu'
import OyunlarimSayfasi from './pages/OyunlarimSayfasi'
import OnerilerSayfasi from './pages/OnerilerSayfasi'
import BulunamadiSayfasi from './pages/BulunamadiSayfasi'
import GirisSayfasi from './pages/GirisSayfasi'
import KayitSayfasi from './pages/KayitSayfasi'

interface YonlendirmeDurumu {
  hedef?: string
}

function GirisSonrasiYonlendir() {
  const hedef = (useLocation().state as YonlendirmeDurumu | null)?.hedef ?? '/'
  return <Navigate to={hedef} replace />
}

function GiriseYonlendir() {
  const { pathname } = useLocation()
  return <Navigate to="/giris" replace state={{ hedef: pathname } satisfies YonlendirmeDurumu} />
}

function Uygulama() {
  const { oyunlar, oyunEkle, oyunGuncelle } = useOyunlar()
  const [formAcik, setFormAcik] = useState(false)
  const [duzenlenen, setDuzenlenen] = useState<Oyun | null>(null)
  const [baslangicVerisi, setBaslangicVerisi] = useState<Partial<OyunFormVerisi>>()
  const [formAnahtari, setFormAnahtari] = useState(0)
  const [bildirim, setBildirim] = useState('')
  const zamanlayici = useRef<number>(undefined)

  function bildir(mesaj: string) {
    setBildirim(mesaj)
    window.clearTimeout(zamanlayici.current)
    zamanlayici.current = window.setTimeout(() => setBildirim(''), 2500)
  }

  function yeniOyunFormu(veri?: Partial<OyunFormVerisi>) {
    setDuzenlenen(null)
    setBaslangicVerisi(veri)
    setFormAnahtari((n) => n + 1)
    setFormAcik(true)
  }

  function duzenlemeFormu(oyun: Oyun) {
    setDuzenlenen(oyun)
    setFormAnahtari((n) => n + 1)
    setFormAcik(true)
  }

  function onerilenOyunuEkle(oyun: KatalogOyunu) {
    yeniOyunFormu({ ad: oyun.ad, tur: oyun.tur, platform: oyun.platformlar[0], durum: 'oynayacak', puan: null })
  }

  function kaydet(veri: OyunFormVerisi) {
    if (duzenlenen) {
      oyunGuncelle(duzenlenen.id, veri)
      bildir(`${veri.ad} güncellendi`)
    } else {
      oyunEkle(veri)
      bildir(`${veri.ad} listene eklendi`)
    }
    setFormAcik(false)
  }

  return (
    <>
      <AgArkaPlan />
      <Navbar onOyunEkle={() => yeniOyunFormu()} />

      <main>
        <Routes>
          <Route path="/" element={<OyunlarimSayfasi onYeniOyun={() => yeniOyunFormu()} onDuzenle={duzenlemeFormu} onBildir={bildir} />} />
          <Route path="/oneriler" element={<OnerilerSayfasi onListeyeEkle={onerilenOyunuEkle} />} />
          <Route path="/giris" element={<GirisSonrasiYonlendir />} />
          <Route path="/kayit" element={<GirisSonrasiYonlendir />} />
          <Route path="*" element={<BulunamadiSayfasi />} />
        </Routes>
      </main>
      <KaynakNotu />

      <OyunFormu
        key={formAnahtari}
        acik={formAcik}
        duzenlenen={duzenlenen}
        baslangicVerisi={baslangicVerisi}
        mevcutAdlar={oyunlar.map((o) => o.ad)}
        onKaydet={kaydet}
        onKapat={() => setFormAcik(false)}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-yazi px-5 py-2.5 text-sm font-bold text-gece shadow-lg transition-opacity ${
          bildirim ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {bildirim}
      </div>
    </>
  )
}

function Kok() {
  const { kullanici } = useOturum()

  if (!kullanici) {
    return (
      <Routes>
        <Route path="/giris" element={<GirisSayfasi />} />
        <Route path="/kayit" element={<KayitSayfasi />} />
        <Route path="*" element={<GiriseYonlendir />} />
      </Routes>
    )
  }

  return (
    <OyunProvider key={kullanici} kullaniciAdi={kullanici}>
      <Uygulama />
    </OyunProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <OturumProvider>
        <Kok />
      </OturumProvider>
    </BrowserRouter>
  )
}
