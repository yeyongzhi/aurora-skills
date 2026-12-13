// 首屏绘制前的主题初始化：在 Vue 应用加载前应用持久化外观，避免暗色用户看到亮色闪烁。
// 必须与 src/composables/useTheme.ts 的初始化逻辑保持同步；改动任一文件时同步另一份。
  (function () {
    var settings = {}
    try { settings = JSON.parse(localStorage.getItem('aurora-skills:appearance') || '{}') || {} } catch (error) { /* 保留默认外观 */ }

    var mode = ['light', 'dark', 'system'].indexOf(settings.mode) >= 0 ? settings.mode : 'system'
    if (mode === 'system') {
      try { mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' } catch (error) { /* matchMedia 不可用时按浅色处理 */ }
    }

    var colors = {
      red: ['#b91c1c', '#fca5a5'],
      orange: ['#c2410c', '#fdba74'],
      yellow: ['#a16207', '#fde047'],
      green: ['#15803d', '#86efac'],
      cyan: ['#0e7490', '#67e8f9'],
      blue: ['#1d4ed8', '#93c5fd'],
      violet: ['#6d28d9', '#c4b5fd'],
    }
    var color = Object.prototype.hasOwnProperty.call(colors, settings.color) ? settings.color : 'blue'
    var fontSizes = [12, 14, 16, 18, 20, 24]
    var radiusSizes = [0, 4, 8, 12, 16, 24]
    var fontSize = fontSizes.indexOf(settings.fontSize) >= 0 ? settings.fontSize : 14
    var radius = radiusSizes.indexOf(settings.radius) >= 0 ? settings.radius : 8

    var root = document.documentElement
    root.classList.toggle('dark', mode === 'dark')
    var primary = mode === 'dark' ? colors[color][1] : colors[color][0]
    var tokens = ['--primary', '--ring', '--sidebar-primary']
    for (var i = 0; i < tokens.length; i++) root.style.setProperty(tokens[i], primary)
    root.style.setProperty('--primary-foreground', mode === 'dark' ? '#18181b' : '#fafafa')
    root.style.setProperty('--sidebar-primary-foreground', mode === 'dark' ? '#18181b' : '#fafafa')
    root.style.setProperty('--radius', radius + 'px')
    root.style.setProperty('--ui-radius', radius + 'px')
    root.style.setProperty('--ui-font-scale', String(fontSize / 14))
    root.style.fontSize = 16 * fontSize / 14 + 'px'
  })()
