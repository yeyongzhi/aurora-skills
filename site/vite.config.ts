import { spawn } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin, type ViteDevServer } from 'vite'

function skillsDataOnRefresh(): Plugin {
  let queue: Promise<void> = Promise.resolve()

  const runBuildSite = (server: ViteDevServer): Promise<void> => new Promise((resolve, reject) => {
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
    child.on('error', reject)
    child.on('close', (code) => {
      const text = output.trim()
      if (code === 0) {
        if (text.includes('已生成')) {
          server.config.logger.info(`[skills-data] ${text}`, { timestamp: true })
        }
        server.moduleGraph.invalidateAll()
        resolve()
      } else {
        reject(new Error(`生成失败（exit ${code}）：\n${text}`))
      }
    })
  })

  return {
    name: 'aurora-skills-data-on-refresh',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' || !req.headers.accept?.includes('text/html')) return next()
        const build = queue.then(() => runBuildSite(server))
        queue = build.catch(() => {})
        void build.then(() => next()).catch((error: unknown) => {
          const message = error instanceof Error ? error.message : String(error)
          server.config.logger.error(`[skills-data] ${message}`)
          res.statusCode = 500
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.end(`技能数据同步失败：${message}`)
        })
      })
    },
  }
}

export default defineConfig({
  base: process.env.PAGES_BASE ?? '/',
  plugins: [vue(), tailwindcss(), skillsDataOnRefresh()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
