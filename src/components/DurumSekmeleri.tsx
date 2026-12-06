import type { Oyun, OyunDurumu } from '../interfaces/Oyun'
import { DURUMLAR } from '../utils/sabitler'

interface Props {
  oyunlar: Oyun[]
  secili: OyunDurumu | ''
  onSec: (durum: OyunDurumu | '') => void
}

export default function DurumSekmeleri({ oyunlar, secili, onSec }: Props) {
  const sekmeler = [
    { deger: '' as const, ad: 'Hepsi', renk: 'var(--color-yazi)', sayi: oyunlar.length },
    ...DURUMLAR.map((d) => ({ ...d, sayi: oyunlar.filter((o) => o.durum === d.deger).length })),
  ]

  return (
    <div role="tablist" aria-label="Duruma göre filtrele" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {sekmeler.map((s) => {
        const aktif = secili === s.deger
        return (
          <button
            key={s.deger || 'hepsi'}
            role="tab"
            aria-selected={aktif}
            onClick={() => onSec(s.deger)}
            className={`flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
              aktif ? 'border-transparent text-gece' : 'border-cizgi text-soluk hover:border-soluk hover:text-yazi'
            }`}
            style={aktif ? { background: s.renk } : undefined}
          >
            {s.ad}
            <span
              className={`min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs ${aktif ? 'bg-gece/15' : 'bg-raf-acik text-yazi'}`}
            >
              {s.sayi}
            </span>
          </button>
        )
      })}
    </div>
  )
}
