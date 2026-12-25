import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export const scrollBehavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')

/**
 * Al navegar se desliza hasta la sección del #hash. Desde otra página llega arriba y baja desde ahí.
 * Con el botón Atrás se vuelve al punto exacto donde se estaba.
 */
export function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const previous = useRef(null)
  const positions = useRef(new Map())

  useEffect(() => {
    const first = previous.current === null
    const samePage = previous.current === pathname
    previous.current = pathname
    const saved = positions.current.get(key)

    if (!first && type === 'POP' && saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' })
    else if (hash) {
      if (!first && !samePage) window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: first ? 'instant' : scrollBehavior() })
    } else window.scrollTo({ top: 0, behavior: samePage && !first ? scrollBehavior() : 'instant' })

    const remember = () => positions.current.set(key, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [pathname, hash, key, type])
}
