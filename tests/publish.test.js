import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, readdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { applyContent } from '../scripts/apply-content.mjs'

const root = async () => {
  const dir = await mkdtemp(join(tmpdir(), 'losdelpan-'))
  await mkdir(join(dir, 'content'))
  return dir
}
const pixel = 'data:image/png;base64,iVBORw0KGgo='

test('publicar convierte las fotos en archivos y no repite las iguales', async () => {
  const dir = await root()
  await applyContent({ version: 1, products: [{ image: pixel }, { image: '/images/a.webp' }], locations: [], gallery: [{ src: pixel }] }, dir)
  const saved = JSON.parse(await readFile(join(dir, 'content/site.json'), 'utf8'))
  assert.match(saved.products[0].image, /^\/uploads\/[0-9a-f]{16}\.png$/)
  assert.equal(saved.gallery[0].src, saved.products[0].image)
  assert.equal(saved.products[1].image, '/images/a.webp')
  assert.equal((await readdir(join(dir, 'public/uploads'))).length, 1)
})

test('publicar rechaza archivos ajenos y formatos no admitidos', async () => {
  const dir = await root()
  await assert.rejects(applyContent({ hola: 1 }, dir))
  await assert.rejects(applyContent({ version: 1, products: [{ image: 'data:image/svg+xml;base64,PHN2Zz4=' }], locations: [] }, dir))
})
