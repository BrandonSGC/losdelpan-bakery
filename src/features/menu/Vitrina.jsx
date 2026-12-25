import { useRef, useState } from 'react'
import { Icon } from '../../components/Icon.jsx'
import { formatPrice } from '../../content/links.js'
import { KINDS } from '../../content/model.js'
import { useContent } from '../../state/content-context.js'
import { useMediaQuery } from '../../state/useMediaQuery.js'
import { Lightbox } from '../gallery/Lightbox.jsx'
import { mixByKind } from './menu.js'
import './vitrina.css'

/** Fotos de los productos, por páginas: 8 en pantalla grande y 4 en celular. */
export function Vitrina() {
  const { products, categories } = useContent().content
  const perPage = useMediaQuery('(min-width: 760px)') ? 8 : 4
  const [kind, setKind] = useState('')
  const [wanted, setPage] = useState(0)
  const [openId, setOpenId] = useState(null)
  const startX = useRef(null)
  const swiped = useRef(false)

  const withPhoto = products.filter((p) => p.visible && p.featured && p.image)
  if (!withPhoto.length) return null

  const kinds = KINDS.filter((k) => withPhoto.some((p) => p.kind === k.id))
  const list = kind ? withPhoto.filter((p) => p.kind === kind) : mixByKind(withPhoto)
  const pages = Math.max(1, Math.ceil(list.length / perPage))
  const page = Math.min(wanted, pages - 1)
  const shown = list.slice(page * perPage, (page + 1) * perPage)
  const go = (to) => setPage(Math.max(0, Math.min(pages - 1, to)))
  const sectionOf = (p) => categories.find((c) => c.id === p.categoryId)?.name
  const priceOf = (p) => (p.price == null ? '' : formatPrice(p.price))

  return (
    <div className="vitrina">
      <div className="pills" role="group" aria-label="Filtrar las fotos">
        {[{ id: '', name: 'Todo' }, ...kinds].map((k) => (
          <button type="button" key={k.id} aria-pressed={kind === k.id} onClick={() => { setKind(k.id); setPage(0) }}>{k.name}</button>
        ))}
      </div>

      <ul
        className="vitrina-grid" key={`${kind}-${page}`}
        onPointerDown={(e) => { startX.current = e.clientX; swiped.current = false }}
        onPointerUp={(e) => {
          const moved = e.clientX - (startX.current ?? e.clientX)
          startX.current = null
          if (Math.abs(moved) < 50) return
          swiped.current = true
          go(page + (moved < 0 ? 1 : -1))
        }}
      >
        {shown.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => !swiped.current && setOpenId(p.id)} aria-label={`Ampliar foto: ${p.name}`}>
              <img src={p.image} alt="" loading="lazy" decoding="async" draggable="false" />
            </button>
            <h3>{p.name}</h3>
            <p>{sectionOf(p)}{p.price != null && <strong>{priceOf(p)}</strong>}</p>
          </li>
        ))}
        {/* Espacios vacíos para que la última página mida lo mismo y nada salte. */}
        {pages > 1 && Array.from({ length: perPage - shown.length }, (_, i) => <li key={`vacio-${i}`} className="is-empty" aria-hidden="true"><i /><h3>&nbsp;</h3><p>&nbsp;</p></li>)}
      </ul>

      {pages > 1 && (
        <nav className="pager" aria-label="Páginas de fotos">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} aria-label="Página anterior"><Icon name="prev" /></button>
          {Array.from({ length: pages }, (_, i) => (
            <button type="button" key={i} aria-label={`Página ${i + 1} de ${pages}`} aria-current={i === page ? 'page' : undefined} onClick={() => go(i)}>{i + 1}</button>
          ))}
          <button type="button" onClick={() => go(page + 1)} disabled={page === pages - 1} aria-label="Página siguiente"><Icon name="next" /></button>
        </nav>
      )}

      {openId && (
        <Lightbox
          photos={list.map((p) => ({ id: p.id, src: p.image, caption: [p.name, priceOf(p)].filter(Boolean).join(', ') }))}
          openId={openId} onChange={setOpenId} onClose={() => setOpenId(null)}
        />
      )}
    </div>
  )
}
