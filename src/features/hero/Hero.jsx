import { Link } from 'react-router-dom'
import { SocialLinks } from '../../components/SocialLinks.jsx'
import { useContent } from '../../state/content-context.js'
import { StatusStrip } from '../locations/StatusStrip.jsx'
import './hero.css'

/** El eslogan sobre una foto a pantalla completa. */
export function Hero() {
  const { hero } = useContent().content
  return (
    <section className="hero">
      {hero.photo.src && <img className="hero-photo" src={hero.photo.src} alt={hero.photo.alt} fetchPriority="high" />}
      <div className="wrap hero-text">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        {hero.signature && <p className="mano hero-signature">{hero.signature}</p>}
        <div className="btn-row">
          <Link className="btn btn-crema" to="/#menu">Ver el menú</Link>
          <Link className="btn btn-linea" to="/#contacto">Cómo llegar</Link>
        </div>
        <SocialLinks className="hero-social" />
      </div>
      <StatusStrip />
    </section>
  )
}
