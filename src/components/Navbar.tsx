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
    <header className="border-b border-cizgi/60 bg-gece/90 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <NavLink to="/" className="mr-2">
          <Logo />
        </NavLink>

        <nav className="flex gap-1" aria-label="Sayfalar">
          <NavLink to="/" end className={baglantiSinifi}>
            Oyunlarım
          </NavLink>
          <NavLink to="/oneriler" className={baglantiSinifi}>
            Öneriler
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onOyunEkle}
            className="rounded-full bg-puan px-5 py-2 text-sm font-bold text-gece hover:brightness-110"
          >
            Oyun ekle
          </button>

          <span className="ml-2 hidden max-w-40 truncate text-sm font-bold sm:inline" title={kullanici ?? ''}>
            {kullanici}
          </span>
          <button
            onClick={cikisYap}
            className="rounded-full border border-cizgi px-4 py-2 text-sm font-bold text-soluk hover:border-soluk hover:text-yazi"
          >
            Çıkış yap
          </button>
        </div>
      </div>
    </header>
  )
}
