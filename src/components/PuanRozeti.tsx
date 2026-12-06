interface Props {
  puan: number | null
  boyut?: 'kucuk' | 'buyuk'
}

export default function PuanRozeti({ puan, boyut = 'buyuk' }: Props) {
  const olcu = boyut === 'buyuk' ? 'size-14 text-2xl' : 'size-10 text-lg'

  if (puan === null) {
    return (
      <div
        className={`${olcu} grid shrink-0 place-items-center rounded-full border-2 border-dashed border-cizgi font-baslik text-soluk`}
        title="Henüz puan verilmedi"
      >
        –
      </div>
    )
  }

  return (
    <div
      className={`${olcu} grid shrink-0 place-items-center rounded-full bg-puan font-baslik font-extrabold text-gece shadow-[inset_0_-3px_0_rgb(0_0_0/0.18)]`}
      title={`Puan: ${puan}/10`}
    >
      {puan}
    </div>
  )
}
