import { Link } from 'react-router-dom'
import { getStatus } from '../../content/schedule.js'
import { useContent } from '../../state/content-context.js'
import { useNow } from '../../state/useNow.js'
import './locations.css'

/** Lo primero que alguien quiere saber: si está abierto. */
export function StatusStrip() {
  const { locations } = useContent().content
  const now = useNow()
  return (
    <section className="status" aria-label="Horario de hoy">
      <ul className="wrap status-list">
        {locations.map((l) => {
          const status = getStatus(l, now)
          return (
            <li key={l.id}>
              <Link to={`/#sede-${l.id}`} className={status.open ? 'is-open' : ''}>
                <strong>{l.name}</strong>
                <span>{status.title}. {status.detail && `${status.detail}${status.detail.endsWith('.') ? '' : '.'}`}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
