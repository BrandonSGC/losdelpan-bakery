import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './layout/SiteLayout.jsx'
import { GalleryPage } from './pages/GalleryPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { MenuPage } from './pages/MenuPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

// El admin se descarga aparte: quien solo visita el sitio nunca lo carga.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="galeria" element={<GalleryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
