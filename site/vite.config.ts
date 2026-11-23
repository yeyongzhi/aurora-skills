import { spawn } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin, type ViteDevServer } from 'vite'

function skillsDataWatcher(): Plugin {
  let timer: ReturnType<typeof setTimeout> | undefined
  let running = false
  let pending = false
  const debounceMs = 400

  const runBuildSite = (server: ViteDevServer) => {
    if (running) {
      pending = true
      return
    }
    running = true
    const script = fileURLToPath(new URL('../scripts/build-site.py', import.meta.url))
    const child = spawn('python', [script], {
      cwd: fileURLToPath(new URL('.', import.meta.url)),
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let output = ''
    child.stdout.on('data', (chunk) => {
      output += chunk
    })
    child.stderr.on('data', (chunk) => {
      output += chunk
    })
    child.on('error', (error) => {
      running = false
      server.config.logger.error(`[skills-data] 生成脚本执行失败：${error.message}`)
    })
    child.on('close', (code) => {
      running = false
      const text = output.trim()
      if (code === 0) {
        if (text.includes('已生成')) {
          server.config.logger.info(`[skills-data] ${text}`, { timestamp: true })
        }
      } else {
        server.config.logger.error(`[skills-data] 生成失败（exit ${code}）：\n${text}`)
      }
      if (pending) {
        pending = false
        runBuildSite(server)
      }
    })
  }

  return {
    name: 'aurora-skills-data-watcher',
    apply: 'serve',
    configureServer(server) {
      const skillsRoot = fileURLToPath(new URL('../sort-skills', import.meta.url))
      server.watcher.add(skillsRoot)
      const schedule = () => {
        clearTimeout(timer)
        timer = setTimeout(() => runBuildSite(server), debounceMs)
      }
      server.watcher.on('change', schedule)
      server.watcher.on('add', schedule)
      server.watcher.on('unlink', schedule)
    },
  }
}

export default defineConfig({
  base: process.env.PAGES_BASE ?? '/',
  plugins: [vue(), tailwindcss(), skillsDataWatcher()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
