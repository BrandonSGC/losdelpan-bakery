import { Link } from 'react-router-dom'
import { SectionTitle } from '../../components/SectionTitle.jsx'
import { useContent } from '../../state/content-context.js'
import { Mosaic } from './Mosaic.jsx'

/** Las primeras diez piezas de la galería (seis en celular) cierran la portada. */
export function GalleryPreview() {
  const items = useContent().content.gallery.filter((i) => i.visible).slice(0, 10)
  if (!items.length) return null
  return (
    <section className="section" id="galeria">
      <div className="wrap">
        <SectionTitle title="Galería">Harina, horno y muchas manos.</SectionTitle>
        <Mosaic items={items} mobileLimit={6} />
        <div className="gallery-more"><Link className="btn btn-cafe" to="/galeria">Ver toda la galería</Link></div>
      </div>
    </section>
  )
}
