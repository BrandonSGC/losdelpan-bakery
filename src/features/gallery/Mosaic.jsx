import { useRef, useState } from 'react'
import './gallery.css'
import { arrange } from './layout.js'
import { Lightbox } from './Lightbox.jsx'
import { withTransition } from './viewTransition.js'

/**
 * Mosaico de fotos y frases. En celular va a dos columnas y en pantalla grande a cuatro.
 * `limit` y `mobileLimit` son cuántas piezas se ven; al ampliar se recorren todas. La foto tocada crece hasta llenar la pantalla.
 */
export function Mosaic({ items, limit = Infinity, mobileLimit = limit }) {
  const shown = items.slice(0, limit)
  const [openId, setOpenId] = useState(null)
  const tiles = useRef(new Map())
  const small = arrange(items.slice(0, mobileLimit), 2)
  const big = arrange(shown, 4)
  const photos = items.filter((i) => i.type === 'photo')

  const swap = (from, to) => {
    const tile = tiles.current.get(from ?? to)
    if (from == null && tile) tile.style.viewTransitionName = 'foto'
    withTransition(() => {
      if (tile) tile.style.viewTransitionName = from == null ? '' : 'foto'
      setOpenId(to)
    }).then(() => tile && (tile.style.viewTransitionName = ''))
  }

  return (
    <>
      <div className="mosaic-box">
        <ul className="mosaic">
          {shown.map((item, i) => (
            <li key={item.id} className={`tile ${i >= mobileLimit ? 'tile-extra' : ''}`} style={{ '--vt': `tile-${item.id}`, '--small': small[i], '--big': big[i] }}>
              {item.type === 'phrase' ? (
                <p className="tile-phrase mano" style={{ background: `var(--${item.color})` }}>{item.text}</p>
              ) : (
                <button type="button" ref={(el) => { tiles.current.set(item.id, el) }} onClick={() => swap(null, item.id)} aria-label={`Ampliar foto: ${item.caption || 'sin descripción'}`}>
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
      {openId && <Lightbox photos={photos} openId={openId} onChange={setOpenId} onClose={() => swap(openId, null)} />}
    </>
  )
}
