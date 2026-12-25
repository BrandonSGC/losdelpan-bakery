import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useContent } from '../state/content-context.js'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import './layout.css'

/** Al navegar: va a la sección del #hash, o arriba si es otra página. */
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  const previous = useRef(null)
  useEffect(() => {
    // Dentro de la misma página se desliza; al llegar de otra, salta directo.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = previous.current === pathname && !still ? 'smooth' : 'instant'
    previous.current = pathname
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
}

export function SiteLayout() {
  useScrollOnNavigate()
  const { hasDraft } = useContent()
  return (
    <>
      <a className="skip" href="#contenido">Ir al contenido</a>
      <Header />
      <main id="contenido"><Outlet /></main>
      <Footer />
      {hasDraft && <Link className="draft-pill" to="/admin">Estás viendo tu borrador. <u>Volver al admin</u></Link>}
    </>
  )
}
