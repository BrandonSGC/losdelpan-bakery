import { useState } from 'react'
import { ContactLink } from '../../components/ContactLink.jsx'
import { Mark } from '../../components/Logo.jsx'
import { formatPrice, whatsappUrl } from '../../content/links.js'
import { useContent } from '../../state/content-context.js'
import { priceSections } from './menu.js'
import './price-list.css'

const orderMessage = (place) =>
  `Hola, quiero hacer un encargo${place ? ` para la sede de ${place}` : ''}.\nNombre completo: \nProductos y cantidad: \nFecha de retiro: `

/** El menú impreso de la panadería, una sección a la vez. */
export function PriceList({ titleAs: Title = 'h3', title = 'Lista de precios' }) {
  const { categories, products, orders, locations } = useContent().content
  const [chosen, setChosen] = useState(null)
  const sections = priceSections(categories, products)
  const active = sections.find((s) => s.id === chosen) ?? sections[0]
  const places = locations.filter((l) => whatsappUrl(l.whatsapp))

  return (
    <div className="prices">
      <Mark className="prices-mark" />
      <Title className="prices-title">{title}</Title>
      <p>Precios en colones</p>
      {!active && <p>Estamos preparando el menú. Vuelve pronto.</p>}
      {active && (
        <>
          <div className="pills" role="group" aria-label="Secciones del menú">
            {sections.map((s) => (
              <button
                type="button" key={s.id} aria-pressed={s === active}
                onClick={(e) => { setChosen(s.id); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }}
              >{s.name}</button>
            ))}
          </div>
          <div className={`prices-columns ${active.columns.length > 1 ? 'is-split' : ''}`} key={active.id}>
            {active.columns.map((column) => (
              <section key={column.title}>
                {column.title && <h4>{column.title}</h4>}
                <ul>
                  {column.items.map((p) => (
                    <li key={p.id}>
                      <span>{p.name}{p.description && <small> ({p.description.replace(/\.$/, '')})</small>}</span>
                      <i aria-hidden="true" />
                      <strong>{formatPrice(p.price)}</strong>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
      <div className="prices-orders">
        <h4>Cotizaciones y encargos</h4>
        {orders.note && <p>{orders.note}</p>}
        <div className="btn-row">
          {places.map((l) => <ContactLink key={l.id} className="btn btn-crema" locationId={l.id} label={`${l.name}: ${l.whatsapp}`} message={orderMessage(l.name)} />)}
          {!places.length && <ContactLink className="btn btn-crema" label="Encargar por Instagram" message={orderMessage()} />}
        </div>
      </div>
    </div>
  )
}
