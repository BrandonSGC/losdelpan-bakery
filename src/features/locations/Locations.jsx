import { Icon } from '../../components/Icon.jsx'
import { SectionTitle } from '../../components/SectionTitle.jsx'
import { mapsUrl, wazeUrl, whatsappUrl } from '../../content/links.js'
import { formatHours, formatRange, getStatus, groupHours, upcomingExceptions } from '../../content/schedule.js'
import { useContent } from '../../state/content-context.js'
import { useNow } from '../../state/useNow.js'
import { BlockMap } from './BlockMap.jsx'
import './locations.css'

export function Locations() {
  const { locations } = useContent().content
  const now = useNow()
  return (
    <section className="section" id="ubicaciones">
      <div className="wrap">
        <SectionTitle title="Nuestras ubicaciones" />
        <div className="places">
          {locations.map((l) => {
            const status = getStatus(l, now)
            const changes = upcomingExceptions(l, now)
            return (
              <article className="place" key={l.id} id={`sede-${l.id}`}>
                <BlockMap location={l} />
                <div className="place-info">
                  <h3><Icon name="pin" />{l.name}</h3>
                  <p>{l.address}</p>
                  <p className={`place-status ${status.open ? 'is-open' : ''}`}>{status.title}. {status.detail}</p>
                  <dl className="hours">
                    {groupHours(l.hours).map((g) => <div key={g.days}><dt>{g.days}</dt><dd>{g.text}</dd></div>)}
                    {changes.map((e) => (
                      <div key={e.id} className="hours-change">
                        <dt>{formatRange(e)}{e.reason && ` (${e.reason})`}</dt><dd>{formatHours(e.hours)}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="btn-row">
                    <a className="btn btn-cafe" href={mapsUrl(l)} target="_blank" rel="noreferrer">Google Maps</a>
                    <a className="btn btn-linea" href={wazeUrl(l)} target="_blank" rel="noreferrer">Waze</a>
                    {whatsappUrl(l.whatsapp) && <a className="btn btn-linea" href={whatsappUrl(l.whatsapp)} target="_blank" rel="noreferrer"><Icon name="whatsapp" />{l.whatsapp}</a>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
