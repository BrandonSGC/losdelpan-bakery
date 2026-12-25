import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { scrollBehavior } from './scroll.js'

/** Botón para volver al inicio. Aparece después de bajar una pantalla. */
export function ToTop() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const read = () => setShown(window.scrollY > window.innerHeight * 0.8)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [])
  return (
    <button type="button" className={`to-top ${shown ? 'is-shown' : ''}`} aria-label="Volver arriba" onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}>
      <Icon name="up" />
    </button>
  )
}
