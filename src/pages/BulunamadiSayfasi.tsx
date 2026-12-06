import { Link } from 'react-router-dom'
import Kapak from '../components/Kapak'

export default function BulunamadiSayfasi() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      <div className="w-44 -rotate-6">
        <Kapak ad="404" tur="Korku" boyut="buyuk" />
      </div>
      <h1 className="mt-8 font-baslik text-4xl font-extrabold tracking-tight">Bu sayfa rafta yok</h1>
      <p className="mt-3 text-lg text-soluk">Aradığın adres taşınmış ya da hiç var olmamış olabilir.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-puan px-7 py-3 font-bold text-gece hover:brightness-110">
        Oyunlarıma dön
      </Link>
    </section>
  )
}
