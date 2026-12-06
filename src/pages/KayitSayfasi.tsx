import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useOturum } from '../context/useOturum'
import HesapAlani from '../components/HesapAlani'
import HesapCercevesi from '../components/HesapCercevesi'

export default function KayitSayfasi() {
  const { kayitOl } = useOturum()
  const [kullaniciAdi, setKullaniciAdi] = useState('')
  const [sifre, setSifre] = useState('')
  const [sifreTekrar, setSifreTekrar] = useState('')
  const [hata, setHata] = useState('')
  const [bekliyor, setBekliyor] = useState(false)

  async function gonder(e: FormEvent) {
    e.preventDefault()

    if (sifre !== sifreTekrar) {
      return setHata('İki şifre birbirinin aynısı değil.')
    }

    setBekliyor(true)
    const sonuc = await kayitOl(kullaniciAdi, sifre)
    if (sonuc) {
      setHata(sonuc)
      setBekliyor(false)
    }
  }

  return (
    <HesapCercevesi
      baslik="Hesap oluştur"
      aciklama="Oyunlarını kendi hesabında takip et."
      hata={hata}
      bekliyor={bekliyor}
      butonYazisi="Kayıt ol"
      onGonder={gonder}
      altKisim={
        <>
          Zaten hesabın var mı?{' '}
          <Link to="/giris" className="font-bold text-puan hover:underline">
            Giriş yap
          </Link>
        </>
      }
    >
      <HesapAlani
        etiket="Kullanıcı adı"
        deger={kullaniciAdi}
        onDegistir={setKullaniciAdi}
        otomatikTamamlama="username"
        ipucu="3–20 karakter; harf, rakam ve alt çizgi."
        odaklan
      />
      <HesapAlani
        etiket="Şifre"
        deger={sifre}
        onDegistir={setSifre}
        tur="sifre"
        otomatikTamamlama="new-password"
        ipucu="En az 6 karakter."
      />
      <HesapAlani
        etiket="Şifre tekrar"
        deger={sifreTekrar}
        onDegistir={setSifreTekrar}
        tur="sifre"
        otomatikTamamlama="new-password"
      />
    </HesapCercevesi>
  )
}
