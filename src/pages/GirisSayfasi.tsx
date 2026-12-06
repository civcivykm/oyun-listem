import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useOturum } from '../context/useOturum'
import HesapAlani from '../components/HesapAlani'
import HesapCercevesi from '../components/HesapCercevesi'

export default function GirisSayfasi() {
  const { girisYap } = useOturum()
  const [kullaniciAdi, setKullaniciAdi] = useState('')
  const [sifre, setSifre] = useState('')
  const [hata, setHata] = useState('')
  const [bekliyor, setBekliyor] = useState(false)

  async function gonder(e: FormEvent) {
    e.preventDefault()

    if (!kullaniciAdi.trim() || !sifre) {
      return setHata('Kullanıcı adını ve şifreni yaz.')
    }

    setBekliyor(true)
    const sonuc = await girisYap(kullaniciAdi, sifre)
    if (sonuc) {
      setHata(sonuc)
      setBekliyor(false)
    }
  }

  return (
    <HesapCercevesi
      baslik="Giriş yap"
      aciklama="Listene kaldığın yerden devam et."
      hata={hata}
      bekliyor={bekliyor}
      butonYazisi="Giriş yap"
      onGonder={gonder}
      altKisim={
        <>
          Hesabın yok mu?{' '}
          <Link to="/kayit" className="font-bold text-puan hover:underline">
            Kayıt ol
          </Link>
        </>
      }
    >
      <HesapAlani etiket="Kullanıcı adı" deger={kullaniciAdi} onDegistir={setKullaniciAdi} otomatikTamamlama="username" odaklan />
      <HesapAlani etiket="Şifre" deger={sifre} onDegistir={setSifre} tur="sifre" otomatikTamamlama="current-password" />
    </HesapCercevesi>
  )
}
