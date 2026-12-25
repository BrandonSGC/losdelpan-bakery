import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from '../components/Icon.jsx'
import { Logo } from '../components/Logo.jsx'

export const NAV = [
  { to: '/menu', label: 'Menú' },
  { to: '/#historia', label: 'Nuestra historia' },
  { to: '/#ubicaciones', label: 'Ubicaciones' },
  { to: '/#opiniones', label: 'Opiniones' },
  { to: '/galeria', label: 'Galería' },
]

const Item = ({ to, label, ...rest }) =>
  to.includes('#') ? <Link to={to} {...rest}>{label}</Link> : <NavLink to={to} {...rest}>{label}</NavLink>

/** Sobre la foto de la portada el encabezado es transparente; al bajar se vuelve blanco. */
function useOverPhoto(pathname) {
  const [atTop, setAtTop] = useState(true)
  useEffect(() => {
    const read = () => setAtTop(window.scrollY < 40)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [pathname])
  return pathname === '/' && atTop
}

export function Header() {
  const panel = useRef(null)
  const { key, pathname } = useLocation()
  const overPhoto = useOverPhoto(pathname)
  useEffect(() => panel.current?.close(), [key])

  return (
    <header className={`header ${overPhoto ? 'is-over' : ''}`}>
      <div className="wrap header-row">
        <Link to="/" className="header-logo" aria-label="losdelpan, inicio"><Logo variant="inline" /></Link>
        <nav className="header-nav" aria-label="Principal">
          {NAV.map((item) => <Item key={item.to} {...item} />)}
        </nav>
        <button type="button" className="header-toggle" aria-label="Abrir navegación" onClick={() => panel.current.showModal()}>
          <Icon name="nav" />
        </button>
      </div>
      <dialog ref={panel} className="nav-panel" aria-label="Navegación">
        <div className="wrap header-row">
          <Link to="/" className="header-logo" aria-label="losdelpan, inicio"><Logo variant="inline" /></Link>
          <button type="button" className="header-toggle" aria-label="Cerrar navegación" onClick={() => panel.current.close()}>
            <Icon name="close" />
          </button>
        </div>
        <nav className="wrap nav-panel-links" aria-label="Navegación">
          {NAV.map((item) => <Item key={item.to} {...item} />)}
        </nav>
      </dialog>
    </header>
  )
}
