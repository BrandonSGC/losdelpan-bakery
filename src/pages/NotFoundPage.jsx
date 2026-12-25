import { Link } from 'react-router-dom'

export const NotFoundPage = () => (
  <header className="page-head" style={{ minHeight: '60vh' }}>
    <title>Página no encontrada | losdelpan</title>
    <div className="wrap" style={{ justifyItems: 'start' }}>
      <h1>Aquí no hay pan</h1>
      <p>Esta página no existe o cambió de lugar.</p>
      <Link className="btn btn-cafe" to="/">Volver al inicio</Link>
    </div>
  </header>
)
