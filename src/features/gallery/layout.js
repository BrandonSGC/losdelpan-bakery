/** Columnas y filas que pide cada tamaño. */
const SPAN = { normal: [1, 1], wide: [2, 1], tall: [1, 2], large: [2, 2], pano: [3, 1] }

/**
 * Acomoda las piezas en orden y estira las vecinas de cada hueco, para que el mosaico
 * quede siempre parejo sin importar qué tamaños elija el admin. Si aun así queda un hueco,
 * aplana la última pieza alta que lo toca y vuelve a intentar: sin piezas altas siempre cierra.
 * @returns {string[]} un valor de `grid-area` por pieza
 */
export function arrange(items, cols) {
  const spans = items.map((item) => [...(SPAN[item.size] ?? SPAN.normal)])
  for (;;) {
    const { boxes, holes } = pack(spans, cols)
    if (!holes.length) return boxes.map((b) => `${b.r + 1} / ${b.c + 1} / span ${b.h} / span ${b.w}`)
    const touches = (b) => holes.some(([r, c]) => r >= b.r - 1 && r <= b.r + b.h && c >= b.c - 1 && c <= b.c + b.w)
    const tall = (i) => spans[i][1] > 1
    const near = boxes.findLastIndex((b, i) => tall(i) && touches(b))
    spans[near >= 0 ? near : boxes.findLastIndex((_, i) => tall(i))][1] = 1
  }
}

function pack(spans, cols) {
  const grid = []
  const at = (r, c) => grid[r]?.[c]
  const fill = (box, id) => {
    for (let r = box.r; r < box.r + box.h; r++) for (let c = box.c; c < box.c + box.w; c++) (grid[r] ??= [])[c] = id
  }
  const isFree = (r, c, w, h) => {
    if (c + w > cols) return false
    for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (at(y, x) !== undefined) return false
    return true
  }

  const boxes = spans.map(([width, h], id) => {
    const w = Math.min(width, cols)
    for (let r = 0; ; r++) for (let c = 0; c < cols; c++) if (isFree(r, c, w, h)) {
      const box = { r, c, w, h }
      fill(box, id)
      return box
    }
  })

  const rows = grid.length
  const grow = (box, id) => {
    if (isFree(box.r, box.c + box.w, 1, box.h)) box.w++
    else if (box.r + box.h < rows && isFree(box.r + box.h, box.c, box.w, 1)) box.h++
    else if (box.c > 0 && isFree(box.r, box.c - 1, 1, box.h)) { box.c--; box.w++ }
    else return false
    fill(box, id)
    return true
  }
  while (boxes.some(grow));

  const holes = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (at(r, c) === undefined) holes.push([r, c])
  return { boxes, holes }
}
