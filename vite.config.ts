import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

/** Em produção a Vercel executa a pasta api/; no `npm run dev` este plugin faz o mesmo papel. */
const newsApi: Plugin = {
  name: 'api-noticias-dev',
  configureServer(server) {
    server.middlewares.use('/api/noticias', async (req, res) => {
      const { GET } = await server.ssrLoadModule('/api/noticias.js')
      const response: Response = await GET(new Request(`http://localhost${req.originalUrl}`))
      res.statusCode = response.status
      response.headers.forEach((value, key) => res.setHeader(key, value))
      res.end(await response.text())
    })
  },
}

export default defineConfig({
  plugins: [react(), newsApi],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
