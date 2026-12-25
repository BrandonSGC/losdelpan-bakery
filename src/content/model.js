/**
 * Modelo de contenido del sitio. Todo lo que se puede editar en /admin vive aquí.
 *
 * @typedef {{src: string, alt: string}} Photo
 * @typedef {{open: string, close: string} | null} DayHours  Horas "HH:MM"; null = cerrado.
 * @typedef {{id: string, name: string}} Category  Una sección de la lista de precios.
 * @typedef {{id: string, name: string, description: string, price: number|null, categoryId: string,
 *   kind: ''|'pan'|'dulce'|'salado'|'cafe', image: string, featured: boolean, visible: boolean}} Product
 * @typedef {{id: string, type: 'photo'|'phrase', src?: string, caption?: string, text?: string,
 *   color?: string, tag: string, size: 'normal'|'wide'|'tall'|'large'|'pano', visible: boolean}} GalleryItem
 * @typedef {{id: string, from: string, to: string, hours: DayHours, reason: string}} ScheduleException
 * @typedef {{id: string, name: string, address: string, mapsQuery: string, coords: string,
 *   whatsapp: string, hours: DayHours[], exceptions: ScheduleException[]}} Location  hours[0] = domingo.
 * @typedef {{id: string, name: string, text: string, rating: number, locationId: string, date: string}} Review
 */

/** Tipos de producto: filtran la vitrina de fotos y separan en columnas la lista de precios. */
export const KINDS = [
  { id: 'pan', name: 'Pan' },
  { id: 'dulce', name: 'Dulce' },
  { id: 'salado', name: 'Salado' },
  { id: 'cafe', name: 'Café' },
]

/** Fotos libres usadas como muestra mientras llegan las oficiales. */
export const isSamplePhoto = (src) => Boolean(src?.startsWith('/images/stock/'))

export const newId = () => Math.random().toString(36).slice(2, 10)

const DEFAULTS = {
  version: 1,
  updatedAt: '',
  hero: { title: '', text: '', signature: '', photo: { src: '', alt: '' } },
  story: { heading: '', text: '', closing: '', photo: { src: '', alt: '' } },
  social: { instagram: '', facebook: '', tiktok: '' },
  orders: { note: '' },
  categories: [],
  products: [],
  galleryTags: [],
  gallery: [],
  locations: [],
  reviews: [],
}

/** Completa lo que falte, para que un contenido guardado con una versión anterior siga abriendo. */
export function normalizeContent(raw) {
  const merged = { ...DEFAULTS, ...raw }
  for (const key of ['hero', 'story', 'social', 'orders']) merged[key] = { ...DEFAULTS[key], ...raw?.[key] }
  for (const key of Object.keys(DEFAULTS)) {
    if (Array.isArray(DEFAULTS[key]) && !Array.isArray(merged[key])) merged[key] = []
  }
  merged.products = merged.products.map((p) => ({ kind: '', ...p }))
  merged.locations = merged.locations.map((l) => ({ whatsapp: '', ...l }))
  return merged
}

export const emptyProduct = (categoryId) => ({
  id: newId(), name: '', description: '', price: null, categoryId, kind: '', image: '', featured: false, visible: true,
})

export const emptyLocation = () => ({
  id: newId(), name: 'Nueva sede', address: '', mapsQuery: '', coords: '', whatsapp: '',
  hours: Array.from({ length: 7 }, () => ({ open: '06:00', close: '21:00' })), exceptions: [],
})
