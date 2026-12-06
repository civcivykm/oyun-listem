import type { FormEvent, ReactNode } from 'react'
import Kapak from './Kapak'
import AgArkaPlan from './AgArkaPlan'
import KaynakNotu from './KaynakNotu'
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

const VITRIN: [string, string, string[]][] = [
  ['Elden Ring', 'RPG', ['PC']],
  ['Hollow Knight: Silksong', 'Platform', ['Nintendo Switch']],
  ['Grand Theft Auto VI', 'Aksiyon', ['PlayStation']],
  ['Stardew Valley', 'Simülasyon', ['Mobil']],
  ['Counter-Strike 2', 'FPS', ['PC']],
  ['Resident Evil Requiem', 'Korku', ['Xbox']],
  ['Hades II', 'Roguelike', ['Nintendo Switch']],
  ['Metin2', 'MMORPG', ['PC']],
  ['Forza Horizon 6', 'Yarış', ['Xbox']],
  ['Clair Obscur: Expedition 33', 'RPG', ['PlayStation']],
  ['Minecraft', 'Sandbox', ['PC']],
  ['Tekken 8', 'Dövüş', ['PlayStation']],
  ['EA Sports FC 26', 'Spor', ['PlayStation']],
  ['Among Us', 'Parti', ['Mobil']],
  ['Civilization VII', 'Strateji', ['PC']],
]

export default function HesapCercevesi({ baslik, aciklama, hata, bekliyor, butonYazisi, onGonder, altKisim, children }: Props) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden border-r border-cizgi/50 lg:block" aria-hidden>
        <div className="absolute -inset-x-20 -top-24 flex -rotate-6 gap-4">
          {[0, 1, 2, 3, 4].map((sutun) => (
            <div key={sutun} className={`flex flex-1 flex-col gap-4 ${sutun % 2 ? 'pt-24' : ''}`}>
              {VITRIN.slice(sutun * 3, sutun * 3 + 3)
                .concat(VITRIN.slice(((sutun + 2) % 5) * 3, ((sutun + 2) % 5) * 3 + 2))
                .map(([ad, tur, platformlar], i) => (
                  <Kapak key={i} ad={ad} tur={tur} platformlar={platformlar} boyut="kucuk" />
                ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-gece via-gece/50 to-gece/10" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="baski max-w-md font-baslik text-7xl font-extrabold leading-[0.95]">Oynadığın her oyun, tek bir rafta.</p>
          <p className="mt-4 max-w-sm text-soluk">Puanla, takip et; zevkine göre yeni oyunlar keşfet.</p>
        </div>
      </aside>

      <main className="relative flex flex-col items-center justify-center px-5 py-12">
        <AgArkaPlan />
        <Logo />

        <form onSubmit={onGonder} noValidate className="mt-8 flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-cizgi bg-raf/95 p-7 shadow-[8px_8px_0_var(--color-puan)]">
          <div>
            <h1 className="font-baslik text-4xl font-extrabold">{baslik}</h1>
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
        <div className="mt-2">
          <KaynakNotu />
        </div>
      </main>
    </div>
  )
}
