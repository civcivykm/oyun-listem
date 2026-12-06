import { useContext } from 'react'
import { OyunContext } from './oyunContextNesnesi'

export function useOyunlar() {
  const deger = useContext(OyunContext)
  if (!deger) {
    throw new Error('useOyunlar, OyunProvider içinde kullanılmalı')
  }
  return deger
}
