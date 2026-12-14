// 首屏脚本和 Vue 运行时共用的外观配置及应用逻辑。
window.auroraTheme = (() => {
  const colors = [
    { value: 'red', label: '红色', base: '#ef4444', light: '#dc2626', dark: '#f87171' },
    { value: 'orange', label: '橙色', base: '#f97316', light: '#c2410c', dark: '#fb923c' },
    { value: 'yellow', label: '黄色', base: '#eab308', light: '#a16207', dark: '#facc15' },
    { value: 'green', label: '绿色', base: '#22c55e', light: '#15803d', dark: '#4ade80' },
    { value: 'cyan', label: '青色', base: '#00bfc1', light: '#0e7490', dark: '#22d3ee' },
    { value: 'blue', label: '蓝色', base: '#3b82f6', light: '#2563eb', dark: '#60a5fa' },
    { value: 'violet', label: '紫色', base: '#8b5cf6', light: '#7c3aed', dark: '#a78bfa' },
  ]
  const fontSizes = [12, 14, 16, 18, 20, 24]
  const radiusSizes = [0, 4, 8, 12, 16, 24]
  const storageKey = 'aurora-skills:appearance'
  function readSettings() {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') || {} } catch { return {} }
  }
  function apply(theme, color, fontSize, radius) {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    const palette = colors.find(item => item.value === color) || colors[5]
    const primary = theme === 'dark' ? palette.dark : palette.light
    for (const token of ['--primary', '--ring', '--sidebar-primary']) root.style.setProperty(token, primary)
    root.style.setProperty('--primary-foreground', theme === 'dark' ? '#18181b' : '#fafafa')
    root.style.setProperty('--sidebar-primary-foreground', theme === 'dark' ? '#18181b' : '#fafafa')
    root.style.setProperty('--radius', `${radius}px`)
    root.style.setProperty('--ui-radius', `${radius}px`)
    root.style.setProperty('--ui-font-scale', String(fontSize / 14))
    root.style.fontSize = `${16 * fontSize / 14}px`
  }
  return { colors, fontSizes, radiusSizes, storageKey, readSettings, apply }
})()
