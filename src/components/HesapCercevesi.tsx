import type { FormEvent, ReactNode } from 'react'
import Logo from './Logo'

interface Props {
  baslik: string
  aciklama: string
  hata: string
  bekliyor: boolean
  butonYazisi: string
  onGonder: (e: FormEvent) => void
  altKisim: ReactNode
  children: ReactNode
}

export default function HesapCercevesi({ baslik, aciklama, hata, bekliyor, butonYazisi, onGonder, altKisim, children }: Props) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-5 py-12">
      <Logo />

      <form
        onSubmit={onGonder}
        noValidate
        className="mt-8 flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-cizgi bg-raf p-7"
      >
        <div>
          <h1 className="font-baslik text-3xl font-extrabold tracking-tight">{baslik}</h1>
          <p className="mt-1.5 text-soluk">{aciklama}</p>
        </div>

        {children}

        {hata && (
          <p role="alert" className="rounded-xl bg-birakti/15 px-3 py-2 text-sm text-birakti">
            {hata}
          </p>
        )}

        <button
          type="submit"
          disabled={bekliyor}
          className="mt-1 rounded-full bg-puan px-6 py-3 font-bold text-gece hover:brightness-110 disabled:opacity-60"
        >
          {bekliyor ? 'Bekle…' : butonYazisi}
        </button>

        <p className="text-center text-sm text-soluk">{altKisim}</p>
      </form>

      <p className="mt-6 max-w-sm text-center text-xs text-soluk">
        Hesabın ve oyun listen bu tarayıcıda saklanır; başka bir cihazdan girdiğinde görünmez.
      </p>
    </main>
  )
}
