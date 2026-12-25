import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { applyContent } from './scripts/apply-content.mjs'

/** Solo en desarrollo: el botón "Publicar" del admin escribe directo en los archivos del proyecto. */
const publishEndpoint = () => ({
  name: 'losdelpan-publicar',
  apply: 'serve',
  // El contenido publicado se lee al arrancar: si cambia, se recarga la página completa.
  handleHotUpdate({ file, server }) {
    if (!file.endsWith('/content/site.json')) return
    server.ws.send({ type: 'full-reload' })
    return []
  },
  configureServer(server) {
    server.middlewares.use('/__publicar', async (req, res) => {
      // Exigir JSON obliga a otros sitios a pasar por CORS, que Vite rechaza.
      if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) {
        res.statusCode = 405
        return res.end()
      }
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const result = await applyContent(JSON.parse(Buffer.concat(chunks).toString('utf8')), server.config.root)
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify(result))
      } catch (error) {
        res.statusCode = 400
        res.end(error.message)
      }
    })
  },
})

export default defineConfig({ plugins: [react(), publishEndpoint()] })
