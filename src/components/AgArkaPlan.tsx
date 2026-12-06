function agCiz(kollar: number, halkalar: number, yaricap: number, baslangic: number, bitis: number) {
  const aci = (i: number) => ((baslangic + ((bitis - baslangic) * i) / (kollar - 1)) * Math.PI) / 180
  const nokta = (i: number, r: number) => [Math.cos(aci(i)) * r, Math.sin(aci(i)) * r]
  const yol: string[] = []

  for (let i = 0; i < kollar; i++) {
    const [x, y] = nokta(i, yaricap)
    yol.push(`M0 0L${x.toFixed(1)} ${y.toFixed(1)}`)
  }

  for (let h = 1; h <= halkalar; h++) {
    const r = (yaricap * h) / halkalar
    for (let i = 0; i < kollar - 1; i++) {
      const [x1, y1] = nokta(i, r)
      const [x2, y2] = nokta(i + 1, r)
      const orta = ((aci(i) + aci(i + 1)) / 2) as number
      const sarkma = r * 0.86
      yol.push(
        `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(Math.cos(orta) * sarkma).toFixed(1)} ${(Math.sin(orta) * sarkma).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      )
    }
  }
  return yol.join('')
}

const KOSE_AGI = agCiz(11, 9, 900, 90, 180)
const KUCUK_AG = agCiz(9, 6, 520, -90, 0)

export default function AgArkaPlan() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute right-0 top-0 h-[900px] w-[900px] max-w-none" viewBox="-900 0 900 900">
        <path d={KOSE_AGI} fill="none" stroke="rgb(246 243 239 / 0.09)" strokeWidth="1.2" />
      </svg>
      <svg className="absolute bottom-0 left-0 h-[520px] w-[520px] max-w-none" viewBox="0 -520 520 520">
        <path d={KUCUK_AG} fill="none" stroke="rgb(255 58 63 / 0.16)" strokeWidth="1.2" />
      </svg>
      <div className="benday absolute -right-10 top-0 h-[28rem] w-[36rem] opacity-25 [mask-image:radial-gradient(closest-side,black,transparent)]" />
    </div>
  )
}
