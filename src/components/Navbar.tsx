import { NavLink } from 'react-router-dom'

interface Props {
  onOyunEkle: () => void
}

function baglantiSinifi({ isActive }: { isActive: boolean }) {
  return `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
    isActive ? 'bg-raf-acik text-yazi' : 'text-soluk hover:text-yazi'
  }`
}

export default function Navbar({ onOyunEkle }: Props) {
  return (
    <header className="border-b border-cizgi/60 bg-gece/90 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <NavLink to="/" className="mr-2 flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-puan font-baslik text-lg font-extrabold text-gece">
            9
          </span>
          <span className="font-baslik text-xl font-extrabold tracking-tight">Oyun Listem</span>
        </NavLink>

        <nav className="flex gap-1" aria-label="Sayfalar">
          <NavLink to="/" end className={baglantiSinifi}>
            Oyunlarım
          </NavLink>
          <NavLink to="/oneriler" className={baglantiSinifi}>
            Öneriler
          </NavLink>
        </nav>

        <button
          onClick={onOyunEkle}
          className="ml-auto rounded-full bg-puan px-5 py-2 text-sm font-bold text-gece hover:brightness-110"
        >
          Oyun ekle
        </button>
      </div>
    </header>
  )
}
