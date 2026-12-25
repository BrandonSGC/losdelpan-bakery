import { useEffect, useRef } from 'react'
import { IconButton } from './fields.jsx'

/** Panel para editar un elemento. En celular ocupa toda la pantalla. */
export function Editor({ title, onClose, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])
  return (
    <dialog ref={dialog} className="editor" aria-label={title} onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
      <div className="editor-body">
        <header><h2>{title}</h2><IconButton icon="close" label="Cerrar" onClick={() => dialog.current.close()} /></header>
        {children}
        <button type="button" className="btn btn-cafe" onClick={() => dialog.current.close()}>Listo</button>
      </div>
    </dialog>
  )
}
