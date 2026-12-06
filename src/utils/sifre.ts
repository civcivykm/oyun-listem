const kodlayici = new TextEncoder()

function onaltilikYap(baytlar: ArrayBuffer | Uint8Array) {
  return Array.from(new Uint8Array(baytlar))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function tuzUret() {
  return onaltilikYap(crypto.getRandomValues(new Uint8Array(16)))
}

export async function sifreyiOzetle(sifre: string, tuz: string) {
  const anahtar = await crypto.subtle.importKey('raw', kodlayici.encode(sifre), 'PBKDF2', false, ['deriveBits'])
  const bitler = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: kodlayici.encode(tuz), iterations: 100_000, hash: 'SHA-256' },
    anahtar,
    256,
  )
  return onaltilikYap(bitler)
}
