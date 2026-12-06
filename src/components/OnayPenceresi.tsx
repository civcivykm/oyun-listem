import { useEffect, useRef } from 'react'

interface Props {
  acik: boolean
  baslik: string
  mesaj: string
  onayMetni: string
  onOnayla: () => void
  onKapat: () => void
}

export default function OnayPenceresi({ acik, baslik, mesaj, onayMetni, onOnayla, onKapat }: Props) {
  const pencere = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (acik) pencere.current?.showModal()
    else pencere.current?.close()
  }, [acik])

  return (
    <dialog ref={pencere} onClose={onKapat} className="m-auto w-[min(26rem,92vw)] rounded-3xl border border-cizgi bg-raf p-6 text-yazi">
      <h2 className="font-baslik text-xl font-extrabold">{baslik}</h2>
      <p className="mt-2 text-soluk">{mesaj}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button onClick={onKapat} className="rounded-full px-5 py-2.5 text-sm font-bold text-soluk hover:text-yazi">
          Vazgeç
        </button>
        <button onClick={onOnayla} className="rounded-full bg-birakti px-5 py-2.5 text-sm font-bold text-gece hover:brightness-110">
          {onayMetni}
        </button>
      </div>
    </dialog>
  )
}
