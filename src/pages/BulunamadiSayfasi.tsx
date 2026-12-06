import { Link } from 'react-router-dom'

export default function BulunamadiSayfasi() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-baslik text-6xl font-extrabold text-puan">404</h1>
      <p className="mt-3 text-lg text-soluk">Aradığın sayfa bulunamadı.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-puan px-7 py-3 font-bold text-gece hover:brightness-110">
        Oyunlarıma dön
      </Link>
    </section>
  )
}
