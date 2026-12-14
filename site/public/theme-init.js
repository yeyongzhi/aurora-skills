// 在首屏绘制前应用已保存的外观，避免主题闪烁。
(() => {
  const config = window.auroraTheme
  const settings = config.readSettings()
  let legacy = null
  try { legacy = localStorage.getItem('aurora-skills:theme') } catch { /* 使用默认外观 */ }
  let mode = ['light', 'dark', 'system'].includes(settings.mode)
    ? settings.mode : ['light', 'dark'].includes(legacy) ? legacy : 'system'
  if (mode === 'system') {
    try { mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' } catch { mode = 'light' }
  }
  const color = config.colors.some(item => item.value === settings.color) ? settings.color : 'blue'
  const fontSize = config.fontSizes.includes(settings.fontSize) ? settings.fontSize : 14
  const radius = config.radiusSizes.includes(settings.radius) ? settings.radius : 8
  config.apply(mode, color, fontSize, radius)
})()
