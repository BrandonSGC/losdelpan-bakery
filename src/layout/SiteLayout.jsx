import { Link, Outlet } from 'react-router-dom'
import { useContent } from '../state/content-context.js'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import './layout.css'
import { useScrollOnNavigate } from './scroll.js'
import { ToTop } from './ToTop.jsx'

export function SiteLayout() {
  useScrollOnNavigate()
  const { hasDraft } = useContent()
  return (
    <>
      <a className="skip" href="#contenido">Ir al contenido</a>
      <Header />
      <main id="contenido"><Outlet /></main>
      <Footer />
      <ToTop />
      {hasDraft && <Link className="draft-pill" to="/admin">Estás viendo tu borrador. <u>Volver al admin</u></Link>}
    </>
  )
}
