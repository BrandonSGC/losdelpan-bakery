import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { repository } from '../data/repository.js'
import { ContentContext } from './content-context.js'

const published = repository.getPublished()

/**
 * Entrega el contenido a toda la app. El público ve lo publicado; en el navegador
 * de quien administra, si hay un borrador, se ve el borrador.
 */
export function ContentProvider({ children }) {
  const [draft, setDraft] = useState(null)
  const [ready, setReady] = useState(false)
  const [saveState, setSaveState] = useState('idle') // idle | saving | saved | error
  const latest = useRef(null)
  const timer = useRef(0)

  const show = useCallback((next) => {
    latest.current = next
    setDraft(next)
  }, [])

  const reload = useCallback(async () => {
    try {
      show(await repository.loadDraft())
    } catch {
      show(null) // Sin almacenamiento (por ejemplo, navegación privada) se muestra lo publicado.
    }
    setReady(true)
  }, [show])

  useEffect(() => {
    reload()
    return repository.subscribe((topic) => topic === 'draft' && reload())
  }, [reload])

  const save = useCallback(async () => {
    timer.current = 0
    try {
      await repository.saveDraft(latest.current)
      if (!timer.current) setSaveState('saved')
    } catch {
      setSaveState('error')
    }
  }, [])

  const replace = useCallback((content) => {
    show({ content, base: latest.current?.base ?? published.updatedAt })
    setSaveState('saving')
    clearTimeout(timer.current)
    timer.current = setTimeout(save, 250)
  }, [show, save])

  /** update((copia) => { copia.hero.title = '...' }) */
  const update = useCallback((recipe) => {
    const copy = structuredClone(latest.current?.content ?? published)
    recipe(copy)
    copy.updatedAt = new Date().toISOString()
    replace(copy)
  }, [replace])

  const discard = useCallback(async () => {
    clearTimeout(timer.current)
    timer.current = 0
    await repository.discardDraft()
    show(null)
    setSaveState('idle')
  }, [show])

  // Cerrar la pestaña justo después de escribir no debe perder el cambio.
  useEffect(() => {
    const warn = (event) => timer.current && event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  const value = useMemo(() => ({
    content: draft?.content ?? published,
    published, ready, saveState, update, replace, discard,
    hasDraft: Boolean(draft),
    draftIsBehind: Boolean(draft && draft.base !== published.updatedAt),
  }), [draft, ready, saveState, update, replace, discard])

  return <ContentContext value={value}>{children}</ContentContext>
}
