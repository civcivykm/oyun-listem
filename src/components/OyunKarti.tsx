import type { Oyun } from '../interfaces/Oyun'
import { durumBilgisi } from '../utils/sabitler'
import Kapak from './Kapak'
import PuanRozeti from './PuanRozeti'

interface Props {
  oyun: Oyun
  onDuzenle: (oyun: Oyun) => void
  onSil: (oyun: Oyun) => void
}

export default function OyunKarti({ oyun, onDuzenle, onSil }: Props) {
  const durum = durumBilgisi(oyun.durum)

  return (
    <article className="group flex flex-col">
      <div className="relative rounded-lg transition-[transform,box-shadow] duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[6px_6px_0_var(--color-puan)]">
        <button
          onClick={() => onDuzenle(oyun)}
          className="block w-full rounded-lg text-left"
          aria-label={`${oyun.ad} oyununu düzenle`}
        >
          <Kapak ad={oyun.ad} tur={oyun.tur} platformlar={[oyun.platform]} />
        </button>
        <div className="pointer-events-none absolute -right-2 -top-2">
          <PuanRozeti puan={oyun.puan} boyut="kucuk" />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="size-2 shrink-0 rounded-full" style={{ background: durum.renk }} aria-hidden />
        <span className="truncate text-sm font-bold" style={{ color: durum.renk }}>
          {durum.ad}
        </span>
        <span className="ml-auto shrink-0 text-xs text-soluk">{oyun.tur}</span>
      </div>

      {oyun.not && <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-soluk">{oyun.not}</p>}

      <div className="mt-2 flex gap-1 text-sm">
        <button
          onClick={() => onDuzenle(oyun)}
          className="rounded-md px-2 py-1 text-soluk hover:bg-raf-acik hover:text-yazi"
        >
          Düzenle
        </button>
        <button
          onClick={() => onSil(oyun)}
          className="rounded-md px-2 py-1 text-soluk hover:bg-birakti/15 hover:text-birakti"
        >
          Sil
        </button>
      </div>
    </article>
  )
}
