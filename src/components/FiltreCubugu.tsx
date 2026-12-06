import type { Filtre } from '../interfaces/Oyun'
import { DURUMLAR, PLATFORMLAR, TURLER } from '../utils/sabitler'

interface Props {
  filtre: Filtre
  onDegistir: (filtre: Filtre) => void
}

const alanSinifi =
  'rounded-xl border border-cizgi bg-raf px-3 py-2.5 text-sm text-yazi placeholder:text-soluk focus:border-puan focus:outline-none'

export default function FiltreCubugu({ filtre, onDegistir }: Props) {
  function guncelle<K extends keyof Filtre>(alan: K, deger: Filtre[K]) {
    onDegistir({ ...filtre, [alan]: deger })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <input
        type="search"
        value={filtre.arama}
        onChange={(e) => guncelle('arama', e.target.value)}
        placeholder="Oyun ara"
        aria-label="Oyun ara"
        className={`${alanSinifi} min-w-52 flex-1`}
      />

      <select value={filtre.durum} onChange={(e) => guncelle('durum', e.target.value as Filtre['durum'])} aria-label="Duruma göre filtrele" className={alanSinifi}>
        <option value="">Tüm durumlar</option>
        {DURUMLAR.map((d) => (
          <option key={d.deger} value={d.deger}>
            {d.ad}
          </option>
        ))}
      </select>

      <select value={filtre.tur} onChange={(e) => guncelle('tur', e.target.value)} aria-label="Türe göre filtrele" className={alanSinifi}>
        <option value="">Tüm türler</option>
        {TURLER.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <select value={filtre.platform} onChange={(e) => guncelle('platform', e.target.value)} aria-label="Platforma göre filtrele" className={alanSinifi}>
        <option value="">Tüm platformlar</option>
        {PLATFORMLAR.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>

      <select value={filtre.siralama} onChange={(e) => guncelle('siralama', e.target.value as Filtre['siralama'])} aria-label="Sıralama" className={alanSinifi}>
        <option value="yeni">Son eklenen</option>
        <option value="puan">En yüksek puan</option>
        <option value="ad">Ada göre</option>
      </select>
    </div>
  )
}
