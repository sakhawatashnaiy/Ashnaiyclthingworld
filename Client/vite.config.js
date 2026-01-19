import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = String(env.VITE_API_PROXY_TARGET || 'http://localhost:5001').trim()

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          configure: (proxy) => {
            proxy.on('error', (err, req, res) => {
              if (!res || res.headersSent) return
              const code = err?.code
              if (code === 'ECONNRESET' || code === 'ECONNREFUSED') {
                res.writeHead(502, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({ message: 'API proxy error', code, target: apiTarget }))
              }
            })
          },
        },
      },
    },
  }
})
