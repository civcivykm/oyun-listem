import { kapakTasarimi, platformSeridi } from '../utils/kapak'

interface Props {
  ad: string
  tur: string
  platformlar?: string[]
  boyut?: 'kucuk' | 'orta' | 'buyuk'
  className?: string
}

function yaziBoyutu(ad: string, boyut: NonNullable<Props['boyut']>) {
  const uzunluk = ad.length
  const basamak = uzunluk <= 8 ? 0 : uzunluk <= 16 ? 1 : uzunluk <= 28 ? 2 : 3
  const olcek = { kucuk: [17, 15, 13, 12], orta: [30, 24, 19, 16], buyuk: [40, 32, 26, 21] }[boyut]
  return olcek[basamak]
}

export default function Kapak({ ad, tur, platformlar = [], boyut = 'orta', className = '' }: Props) {
  const tasarim = kapakTasarimi(ad, tur)
  const serit = platformlar.length > 0 ? platformSeridi(platformlar) : null

  return (
    <div
      className={`relative isolate flex aspect-[3/4] flex-col overflow-hidden rounded-lg shadow-[0_10px_24px_-12px_rgb(0_0_0/0.7)] ${className}`}
      role="img"
      aria-label={`${ad} kapağı`}
    >
      <div aria-hidden className="absolute inset-0 -z-20" style={{ background: tasarim.zemin, filter: `hue-rotate(${tasarim.ton}deg)` }} />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.16]"
        style={{ backgroundImage: tasarim.desen.resim, backgroundSize: tasarim.desen.boyut }}
      />
      {serit && (
        <div
          className={`truncate font-bold text-white ${boyut === 'kucuk' ? 'px-1.5 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[11px]'}`}
          style={{ background: serit.renk, whiteSpace: 'pre' }}
        >
          {serit.yazi}
        </div>
      )}
      <div className="mt-auto bg-linear-to-t from-black/60 via-black/25 to-transparent p-3 pt-10">
        <p
          className="line-clamp-4 font-baslik font-extrabold leading-[1.02] tracking-tight text-balance text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.35)]"
          style={{ fontSize: yaziBoyutu(ad, boyut) }}
        >
          {ad}
        </p>
      </div>
    </div>
  )
}
