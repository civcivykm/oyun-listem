import type { KatalogOyunu, Oneri } from '../interfaces/Katalog'
import type { Oyun } from '../interfaces/Oyun'

function adiSadelestir(ad: string) {
  return ad.trim().toLocaleLowerCase('tr')
}

export function katalogdaBul(ad: string, katalog: KatalogOyunu[]) {
  return katalog.find((k) => adiSadelestir(k.ad) === adiSadelestir(ad))
}

export function oneriHesapla(oyunlar: Oyun[], katalog: KatalogOyunu[], platform = ''): Oneri[] {
  const turPuanlari: Record<string, number> = {}
  const etiketPuanlari: Record<string, number> = {}

  for (const oyun of oyunlar) {
    if (oyun.puan === null) continue

    const agirlik = oyun.puan - 5
    turPuanlari[oyun.tur] = (turPuanlari[oyun.tur] ?? 0) + agirlik

    const katalogKaydi = katalogdaBul(oyun.ad, katalog)
    for (const etiket of katalogKaydi?.etiketler ?? []) {
      etiketPuanlari[etiket] = (etiketPuanlari[etiket] ?? 0) + agirlik
    }
  }

  const listedekiler = new Set(oyunlar.map((o) => adiSadelestir(o.ad)))

  return katalog
    .filter((k) => !listedekiler.has(adiSadelestir(k.ad)))
    .filter((k) => !platform || k.platformlar.includes(platform))
    .map((k) => {
      const turPuani = (turPuanlari[k.tur] ?? 0) * 2
      const sevilenEtiketler = k.etiketler.filter((e) => (etiketPuanlari[e] ?? 0) > 0)
      const etiketPuani = k.etiketler.reduce((toplam, e) => toplam + (etiketPuanlari[e] ?? 0), 0)

      const nedenler = [...(turPuanlari[k.tur] > 0 ? [k.tur] : []), ...sevilenEtiketler]

      return { oyun: k, skor: turPuani + etiketPuani, nedenler }
    })
    .filter((o) => o.skor > 0)
    .sort((a, b) => b.skor - a.skor)
}
