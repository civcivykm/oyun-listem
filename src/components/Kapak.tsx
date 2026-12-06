import { gorselBozuk, useOyunGorseli } from '../utils/gorsel'
import { kapakTasarimi, platformSeridi } from '../utils/kapak'

interface Props {
  ad: string
  tur: string
  platformlar?: string[]
  boyut?: 'kucuk' | 'orta' | 'buyuk'
  className?: string
  gorselAdi?: string
}

function yaziBoyutu(ad: string, boyut: NonNullable<Props['boyut']>) {
  const uzunluk = ad.length
  const basamak = uzunluk <= 8 ? 0 : uzunluk <= 16 ? 1 : uzunluk <= 28 ? 2 : 3
  const olcek = { kucuk: [21, 18, 15, 13], orta: [38, 30, 24, 19], buyuk: [50, 40, 32, 26] }[boyut]
  return olcek[basamak]
}

export default function Kapak({ ad, tur, platformlar = [], boyut = 'orta', className = '', gorselAdi = ad }: Props) {
  const tasarim = kapakTasarimi(ad, tur)
  const gorsel = useOyunGorseli(gorselAdi)
  const serit = platformlar.length > 0 ? platformSeridi(platformlar) : null

  return (
    <div
      className={`relative isolate flex aspect-[3/4] flex-col overflow-hidden rounded-lg shadow-[0_10px_24px_-12px_rgb(0_0_0/0.7)] ${className}`}
      role="img"
      aria-label={`${ad} kapağı`}
    >
      <div aria-hidden className="absolute inset-0 -z-20" style={{ background: tasarim.zemin, filter: `hue-rotate(${tasarim.ton}deg)` }} />
      {gorsel ? (
        <img
          src={gorsel}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => gorselBozuk(gorselAdi)}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.16]"
          style={{ backgroundImage: tasarim.desen.resim, backgroundSize: tasarim.desen.boyut }}
        />
      )}
      <div
        aria-hidden
        className="absolute -bottom-6 -right-6 -z-10 size-3/4 opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)]"
        style={{ backgroundImage: 'radial-gradient(rgb(0 0 0 / 0.55) 1.3px, transparent 1.7px)', backgroundSize: '7px 7px' }}
      />
      {serit && (
        <div
          className={`truncate font-bold text-white ${boyut === 'kucuk' ? 'px-1.5 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[11px]'}`}
          style={{ background: serit.renk, whiteSpace: 'pre' }}
        >
          {serit.yazi}
        </div>
      )}
      <div className="mt-auto bg-linear-to-t from-black/80 via-black/40 to-transparent p-3 pt-12">
        <p
          lang="en"
          className="line-clamp-4 font-baslik font-extrabold italic uppercase leading-[0.95] text-balance text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.35)]"
          style={{ fontSize: yaziBoyutu(ad, boyut) }}
        >
          {ad}
        </p>
      </div>
    </div>
  )
}
