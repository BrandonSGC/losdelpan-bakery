import { Link } from 'react-router-dom'
import { SectionTitle } from '../../components/SectionTitle.jsx'
import { Vitrina } from './Vitrina.jsx'

/** En la portada el menú va solo en fotos. La lista completa está en su propia página. */
export const MenuSection = () => (
  <section className="section section-line" id="menu">
    <div className="wrap">
      <SectionTitle title="Nuestros panes y repostería">Mira en fotos lo que horneamos. Toca una para verla en grande.</SectionTitle>
      <Vitrina />
      <div className="section-more"><Link className="btn btn-cafe" to="/menu">Ver el menú completo</Link></div>
    </div>
  </section>
)
