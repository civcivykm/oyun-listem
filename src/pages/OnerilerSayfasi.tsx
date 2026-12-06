import { useMemo, useState } from 'react'
import type { KatalogOyunu } from '../interfaces/Katalog'
import { useOyunlar } from '../context/useOyunlar'
import { KATALOG } from '../data/katalog'
import { oneriHesapla } from '../utils/oneri'
import { PLATFORMLAR } from '../utils/sabitler'
import Kapak from '../components/Kapak'

interface Props {
  onListeyeEkle: (oyun: KatalogOyunu) => void
}

const SAYFA_BOYUTU = 12

function bilgi(oyun: KatalogOyunu) {
  return `${oyun.tur}, ${oyun.yil ?? 'yakında'}`
}

function Nedenler({ nedenler }: { nedenler: string[] }) {
  if (nedenler.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Neden önerildi">
      {nedenler.slice(0, 3).map((n) => (
        <li key={n} className="rounded-full bg-puan/12 px-2.5 py-0.5 text-xs font-bold text-puan">
          {n}
        </li>
      ))}
    </ul>
  )
}

export default function OnerilerSayfasi({ onListeyeEkle }: Props) {
  const { oyunlar } = useOyunlar()
  const [platform, setPlatform] = useState('')
  const [adet, setAdet] = useState(SAYFA_BOYUTU + 1)

  const tumOneriler = useMemo(() => oneriHesapla(oyunlar, KATALOG, platform), [oyunlar, platform])
  const [ilk, ...digerleri] = tumOneriler.slice(0, adet)
  const puanliOyunVar = oyunlar.some((o) => o.puan !== null)

  function platformDegisti(yeni: string) {
    setPlatform(yeni)
    setAdet(SAYFA_BOYUTU + 1)
  }

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-10">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <div className="max-w-2xl">
          <h1 className="baski font-baslik text-6xl font-extrabold leading-none sm:text-8xl">Sana önerilenler</h1>
          <p className="mt-3 text-soluk">
            Yüksek puan verdiğin oyunların türüne ve özelliklerine bakıp {KATALOG.length} oyunluk katalogdan seçiyoruz. Düşük puan verdiklerine
            benzeyenler geride kalıyor.
          </p>
        </div>
        <label className="ml-auto flex items-center gap-3 text-sm font-bold text-soluk">
          Platform
          <select
            value={platform}
            onChange={(e) => platformDegisti(e.target.value)}
            className="rounded-xl border border-cizgi bg-raf/80 px-3 py-2.5 text-yazi focus:border-puan focus:outline-none"
          >
            <option value="">Hepsi</option>
            {PLATFORMLAR.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>

      {!puanliOyunVar ? (
        <p className="mt-16 text-center text-soluk">Öneri yapabilmek için listende en az bir oyuna puan vermiş olman gerekiyor.</p>
      ) : !ilk ? (
        <p className="mt-16 text-center text-soluk">Bu platformda zevkine uyan yeni bir oyun bulamadık. Başka bir platform seçmeyi dene.</p>
      ) : (
        <>
          <article className="mt-10 grid gap-6 rounded-3xl border border-cizgi/70 bg-raf/80 p-5 shadow-[8px_8px_0_var(--color-puan)] sm:grid-cols-[13rem_1fr] sm:p-6">
            <Kapak ad={ilk.oyun.ad} tur={ilk.oyun.tur} platformlar={ilk.oyun.platformlar} boyut="buyuk" className="w-44 sm:w-full" />
            <div className="flex flex-col gap-4 sm:py-2">
              <p className="font-bold text-puan">En çok sana uyan</p>
              <div>
                <h2 className="font-baslik text-4xl font-extrabold leading-none sm:text-5xl">{ilk.oyun.ad}</h2>
                <p className="mt-1 text-soluk">{bilgi(ilk.oyun)}</p>
              </div>
              <Nedenler nedenler={ilk.nedenler} />
              <p className="text-sm text-soluk">{ilk.oyun.platformlar.join(', ')}</p>
              <button
                onClick={() => onListeyeEkle(ilk.oyun)}
                className="mt-auto self-start rounded-full bg-puan px-6 py-3 font-bold text-gece hover:brightness-110"
              >
                Listeme ekle
              </button>
            </div>
          </article>

          {digerleri.length > 0 && (
            <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" start={2}>
              {digerleri.map(({ oyun, nedenler }, sira) => (
                <li key={oyun.ad} className="flex flex-col">
                  <div className="relative">
                    <Kapak ad={oyun.ad} tur={oyun.tur} platformlar={oyun.platformlar} boyut="kucuk" />
                    <span className="absolute -right-2 -top-2 grid size-8 place-items-center rounded-full bg-yazi font-baslik text-sm font-extrabold text-gece ring-2 ring-gece">
                      {sira + 2}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-soluk">{bilgi(oyun)}</p>
                  <div className="mt-2">
                    <Nedenler nedenler={nedenler.slice(0, 2)} />
                  </div>
                  <button
                    onClick={() => onListeyeEkle(oyun)}
                    className="mt-3 self-start rounded-full border border-cizgi px-3.5 py-1.5 text-sm font-bold hover:border-puan hover:text-puan"
                  >
                    Listeme ekle
                  </button>
                </li>
              ))}
            </ol>
          )}

          {tumOneriler.length > adet && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setAdet((n) => n + SAYFA_BOYUTU)}
                className="rounded-full border border-cizgi px-6 py-3 font-bold text-soluk hover:border-soluk hover:text-yazi"
              >
                Daha fazla öner
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
