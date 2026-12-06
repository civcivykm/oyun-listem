import { gorselServisiAcik } from '../utils/gorsel'

export default function KaynakNotu() {
  if (!gorselServisiAcik) return null

  return (
    <p className="px-5 pb-8 text-center text-xs text-soluk">
      Oyun görselleri{' '}
      <a href="https://rawg.io" target="_blank" rel="noreferrer" className="font-bold text-yazi underline decoration-puan underline-offset-2 hover:text-puan">
        RAWG
      </a>{' '}
      veritabanından alınır.
    </p>
  )
}
