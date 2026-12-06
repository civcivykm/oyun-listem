import { NavLink } from 'react-router-dom'
import { useOturum } from '../context/useOturum'
import Logo from './Logo'

interface Props {
  onOyunEkle: () => void
}

function baglantiSinifi({ isActive }: { isActive: boolean }) {
  return `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
    isActive ? 'bg-raf-acik text-yazi' : 'text-soluk hover:text-yazi'
  }`
}

export default function Navbar({ onOyunEkle }: Props) {
  const { kullanici, cikisYap } = useOturum()

  return (
    <header className="sticky top-0 z-20 border-b border-cizgi/50 bg-gece/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <NavLink to="/" className="mr-2">
          <Logo />
        </NavLink>

        <nav className="order-3 flex gap-1 sm:order-none" aria-label="Sayfalar">
          <NavLink to="/" end className={baglantiSinifi}>
            Oyunlarım
          </NavLink>
          <NavLink to="/oneriler" className={baglantiSinifi}>
            Öneriler
          </NavLink>
        </nav>

        <button
          onClick={onOyunEkle}
          className="order-4 ml-auto rounded-full bg-puan px-5 py-2 text-sm font-bold text-gece hover:brightness-110 sm:order-none"
        >
          Oyun ekle
        </button>

        <div className="order-2 ml-auto flex items-center gap-2 sm:order-none sm:ml-1 sm:border-l sm:border-cizgi/70 sm:pl-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-raf-acik font-baslik font-extrabold text-puan" aria-hidden>
            {kullanici?.charAt(0).toLocaleUpperCase('tr')}
          </span>
          <span className="hidden max-w-32 truncate text-sm font-bold md:inline" title={kullanici ?? ''}>
            {kullanici}
          </span>
          <button onClick={cikisYap} className="rounded-full px-3 py-2 text-sm font-bold text-soluk hover:bg-raf-acik hover:text-yazi">
            Çıkış yap
          </button>
        </div>
      </div>
    </header>
  )
}
