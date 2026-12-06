interface TurRengi {
  renkler: [string, string]
  desen: 'cizgili' | 'noktali' | 'halkali' | 'izgara'
}

const TUR_RENKLERI: Record<string, TurRengi> = {
  Aksiyon: { renkler: ['#e63946', '#ff9f43'], desen: 'cizgili' },
  Macera: { renkler: ['#1a9e8f', '#3a86ff'], desen: 'halkali' },
  RPG: { renkler: ['#7b2ff7', '#f15bb5'], desen: 'noktali' },
  MMORPG: { renkler: ['#4c1d95', '#06b6d4'], desen: 'halkali' },
  FPS: { renkler: ['#3f5a36', '#c9a227'], desen: 'izgara' },
  Korku: { renkler: ['#2b0a10', '#a4161a'], desen: 'noktali' },
  Platform: { renkler: ['#f59e0b', '#ef4444'], desen: 'noktali' },
  Roguelike: { renkler: ['#5b0f63', '#e4572e'], desen: 'cizgili' },
  Strateji: { renkler: ['#1d3557', '#6fb3b8'], desen: 'izgara' },
  MOBA: { renkler: ['#3a0ca3', '#4cc9f0'], desen: 'cizgili' },
  Simülasyon: { renkler: ['#1f7a6d', '#d4b44a'], desen: 'izgara' },
  Sandbox: { renkler: ['#2d5a27', '#9bc53d'], desen: 'izgara' },
  Spor: { renkler: ['#0a6aa1', '#5ec8e5'], desen: 'cizgili' },
  Yarış: { renkler: ['#b80c09', '#f7b801'], desen: 'cizgili' },
  Dövüş: { renkler: ['#7a0610', '#f48c06'], desen: 'cizgili' },
  Parti: { renkler: ['#ef476f', '#ffb703'], desen: 'noktali' },
  Bulmaca: { renkler: ['#3a4cc9', '#b5179e'], desen: 'halkali' },
}

const VARSAYILAN: TurRengi = { renkler: ['#3b3468', '#7c6cf2'], desen: 'noktali' }

const DESENLER: Record<TurRengi['desen'], { resim: string; boyut: string }> = {
  cizgili: { resim: 'repeating-linear-gradient(135deg, #fff 0 2px, transparent 2px 13px)', boyut: 'auto' },
  noktali: { resim: 'radial-gradient(#fff 1.4px, transparent 1.6px)', boyut: '13px 13px' },
  halkali: { resim: 'repeating-radial-gradient(circle at 20% 85%, #fff 0 1.5px, transparent 1.5px 15px)', boyut: 'auto' },
  izgara: {
    resim: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
    boyut: '17px 17px',
  },
}

export const PLATFORM_RENKLERI: Record<string, string> = {
  PC: '#3a3f58',
  PlayStation: '#0b5fc4',
  Xbox: '#107c10',
  'Nintendo Switch': '#d4001a',
  Mobil: '#6d28d9',
}

const PLATFORM_KISALTMALARI: Record<string, string> = {
  PC: 'PC',
  PlayStation: 'PS',
  Xbox: 'Xbox',
  'Nintendo Switch': 'Switch',
  Mobil: 'Mobil',
}

function ozetSayi(metin: string) {
  let sayi = 0
  for (const harf of metin) sayi = (sayi * 31 + harf.charCodeAt(0)) >>> 0
  return sayi
}

export function kapakTasarimi(ad: string, tur: string) {
  const { renkler, desen } = TUR_RENKLERI[tur] ?? VARSAYILAN
  const sayi = ozetSayi(ad)
  const aci = 150 + (sayi % 90)
  const x = 15 + (sayi % 70)
  const y = 10 + ((sayi >> 5) % 45)
  const daire = 22 + ((sayi >> 9) % 22)

  const ton = ((sayi >> 13) % 57) - 28

  return {
    ton,
    zemin: `radial-gradient(circle at ${x}% ${y}%, rgb(255 255 255 / 0.28) 0 ${daire}%, transparent ${daire + 0.5}%), linear-gradient(${aci}deg, ${renkler[0]}, ${renkler[1]})`,
    desen: DESENLER[desen],
  }
}

export function platformSeridi(platformlar: string[]) {
  return {
    renk: PLATFORM_RENKLERI[platformlar[0]] ?? PLATFORM_RENKLERI.PC,
    yazi: platformlar.length === 1 ? platformlar[0] : platformlar.map((p) => PLATFORM_KISALTMALARI[p] ?? p).join('  '),
  }
}
