import { defineConfig, type Plugin } from 'vite'
import { resolve } from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const apiTarget = process.env.API_TARGET || 'http://localhost:8100'

/**
 * Rewrites /app and /app/* requests to serve app.html, so the demo app handles
 * its own sub-routes. Every other unknown path falls through to Vite's SPA
 * fallback (index.html), where the marketing site's react-router takes over
 * (/docs/*, /changelog, 404s). Production hosting needs the same two rewrites.
 */
function appFallback(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url && (req.url === '/app' || req.url.startsWith('/app/') || req.url.startsWith('/app?'))) {
      req.url = '/app.html'
    }
    next()
  }
  return {
    name: 'app-fallback',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), appFallback()],
  build: {
    rollupOptions: {
      input: {
        marketing: resolve(__dirname, 'index.html'),
        app: resolve(__dirname, 'app.html'),
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/parse': apiTarget,
      '/classify': apiTarget,
      '/health': apiTarget,
      '/extract-approval': apiTarget,
      '/review': apiTarget,
      '/templates': apiTarget,
      '/v1': apiTarget,
    },
  },
})
