import { useContext } from 'react'
import { OturumContext } from './oturumContextNesnesi'

export function useOturum() {
  const deger = useContext(OturumContext)
  if (!deger) {
    throw new Error('useOturum, OturumProvider içinde kullanılmalı')
  }
  return deger
}
