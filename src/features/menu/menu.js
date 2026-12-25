import { KINDS } from '../../content/model.js'

/** Alterna pan, dulce, salado y café, para que la primera página muestre de todo. */
export function mixByKind(products) {
  const groups = [...KINDS.map((k) => k.id), ''].map((id) => products.filter((p) => p.kind === id))
  const mixed = []
  while (groups.some((g) => g.length)) for (const g of groups) if (g.length) mixed.push(g.shift())
  return mixed
}

/** Secciones de la lista de precios. Solo entra lo que tiene precio, igual que en el menú impreso. */
export function priceSections(categories, products) {
  return categories
    .map((c) => ({ ...c, columns: splitByKind(products.filter((p) => p.visible && p.price != null && p.categoryId === c.id)) }))
    .filter((c) => c.columns.length)
}

/** Si todos los productos dicen si son dulces o salados, van en columnas aparte; si no, en una sola lista. */
function splitByKind(items) {
  if (!items.length) return []
  const kinds = KINDS.filter((k) => items.some((p) => p.kind === k.id))
  if (kinds.length < 2 || items.some((p) => !p.kind)) return [{ title: '', items }]
  return kinds.map((k) => ({ title: k.name, items: items.filter((p) => p.kind === k.id) }))
}
