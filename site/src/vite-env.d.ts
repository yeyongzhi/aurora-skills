/// <reference types="vite/client" />

interface Window {
  auroraTheme: {
    colors: Array<{ value: string; label: string; base: string; light: string; dark: string }>
    fontSizes: number[]
    radiusSizes: number[]
    storageKey: string
    readSettings: () => { mode?: string; color?: string; fontSize?: number; radius?: number }
    apply: (theme: 'light' | 'dark', color: string, fontSize: number, radius: number) => void
  }
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
