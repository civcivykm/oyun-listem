import { useId, useState } from 'react'

interface Props {
  etiket: string
  deger: string
  onDegistir: (deger: string) => void
  tur?: 'metin' | 'sifre'
  otomatikTamamlama: string
  ipucu?: string
  odaklan?: boolean
}

const alanSinifi =
  'w-full rounded-xl border border-cizgi bg-gece px-3 py-2.5 text-yazi placeholder:text-soluk focus:border-puan focus:outline-none'

export default function HesapAlani({ etiket, deger, onDegistir, tur = 'metin', otomatikTamamlama, ipucu, odaklan }: Props) {
  const kimlik = useId()
  const [gorunur, setGorunur] = useState(false)
  const sifreMi = tur === 'sifre'

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={kimlik} className="text-sm font-bold text-soluk">
        {etiket}
      </label>
      <div className="relative">
        <input
          id={kimlik}
          type={sifreMi && !gorunur ? 'password' : 'text'}
          value={deger}
          onChange={(e) => onDegistir(e.target.value)}
          autoComplete={otomatikTamamlama}
          autoCapitalize="none"
          spellCheck={false}
          autoFocus={odaklan}
          aria-describedby={ipucu ? `${kimlik}-ipucu` : undefined}
          className={`${alanSinifi} ${sifreMi ? 'pr-16' : ''}`}
        />
        {sifreMi && (
          <button
            type="button"
            onClick={() => setGorunur((g) => !g)}
            aria-label={gorunur ? `${etiket} alanını gizle` : `${etiket} alanını göster`}
            className="absolute inset-y-0 right-2 my-auto h-fit rounded-lg px-2 py-1 text-xs font-bold text-soluk hover:text-yazi"
          >
            {gorunur ? 'Gizle' : 'Göster'}
          </button>
        )}
      </div>
      {ipucu && (
        <p id={`${kimlik}-ipucu`} className="text-xs text-soluk">
          {ipucu}
        </p>
      )}
    </div>
  )
}
