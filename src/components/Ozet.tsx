import type { Oyun } from '../interfaces/Oyun'

export default function Ozet({ oyunlar }: { oyunlar: Oyun[] }) {
  const puanlilar = oyunlar.filter((o) => o.puan !== null)
  const ortalama = puanlilar.length > 0 ? puanlilar.reduce((t, o) => t + (o.puan ?? 0), 0) / puanlilar.length : 0
  const bitirilen = oyunlar.filter((o) => o.durum === 'bitirdi').length
  const oynanan = oyunlar.filter((o) => o.durum === 'oynuyor').length

  return (
    <p className="text-lg text-soluk">
      Listende <strong className="text-yazi">{oyunlar.length} oyun</strong> var.{' '}
      <strong className="text-bitirdi">{bitirilen}</strong> tanesini bitirdin,{' '}
      <strong className="text-oynuyor">{oynanan}</strong> tanesini oynuyorsun
      {puanlilar.length > 0 && (
        <>
          , ortalama puanın <strong className="text-puan">{ortalama.toFixed(1)}</strong>
        </>
      )}
      .
    </p>
  )
}
