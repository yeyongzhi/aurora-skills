import { computed, shallowRef, watch } from 'vue'

export type ThemeMode = 'light' | 'dark'
export type AppearanceMode = ThemeMode | 'system'
export const themeColors = [
  { value: 'red', label: '红色', light: '#b91c1c', dark: '#fca5a5' },
  { value: 'orange', label: '橙色', light: '#c2410c', dark: '#fdba74' },
  { value: 'yellow', label: '黄色', light: '#a16207', dark: '#fde047' },
  { value: 'green', label: '绿色', light: '#15803d', dark: '#86efac' },
  { value: 'cyan', label: '青色', light: '#0e7490', dark: '#67e8f9' },
  { value: 'blue', label: '蓝色', light: '#1d4ed8', dark: '#93c5fd' },
  { value: 'violet', label: '紫色', light: '#6d28d9', dark: '#c4b5fd' },
] as const
export const fontSizes = [12, 14, 16, 18, 20, 24]
export const radiusSizes = [0, 4, 8, 12, 16, 24]
const storageKey = 'aurora-skills:appearance'
function readSettings() {
  try { return JSON.parse(localStorage.getItem(storageKey) || '{}') ?? {} } catch { return {} }
}
const saved = readSettings()
let legacy: string | null = null
try { legacy = localStorage.getItem('aurora-skills:theme') } catch { /* Storage may be unavailable. */ }
const mode = shallowRef<AppearanceMode>(['light', 'dark', 'system'].includes(saved.mode) ? saved.mode : legacy === 'light' || legacy === 'dark' ? legacy : 'system')
const color = shallowRef<string>(themeColors.some(item => item.value === saved.color) ? saved.color : 'blue')
const fontSize = shallowRef<number>(fontSizes.includes(saved.fontSize) ? saved.fontSize : 14)
const radius = shallowRef<number>(radiusSizes.includes(saved.radius) ? saved.radius : 8)
const media = window.matchMedia('(prefers-color-scheme: dark)')
const systemDark = shallowRef(media.matches)
media.addEventListener('change', event => { systemDark.value = event.matches })
const theme = computed<ThemeMode>(() => mode.value === 'system' ? systemDark.value ? 'dark' : 'light' : mode.value)
watch([theme, color, fontSize, radius], () => {
  const root = document.documentElement
  root.classList.toggle('dark', theme.value === 'dark')
  const palette = themeColors.find(item => item.value === color.value) ?? themeColors[5]
  const primary = theme.value === 'dark' ? palette.dark : palette.light
  for (const token of ['--primary', '--ring', '--sidebar-primary']) root.style.setProperty(token, primary)
  root.style.setProperty('--primary-foreground', theme.value === 'dark' ? '#18181b' : '#fafafa')
  root.style.setProperty('--sidebar-primary-foreground', theme.value === 'dark' ? '#18181b' : '#fafafa')
  root.style.setProperty('--radius', `${radius.value}px`)
  root.style.setProperty('--ui-radius', `${radius.value}px`)
  root.style.setProperty('--ui-font-scale', String(fontSize.value / 14))
  root.style.fontSize = `${16 * fontSize.value / 14}px`
}, { immediate: true })
watch([mode, color, fontSize, radius], () => {
  try { localStorage.setItem(storageKey, JSON.stringify({ mode: mode.value, color: color.value, fontSize: fontSize.value, radius: radius.value })) } catch { /* Keep preferences usable for this session. */ }
}, { immediate: true })
export function useTheme() {
  function toggleTheme() { mode.value = theme.value === 'dark' ? 'light' : 'dark' }
  return { theme, mode, color, fontSize, radius, toggleTheme }
}
