import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useContent } from '../state/content-context.js'

const UndoContext = createContext(null)

/** Borrar no pide confirmación: se hace y se ofrece "Deshacer" por unos segundos. */
export function UndoProvider({ children }) {
  const { content, update, replace } = useContent()
  const [last, setLast] = useState(null)

  useEffect(() => {
    if (!last) return
    const id = setTimeout(() => setLast(null), 9000)
    return () => clearTimeout(id)
  }, [last])

  // Otro cambio después de borrar invalida el "Deshacer", para no perder lo nuevo.
  useEffect(() => {
    if (last && content !== last.before && last.after && content !== last.after) setLast(null)
    if (last && !last.after && content !== last.before) setLast({ ...last, after: content })
  }, [content, last])

  const remove = useCallback((message, recipe) => {
    setLast({ message, before: content })
    update(recipe)
  }, [content, update])

  const value = useMemo(() => ({ remove }), [remove])
  return (
    <UndoContext value={value}>
      {children}
      {last && (
        <div className="undo" role="status">
          <span>{last.message}</span>
          <button type="button" onClick={() => { replace({ ...last.before, updatedAt: new Date().toISOString() }); setLast(null) }}>Deshacer</button>
        </div>
      )}
    </UndoContext>
  )
}

export const useRemove = () => useContext(UndoContext).remove
