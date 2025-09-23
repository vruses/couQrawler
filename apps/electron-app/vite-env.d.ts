/// <reference types="vite/client" />

interface ViteTypeOptions {
  // By adding this line, you can make the type of ImportMetaEnv strict
  // to disallow unknown keys.
  // strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly MAIN_VITE_RENDERER_URL: string
  readonly MAIN_VITE_RESOURCE_PATH: string
  readonly MAIN_VITE_RESOURCE_ENTRY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
