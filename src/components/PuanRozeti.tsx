interface Props {
  puan: number | null
  boyut?: 'kucuk' | 'buyuk'
}

export default function PuanRozeti({ puan, boyut = 'buyuk' }: Props) {
  const olcu = boyut === 'buyuk' ? 'size-14 text-2xl' : 'size-11 text-lg'

  if (puan === null) {
    return (
      <div
        className={`${olcu} grid shrink-0 place-items-center rounded-full border-2 border-dashed border-white/50 bg-gece/70 font-baslik text-white/80 backdrop-blur-sm`}
        title="Henüz puan verilmedi"
      >
        <span className="sr-only">Puan yok</span>
        <span aria-hidden>?</span>
      </div>
    )
  }

  return (
    <div
      className={`${olcu} grid shrink-0 rotate-[-8deg] place-items-center rounded-full bg-puan font-baslik font-extrabold text-gece shadow-[0_4px_10px_rgb(0_0_0/0.45),inset_0_-3px_0_rgb(0_0_0/0.18)] ring-2 ring-gece`}
      title={`Puan: ${puan}/10`}
    >
      {puan}
    </div>
  )
}
