import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Logo } from '../components/Logo.jsx'
import { useContent } from '../state/content-context.js'
import './admin.css'
import { AdminHome } from './sections/AdminHome.jsx'
import { GalleryAdmin } from './sections/GalleryAdmin.jsx'
import { LocationsAdmin } from './sections/LocationsAdmin.jsx'
import { MenuAdmin } from './sections/MenuAdmin.jsx'
import { ReviewsAdmin } from './sections/ReviewsAdmin.jsx'
import { TextsAdmin } from './sections/TextsAdmin.jsx'
import { UndoProvider } from './undo.jsx'

/** Para agregar una sección al admin: un componente y una línea aquí. */
const SECTIONS = [
  { path: '', label: 'Inicio', element: <AdminHome /> },
  { path: 'menu', label: 'Menú', element: <MenuAdmin /> },
  { path: 'galeria', label: 'Galería', element: <GalleryAdmin /> },
  { path: 'horarios', label: 'Sedes y horarios', element: <LocationsAdmin /> },
  { path: 'opiniones', label: 'Opiniones', element: <ReviewsAdmin /> },
  { path: 'textos', label: 'Textos y portada', element: <TextsAdmin /> },
]

const SAVE_TEXT = { idle: '', saving: 'Guardando…', saved: 'Borrador guardado', error: 'No se pudo guardar en este navegador' }

export default function AdminApp() {
  const { ready, saveState } = useContent()
  const { pathname } = useLocation()
  const nav = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    nav.current.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [pathname])

  return (
    <div className="admin">
      <title>Admin | losdelpan</title>
      <meta name="robots" content="noindex" />
      <header className="admin-bar">
        <Link to="/admin" aria-label="Inicio del admin"><Logo variant="inline" /></Link>
        <span className={`admin-save is-${saveState}`} role="status">{SAVE_TEXT[saveState]}</span>
        <a href="/" target="losdelpan-sitio">Ver el sitio</a>
      </header>
      <nav className="admin-nav" ref={nav} aria-label="Secciones del admin">
        {SECTIONS.map((s) => <NavLink key={s.path} to={s.path ? `/admin/${s.path}` : '/admin'} end={!s.path}>{s.label}</NavLink>)}
      </nav>
      <main className="admin-main">
        {ready && (
          <UndoProvider>
            <Routes>{SECTIONS.map((s) => <Route key={s.path} path={s.path} element={s.element} />)}</Routes>
          </UndoProvider>
        )}
      </main>
    </div>
  )
}
