import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Oyun, OyunDurumu, OyunFormVerisi } from '../interfaces/Oyun'
import { KATALOG } from '../data/katalog'
import { katalogdaBul } from '../utils/oneri'
import Kapak from './Kapak'
import { DURUMLAR, PLATFORMLAR, TURLER } from '../utils/sabitler'

interface Props {
  acik: boolean
  duzenlenen: Oyun | null
  baslangicVerisi?: Partial<OyunFormVerisi>
  mevcutAdlar: string[]
  onKaydet: (veri: OyunFormVerisi) => void
  onKapat: () => void
}

const BOS_FORM: OyunFormVerisi = { ad: '', tur: 'Aksiyon', platform: 'PC', durum: 'oynuyor', puan: 7, not: '' }

const alanSinifi =
  'w-full rounded-xl border border-cizgi bg-gece px-3 py-2.5 text-yazi placeholder:text-soluk focus:border-puan focus:outline-none'

export default function OyunFormu({ acik, duzenlenen, baslangicVerisi, mevcutAdlar, onKaydet, onKapat }: Props) {
  const pencere = useRef<HTMLDialogElement>(null)
  const [form, setForm] = useState<OyunFormVerisi>(() =>
    duzenlenen ? { ...duzenlenen } : { ...BOS_FORM, ...baslangicVerisi },
  )
  const [hata, setHata] = useState('')

  useEffect(() => {
    if (acik) pencere.current?.showModal()
    else pencere.current?.close()
  }, [acik])

  function adDegisti(ad: string) {
    const katalogKaydi = katalogdaBul(ad, KATALOG)

    setForm((onceki) => ({
      ...onceki,
      ad,
      ...(katalogKaydi && !duzenlenen
        ? { tur: katalogKaydi.tur, platform: katalogKaydi.platformlar[0] }
        : {}),
    }))
  }

  function durumDegisti(durum: OyunDurumu) {
    setForm((onceki) => ({
      ...onceki,
      durum,
      puan: durum === 'oynayacak' ? null : (onceki.puan ?? 7),
    }))
  }

  function gonder(e: FormEvent) {
    e.preventDefault()
    const ad = form.ad.trim()

    if (ad.length < 2) {
      return setHata('Oyun adı en az 2 karakter olmalı.')
    }

    const ayniAdVar = mevcutAdlar.some(
      (mevcut) => mevcut.toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr') && mevcut !== duzenlenen?.ad,
    )
    if (ayniAdVar) {
      return setHata(`"${ad}" zaten listende var. Puanını değiştirmek için mevcut kartı düzenle.`)
    }

    if (form.durum !== 'oynayacak' && form.puan === null) {
      return setHata('Oynadığın bir oyuna 1 ile 10 arasında puan ver.')
    }

    onKaydet({ ...form, ad, not: form.not.trim() })
  }

  return (
    <dialog
      ref={pencere}
      onClose={onKapat}
      className="m-auto max-h-[92svh] w-[min(34rem,92vw)] rounded-3xl border border-cizgi bg-raf p-0 text-yazi"
    >
      <form onSubmit={gonder} className="flex flex-col gap-4 p-6">
        <div className="flex items-end gap-4">
          <Kapak
            ad={form.ad.trim() || 'Oyun adı'}
            tur={form.tur}
            platformlar={[form.platform]}
            boyut="kucuk"
            className="w-20 shrink-0 sm:w-24"
          />
          <h2 className="font-baslik text-2xl font-extrabold leading-tight">{duzenlenen ? 'Oyunu düzenle' : 'Yeni oyun ekle'}</h2>
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-bold text-soluk">
          Oyun adı
          <input
            value={form.ad}
            onChange={(e) => adDegisti(e.target.value)}
            list="katalog-oyunlari"
            placeholder="Örn. Hollow Knight"
            className={alanSinifi}
            autoFocus
          />
          <datalist id="katalog-oyunlari">
            {KATALOG.map((k) => (
              <option key={k.ad} value={k.ad} />
            ))}
          </datalist>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 text-sm font-bold text-soluk">
            Tür
            <select value={form.tur} onChange={(e) => setForm({ ...form, tur: e.target.value })} className={alanSinifi}>
              {TURLER.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold text-soluk">
            Platform
            <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className={alanSinifi}>
              {PLATFORMLAR.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-sm font-bold text-soluk">Durum</legend>
          <div className="grid grid-cols-2 gap-2">
            {DURUMLAR.map((d) => (
              <label
                key={d.deger}
                className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: form.durum === d.deger ? d.renk : 'var(--color-cizgi)',
                  color: form.durum === d.deger ? d.renk : undefined,
                }}
              >
                <input
                  type="radio"
                  name="durum"
                  value={d.deger}
                  checked={form.durum === d.deger}
                  onChange={() => durumDegisti(d.deger)}
                  className="sr-only"
                />
                <span className="size-2 rounded-full" style={{ background: d.renk }} aria-hidden />
                {d.ad}
              </label>
            ))}
          </div>
        </fieldset>

        {form.durum !== 'oynayacak' && (
          <label className="flex flex-col gap-2 text-sm font-bold text-soluk">
            <span className="flex justify-between">
              Puan
              <span className="font-baslik text-lg text-puan">{form.puan ?? '–'} / 10</span>
            </span>
            <input
              type="range"
              min={1}
              max={10}
              value={form.puan ?? 7}
              onChange={(e) => setForm({ ...form, puan: Number(e.target.value) })}
              className="accent-[var(--color-puan)]"
            />
          </label>
        )}

        <label className="flex flex-col gap-1.5 text-sm font-bold text-soluk">
          Not
          <textarea
            value={form.not}
            onChange={(e) => setForm({ ...form, not: e.target.value })}
            rows={2}
            maxLength={200}
            placeholder="Kısa bir yorum (isteğe bağlı)"
            className={alanSinifi}
          />
        </label>

        {hata && (
          <p role="alert" className="rounded-xl bg-birakti/15 px-3 py-2 text-sm text-birakti">
            {hata}
          </p>
        )}

        <div className="mt-1 flex justify-end gap-2">
          <button type="button" onClick={onKapat} className="rounded-full px-5 py-2.5 text-sm font-bold text-soluk hover:text-yazi">
            Vazgeç
          </button>
          <button type="submit" className="rounded-full bg-puan px-6 py-2.5 text-sm font-bold text-gece hover:brightness-110">
            {duzenlenen ? 'Değişiklikleri kaydet' : 'Listeye ekle'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
