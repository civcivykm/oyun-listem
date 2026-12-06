import { useMemo, useState } from 'react'
import type { KatalogOyunu } from '../interfaces/Katalog'
import { useOyunlar } from '../context/useOyunlar'
import { KATALOG } from '../data/katalog'
import { oneriHesapla } from '../utils/oneri'
import { PLATFORMLAR } from '../utils/sabitler'

interface Props {
  onListeyeEkle: (oyun: KatalogOyunu) => void
}

export default function OnerilerSayfasi({ onListeyeEkle }: Props) {
  const { oyunlar } = useOyunlar()
  const [platform, setPlatform] = useState('')

  const oneriler = useMemo(() => oneriHesapla(oyunlar, KATALOG, platform).slice(0, 9), [oyunlar, platform])
  const puanliOyunVar = oyunlar.some((o) => o.puan !== null)

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-10">
      <h1 className="font-baslik text-4xl font-extrabold tracking-tight sm:text-5xl">Sana önerilenler</h1>
      <p className="mt-3 max-w-2xl text-lg text-soluk">
        Yüksek puan verdiğin oyunların türlerine ve özelliklerine bakıyoruz; düşük puan verdiklerine benzeyenleri geri plana atıyoruz.
      </p>

      <label className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-soluk">
        Platform
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="rounded-xl border border-cizgi bg-raf px-3 py-2.5 text-yazi focus:border-puan focus:outline-none"
        >
          <option value="">Hepsi</option>
          {PLATFORMLAR.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>

      {!puanliOyunVar ? (
        <p className="mt-12 text-soluk">Öneri yapabilmek için listende en az bir oyuna puan vermiş olman gerekiyor.</p>
      ) : oneriler.length === 0 ? (
        <p className="mt-12 text-soluk">Bu platformda zevkine uyan yeni bir oyun bulamadık. Başka bir platform seçmeyi dene.</p>
      ) : (
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {oneriler.map(({ oyun, nedenler }, sira) => (
            <li key={oyun.ad} className="flex flex-col gap-4 rounded-2xl border border-cizgi/70 bg-raf p-5">
              <div className="flex items-start gap-4">
                <span className="font-baslik text-4xl font-extrabold leading-none text-raf-acik">{sira + 1}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-baslik text-lg font-semibold leading-snug">{oyun.ad}</h3>
                  <p className="mt-1 text-sm text-soluk">
                    {oyun.tur}, {oyun.yil}
                  </p>
                </div>
              </div>

              {nedenler.length > 0 && (
                <p className="text-sm text-yazi/85">
                  Sevdiğin şeyler: <span className="text-puan">{nedenler.slice(0, 3).join(', ')}</span>
                </p>
              )}

              <button
                onClick={() => onListeyeEkle(oyun)}
                className="mt-auto self-start rounded-full border border-cizgi px-4 py-2 text-sm font-bold hover:border-puan hover:text-puan"
              >
                Listeme ekle
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
