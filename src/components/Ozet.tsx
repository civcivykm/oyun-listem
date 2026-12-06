import type { Oyun } from '../interfaces/Oyun'

export default function Ozet({ oyunlar }: { oyunlar: Oyun[] }) {
  const puanlilar = oyunlar.filter((o) => o.puan !== null)
  const ortalama = puanlilar.length > 0 ? puanlilar.reduce((t, o) => t + (o.puan ?? 0), 0) / puanlilar.length : null
  const bitirilen = oyunlar.filter((o) => o.durum === 'bitirdi').length

  return (
    <div className="flex items-center gap-4">
      <p className="text-soluk">
        Rafında <strong className="text-yazi">{oyunlar.length} oyun</strong> var, <strong className="text-bitirdi">{bitirilen}</strong> tanesini
        bitirdin.
      </p>
      {ortalama !== null && (
        <div className="ml-auto flex shrink-0 items-center gap-2.5" title="Puan verdiğin oyunların ortalaması">
          <span className="text-right text-xs leading-tight text-soluk">
            ortalama
            <br />
            puanın
          </span>
          <span className="grid size-12 place-items-center rounded-full bg-puan font-baslik text-lg font-extrabold text-gece shadow-[inset_0_-3px_0_rgb(0_0_0/0.18)]">
            {ortalama.toFixed(1)}
          </span>
        </div>
      )}
    </div>
  )
}
