import { useState } from 'react'
import { ContactLink } from '../../components/ContactLink.jsx'
import { Mark } from '../../components/Logo.jsx'
import { PhoneLink } from '../../components/PhoneLink.jsx'
import { formatPrice } from '../../content/links.js'
import { useContent } from '../../state/content-context.js'
import { Lightbox } from '../gallery/Lightbox.jsx'
import { menuSections } from './menu.js'
import './menu-board.css'

const priceOf = (p) => (p.price == null ? 'Consultar' : formatPrice(p.price))

/** El menú completo en una sola hoja: la sección elegida cambia a la vez las fotos y la lista. */
export function MenuBoard() {
  const { categories, products, orders, locations } = useContent().content
  const [chosen, setChosen] = useState(null)
  const [openId, setOpenId] = useState(null)
  const sections = menuSections(categories, products)
  const active = sections.find((s) => s.id === chosen) ?? sections[0]
  const places = locations.map((l) => l.name).join(' o ')

  return (
    <div className="board">
      <Mark className="board-mark" />
      <h1>Menú</h1>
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

          <div className={`board-body ${active.photos.length ? '' : 'is-list-only'}`} key={active.id}>
            {active.photos.length > 0 && (
              <ul className={`board-photos ${active.photos.length === 1 ? 'is-single' : ''}`}>
                {active.photos.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => setOpenId(p.id)} aria-label={`Ampliar foto: ${p.name}`}>
                      <img src={p.image} alt="" decoding="async" />
                    </button>
                    <p>{p.name}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="board-list">
              {active.columns.map((column) => (
                <section key={column.title}>
                  <h2>{column.title || active.name}</h2>
                  <ul>
                    {column.items.map((p) => (
                      <li key={p.id}>
                        <span>{p.name}{p.description && <small> ({p.description.replace(/\.$/, '')})</small>}</span>
                        <i aria-hidden="true" />
                        <strong>{priceOf(p)}</strong>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="board-orders">
        <h2>Cotizaciones y encargos</h2>
        {orders.note && <p>{orders.note}</p>}
        <ContactLink
          className="btn btn-crema" label="Hacer un encargo"
          message={`Hola, quiero hacer un encargo.\nNombre completo: \nProductos y cantidad: \nFecha de retiro: \nSede (${places}): `}
        />
        <p className="board-phones">{locations.filter((l) => l.phone).map((l) => <span key={l.id}>{l.name}: <PhoneLink number={l.phone} /></span>)}</p>
      </div>

      {openId && (
        <Lightbox
          photos={active.photos.map((p) => ({ id: p.id, src: p.image, caption: p.price == null ? p.name : `${p.name}, ${priceOf(p)}` }))}
          openId={openId} onChange={setOpenId} onClose={() => setOpenId(null)}
        />
      )}
    </div>
  )
}
