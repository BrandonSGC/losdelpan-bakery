import { SectionTitle } from '../components/SectionTitle.jsx'
import { PriceList } from '../features/menu/PriceList.jsx'
import { Vitrina } from '../features/menu/Vitrina.jsx'

export const MenuPage = () => (
  <>
    <title>Menú | losdelpan</title>
    <div className="menu-prices" style={{ paddingTop: 'clamp(20px, 4vw, 48px)' }}>
      <div className="wrap"><PriceList titleAs="h1" title="Menú" /></div>
    </div>
    <section className="section">
      <div className="wrap">
        <SectionTitle title="En fotos">Toca una foto para verla en grande.</SectionTitle>
        <Vitrina />
      </div>
    </section>
  </>
)
