import { KINDS } from '../../content/model.js'

/** Alterna pan, dulce, salado y café, para que la primera página muestre de todo. */
export function mixByKind(products) {
  const groups = [...KINDS.map((k) => k.id), ''].map((id) => products.filter((p) => p.kind === id))
  const mixed = []
  while (groups.some((g) => g.length)) for (const g of groups) if (g.length) mixed.push(g.shift())
  return mixed
}

/** Secciones de la página del menú: cada una con su lista y las fotos de esos mismos productos. */
export function menuSections(categories, products) {
  return categories
    .map((c) => {
      const items = products.filter((p) => p.visible && p.categoryId === c.id)
      return { ...c, columns: splitByKind(items), photos: items.filter((p) => p.image) }
    })
    .filter((c) => c.columns.length)
}

/** Si todos los productos dicen si son dulces o salados, van en grupos aparte; si no, en una sola lista. */
function splitByKind(items) {
  if (!items.length) return []
  const kinds = KINDS.filter((k) => items.some((p) => p.kind === k.id))
  if (kinds.length < 2 || items.some((p) => !p.kind)) return [{ title: '', items }]
  return kinds.map((k) => ({ title: k.name, items: items.filter((p) => p.kind === k.id) }))
}
