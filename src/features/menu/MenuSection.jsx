import { SectionTitle } from '../../components/SectionTitle.jsx'
import './menu-section.css'
import { PriceList } from './PriceList.jsx'
import { Vitrina } from './Vitrina.jsx'

/** Menú de la portada: una hoja blanca que se monta sobre la foto, y debajo la lista de precios. */
export const MenuSection = () => (
  <section className="menu-section" id="menu">
    <div className="wrap menu-sheet">
      <SectionTitle title="Nuestros panes y repostería">Mira en fotos lo que horneamos. Toca una para verla en grande.</SectionTitle>
      <Vitrina />
    </div>
    <div className="menu-prices"><div className="wrap"><PriceList title="Menú" /></div></div>
  </section>
)
