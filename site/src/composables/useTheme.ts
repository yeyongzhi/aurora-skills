import { computed, shallowRef, watch } from 'vue'

export type ThemeMode = 'light' | 'dark'
export type AppearanceMode = ThemeMode | 'system'
const config = window.auroraTheme
export const themeColors = config.colors
export const fontSizes = config.fontSizes
export const radiusSizes = config.radiusSizes
const saved = config.readSettings()
let legacy: string | null = null
try { legacy = localStorage.getItem('aurora-skills:theme') } catch { /* Storage may be unavailable. */ }
const mode = shallowRef<AppearanceMode>(saved.mode === 'light' || saved.mode === 'dark' || saved.mode === 'system' ? saved.mode : legacy === 'light' || legacy === 'dark' ? legacy : 'system')
const color = shallowRef<string>(typeof saved.color === 'string' && themeColors.some(item => item.value === saved.color) ? saved.color : 'blue')
const fontSize = shallowRef<number>(typeof saved.fontSize === 'number' && fontSizes.includes(saved.fontSize) ? saved.fontSize : 14)
const radius = shallowRef<number>(typeof saved.radius === 'number' && radiusSizes.includes(saved.radius) ? saved.radius : 8)
const media = window.matchMedia('(prefers-color-scheme: dark)')
const systemDark = shallowRef(media.matches)
media.addEventListener('change', event => { systemDark.value = event.matches })
const theme = computed<ThemeMode>(() => mode.value === 'system' ? systemDark.value ? 'dark' : 'light' : mode.value)
watch([theme, color, fontSize, radius], () => {
  config.apply(theme.value, color.value, fontSize.value, radius.value)
}, { immediate: true })
watch([mode, color, fontSize, radius], () => {
  try { localStorage.setItem(config.storageKey, JSON.stringify({ mode: mode.value, color: color.value, fontSize: fontSize.value, radius: radius.value })) } catch { /* Keep preferences usable for this session. */ }
}, { immediate: true })
export function useTheme() {
  function toggleTheme() { mode.value = theme.value === 'dark' ? 'light' : 'dark' }
  return { theme, mode, color, fontSize, radius, toggleTheme }
}
