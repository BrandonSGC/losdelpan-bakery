/** Aplica un contenido exportado desde /admin: saca las fotos a public/uploads y escribe content/site.json. */
import { createHash } from 'node:crypto'
import { mkdir, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const EXTENSIONS = { webp: 'webp', jpeg: 'jpg', png: 'png' }

export async function applyContent(content, root) {
  if (content?.version !== 1 || !Array.isArray(content.products) || !Array.isArray(content.locations)) {
    throw new Error('El archivo no parece ser contenido de losdelpan.')
  }
  const uploads = join(root, 'public/uploads')
  await mkdir(uploads, { recursive: true })
  let images = 0

  async function extract(value) {
    if (typeof value === 'string' && value.startsWith('data:')) {
      const match = value.match(/^data:image\/(webp|jpeg|png);base64,([A-Za-z0-9+/=]+)$/)
      if (!match) throw new Error('Hay una foto en un formato que no se admite.')
      const bytes = Buffer.from(match[2], 'base64')
      const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}.${EXTENSIONS[match[1]]}`
      await writeFile(join(uploads, name), bytes)
      images++
      return `/uploads/${name}`
    }
    if (Array.isArray(value)) return Promise.all(value.map(extract))
    if (value && typeof value === 'object') {
      return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await extract(v)])))
    }
    return value
  }

  const clean = await extract(content)
  const target = join(root, 'content/site.json')
  await writeFile(`${target}.tmp`, JSON.stringify(clean, null, 2) + '\n')
  await rename(`${target}.tmp`, target)
  return { images }
}
