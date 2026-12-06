import type { Oyun } from '../interfaces/Oyun'
import { durumBilgisi } from '../utils/sabitler'
import PuanRozeti from './PuanRozeti'

interface Props {
  oyun: Oyun
  onDuzenle: (oyun: Oyun) => void
  onSil: (oyun: Oyun) => void
}

export default function OyunKarti({ oyun, onDuzenle, onSil }: Props) {
  const durum = durumBilgisi(oyun.durum)

  return (
    <article
      className="flex flex-col gap-4 rounded-2xl border border-cizgi/70 bg-raf p-5"
      style={{ boxShadow: `inset 4px 0 0 ${durum.renk}` }}
    >
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-baslik text-lg font-semibold leading-snug">{oyun.ad}</h3>
          <p className="mt-1 text-sm text-soluk">
            {oyun.tur}, {oyun.platform}
          </p>
        </div>
        <PuanRozeti puan={oyun.puan} />
      </div>

      {oyun.not && <p className="line-clamp-2 text-sm leading-relaxed text-yazi/85">{oyun.not}</p>}

      <div className="mt-auto flex items-center gap-2 pt-1">
        <span className="flex items-center gap-2 text-sm font-bold" style={{ color: durum.renk }}>
          <span className="size-2 rounded-full" style={{ background: durum.renk }} aria-hidden />
          {durum.ad}
        </span>

        <div className="ml-auto flex gap-1">
          <button
            onClick={() => onDuzenle(oyun)}
            className="rounded-lg px-3 py-1.5 text-sm text-soluk hover:bg-raf-acik hover:text-yazi"
          >
            Düzenle
          </button>
          <button
            onClick={() => onSil(oyun)}
            className="rounded-lg px-3 py-1.5 text-sm text-soluk hover:bg-birakti/15 hover:text-birakti"
          >
            Sil
          </button>
        </div>
      </div>
    </article>
  )
}
