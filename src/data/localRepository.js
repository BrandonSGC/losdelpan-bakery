/**
 * Repositorio sin servidor.
 *  - Lo publicado es content/site.json, que viaja dentro del sitio.
 *  - El borrador del admin y las opiniones escritas aquí se guardan en IndexedDB, solo en este navegador.
 */
import published from '../../content/site.json'
import { normalizeContent } from '../content/model.js'

const DB = 'losdelpan'
const STORE = 'kv'
const channel = 'BroadcastChannel' in globalThis ? new BroadcastChannel(DB) : null

let opening
const open = () =>
  (opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  }))

async function run(mode, action) {
  const db = await open()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const request = action(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(request.result)
    tx.onerror = tx.onabort = () => reject(tx.error)
  })
}
const get = (key) => run('readonly', (s) => s.get(key))
const set = (key, value) => run('readwrite', (s) => s.put(value, key))
const del = (key) => run('readwrite', (s) => s.delete(key))

export const localRepository = {
  getPublished: () => normalizeContent(published),

  async loadDraft() {
    const draft = await get('draft')
    if (!draft) return null
    // Si el borrador ya es lo que está publicado, cumplió su función.
    if (draft.content.updatedAt === published.updatedAt) {
      await del('draft')
      return null
    }
    return { content: normalizeContent(draft.content), base: draft.base }
  },

  async saveDraft(draft) {
    await set('draft', draft)
    channel?.postMessage('draft')
  },

  async discardDraft() {
    await del('draft')
    channel?.postMessage('draft')
  },

  /** Con `npm run dev` escribe directo en el proyecto; en el sitio publicado devuelve un archivo para aplicar luego. */
  async publish(content) {
    if (import.meta.env.DEV) {
      const response = await fetch('/__publicar', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(content),
      })
      if (!response.ok) throw new Error((await response.text()) || `No se pudo publicar (error ${response.status}). Reinicia "npm run dev" e inténtalo de nuevo.`)
      return { mode: 'project', ...(await response.json()) }
    }
    return { mode: 'file', file: new Blob([JSON.stringify(content)], { type: 'application/json' }) }
  },

  listInbox: async () => (await get('inbox')) ?? [],
  async submitReview(review) {
    await set('inbox', [...((await get('inbox')) ?? []), review])
    channel?.postMessage('inbox')
  },
  async removeFromInbox(id) {
    await set('inbox', ((await get('inbox')) ?? []).filter((r) => r.id !== id))
    channel?.postMessage('inbox')
  },

  /** Avisa cuando otra pestaña cambió algo. */
  subscribe(listener) {
    const handler = (event) => listener(event.data)
    channel?.addEventListener('message', handler)
    return () => channel?.removeEventListener('message', handler)
  },
}
