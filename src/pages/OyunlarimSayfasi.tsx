import { useMemo, useState } from 'react'
import type { Filtre, Oyun } from '../interfaces/Oyun'
import { useOyunlar } from '../context/useOyunlar'
import FiltreCubugu from '../components/FiltreCubugu'
import OnayPenceresi from '../components/OnayPenceresi'
import OyunKarti from '../components/OyunKarti'
import Ozet from '../components/Ozet'

interface Props {
  onYeniOyun: () => void
  onDuzenle: (oyun: Oyun) => void
  onBildir: (mesaj: string) => void
}

const BASLANGIC_FILTRESI: Filtre = { arama: '', tur: '', platform: '', durum: '', siralama: 'yeni' }

export default function OyunlarimSayfasi({ onYeniOyun, onDuzenle, onBildir }: Props) {
  const { oyunlar, oyunSil, ornekleriYukle } = useOyunlar()
  const [filtre, setFiltre] = useState<Filtre>(BASLANGIC_FILTRESI)
  const [silinecek, setSilinecek] = useState<Oyun | null>(null)

  const gorunenler = useMemo(() => {
    const aranan = filtre.arama.trim().toLocaleLowerCase('tr')

    const sonuc = oyunlar.filter(
      (o) =>
        (!aranan || o.ad.toLocaleLowerCase('tr').includes(aranan)) &&
        (!filtre.tur || o.tur === filtre.tur) &&
        (!filtre.platform || o.platform === filtre.platform) &&
        (!filtre.durum || o.durum === filtre.durum),
    )

    if (filtre.siralama === 'puan') {
      sonuc.sort((a, b) => (b.puan ?? -1) - (a.puan ?? -1))
    } else if (filtre.siralama === 'ad') {
      sonuc.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))
    } else {
      sonuc.sort((a, b) => b.eklenmeTarihi.localeCompare(a.eklenmeTarihi))
    }

    return sonuc
  }, [oyunlar, filtre])

  function silmeyiOnayla() {
    if (!silinecek) return
    oyunSil(silinecek.id)
    onBildir(`${silinecek.ad} listeden silindi`)
    setSilinecek(null)
  }

  if (oyunlar.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-baslik text-4xl font-extrabold">Listen şimdilik boş</h1>
        <p className="mt-3 text-lg text-soluk">Oynadığın ilk oyunu ekle, puanını ver; öneriler de buna göre şekillensin.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={onYeniOyun} className="rounded-full bg-puan px-7 py-3 font-bold text-gece hover:brightness-110">
            İlk oyunu ekle
          </button>
          <button
            onClick={ornekleriYukle}
            className="rounded-full border border-cizgi px-7 py-3 font-bold text-soluk hover:border-soluk hover:text-yazi"
          >
            Örnek oyunlarla dene
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-10">
      <h1 className="font-baslik text-4xl font-extrabold tracking-tight sm:text-5xl">Oyunlarım</h1>
      <div className="mt-3">
        <Ozet oyunlar={oyunlar} />
      </div>

      <div className="mt-8">
        <FiltreCubugu filtre={filtre} onDegistir={setFiltre} />
      </div>

      {gorunenler.length === 0 ? (
        <div className="mt-12 text-center text-soluk">
          <p>Bu filtrelere uyan oyun yok.</p>
          <button onClick={() => setFiltre(BASLANGIC_FILTRESI)} className="mt-3 font-bold text-puan hover:underline">
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gorunenler.map((oyun) => (
            <OyunKarti key={oyun.id} oyun={oyun} onDuzenle={onDuzenle} onSil={setSilinecek} />
          ))}
        </div>
      )}

      <OnayPenceresi
        acik={silinecek !== null}
        baslik="Oyunu sil"
        mesaj={`${silinecek?.ad ?? ''} listenden kaldırılacak. Bu işlem geri alınamaz.`}
        onayMetni="Sil"
        onOnayla={silmeyiOnayla}
        onKapat={() => setSilinecek(null)}
      />
    </section>
  )
}
