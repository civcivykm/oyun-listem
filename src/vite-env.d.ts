/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RAWG_ANAHTARI?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
