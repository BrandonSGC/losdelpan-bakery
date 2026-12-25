import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { arrange } from '../src/features/gallery/layout.js'
import { mixByKind, menuSections } from '../src/features/menu/menu.js'

const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'))

function cells(areas) {
  return areas.flatMap((area) => {
    const [r, c, h, w] = area.match(/\d+/g).map(Number)
    return Array.from({ length: h * w }, (_, i) => `${r + Math.floor(i / w)},${c + (i % w)}`)
  })
}

test('el mosaico no deja huecos ni encima piezas, con cualquier mezcla de tamaños', () => {
  const sizes = ['normal', 'wide', 'tall', 'large', 'pano']
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let run = 0; run < 400; run++) {
    const items = Array.from({ length: 1 + Math.floor(random() * 14) }, () => ({ size: sizes[Math.floor(random() * 5)] }))
    for (const cols of [2, 4]) {
      const used = cells(arrange(items, cols))
      const rows = Math.max(...used.map((x) => Number(x.split(',')[0])))
      assert.equal(new Set(used).size, used.length, 'piezas encimadas')
      assert.ok(used.every((x) => Number(x.split(',')[1]) <= cols), 'pieza fuera de la cuadrícula')
      assert.equal(used.length, rows * cols, `hueco con ${cols} columnas: ${items.map((i) => i.size)}`)
    }
  }
})

test('las diez primeras fotos forman el mosaico de la portada', () => {
  assert.deepEqual(arrange(site.gallery.slice(0, 10), 4), [
    '1 / 1 / span 2 / span 1', '1 / 2 / span 1 / span 2', '1 / 4 / span 1 / span 1', '2 / 2 / span 2 / span 1', '2 / 3 / span 1 / span 2',
    '3 / 1 / span 2 / span 1', '3 / 3 / span 1 / span 2', '4 / 2 / span 1 / span 3', '5 / 1 / span 1 / span 2', '5 / 3 / span 1 / span 2',
  ])
})

test('el menú separa dulce y salado solo cuando todo está clasificado', () => {
  const p = (kind, price = 800) => ({ visible: true, categoryId: 'a', kind, price })
  const sections = (items) => menuSections([{ id: 'a', name: 'A' }, { id: 'vacia', name: 'V' }], items)
  assert.deepEqual(sections([p('salado'), p('dulce')])[0].columns.map((c) => c.title), ['Dulce', 'Salado'])
  assert.equal(sections([p('salado'), p('dulce'), p('')])[0].columns.length, 1)
  assert.equal(sections([{ ...p('dulce'), visible: false }]).length, 0)
  assert.equal(sections([{ ...p('dulce'), image: 'a.webp' }, p('dulce')])[0].photos.length, 1)
})

test('la vitrina alterna tipos y no pierde productos', () => {
  const list = ['dulce', 'dulce', 'pan', ''].map((kind, id) => ({ id, kind }))
  assert.deepEqual(mixByKind(list).map((p) => p.id), [2, 0, 3, 1])
})

test('el contenido publicado está completo: ids únicos, categorías y fotos que existen', () => {
  for (const list of [site.products, site.gallery, site.categories]) assert.equal(new Set(list.map((x) => x.id)).size, list.length)
  const categories = new Set(site.categories.map((c) => c.id))
  assert.ok(site.products.every((p) => categories.has(p.categoryId)))
  const photos = [site.hero.photo.src, ...site.products.map((p) => p.image), ...site.gallery.map((g) => g.src)].filter(Boolean)
  for (const src of photos) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src)
})
