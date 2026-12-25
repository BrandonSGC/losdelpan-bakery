import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { applyContent } from './apply-content.mjs'

const file = process.argv[2]
if (!file) {
  console.error('Uso: npm run publicar -- ruta/al/losdelpan-contenido.json')
  process.exit(1)
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { images } = await applyContent(JSON.parse(await readFile(file, 'utf8')), root)
console.log(`Contenido aplicado (${images} fotos nuevas). Ahora sube los cambios para publicarlos.`)
