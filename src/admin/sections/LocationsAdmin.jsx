import { Icon } from '../../components/Icon.jsx'
import { mapsUrl, whatsappUrl } from '../../content/links.js'
import { emptyLocation, newId } from '../../content/model.js'
import { DAY_NAMES, WEEK_ORDER, costaRicaNow, getStatus } from '../../content/schedule.js'
import { useContent } from '../../state/content-context.js'
import { useNow } from '../../state/useNow.js'
import { Field, IconButton, Toggle } from '../fields.jsx'
import { useRemove } from '../undo.jsx'

const NORMAL = { open: '06:00', close: '21:00' }

function HoursInput({ label, value, onChange }) {
  const wrong = value && value.close <= value.open
  return (
    <div className="hours-input">
      <Toggle label={label} checked={Boolean(value)} onChange={(on) => onChange(on ? NORMAL : null)} />
      {value ? (
        <span>
          <input type="time" aria-label={`${label}: abre`} value={value.open} onChange={(e) => e.target.value && onChange({ ...value, open: e.target.value })} />
          a
          <input type="time" aria-label={`${label}: cierra`} value={value.close} onChange={(e) => e.target.value && onChange({ ...value, close: e.target.value })} />
        </span>
      ) : <span>Cerrado</span>}
      {wrong && <p className="error">La hora de cierre debe ser después de la de apertura.</p>}
    </div>
  )
}

export function LocationsAdmin() {
  const { content, update } = useContent()
  const remove = useRemove()
  const now = useNow()
  const cap = (s) => s[0].toUpperCase() + s.slice(1)

  return (
    <>
      <h1>Sedes y horarios</h1>
      {content.locations.map((l, li) => {
        const edit = (recipe) => update((c) => recipe(c.locations[li]))
        const status = getStatus(l, now)
        return (
          <section className="panel" key={l.id}>
            <h2>{l.name}</h2>
            <p>El sitio dice ahora: <strong>{status.title}. {status.detail}</strong></p>

            <h3>Horario normal</h3>
            <div className="week">
              {WEEK_ORDER.map((day) => <HoursInput key={day} label={cap(DAY_NAMES[day])} value={l.hours[day]} onChange={(v) => edit((x) => { x.hours[day] = v })} />)}
            </div>
            <button type="button" className="btn btn-linea" onClick={() => edit((x) => { x.hours = x.hours.map(() => (x.hours[1] ? { ...x.hours[1] } : null)) })}>Usar el del lunes todos los días</button>

            <h3>Feriados y cambios</h3>
            {l.exceptions.length === 0 && <p>No hay cambios programados.</p>}
            <ul className="exceptions">
              {l.exceptions.map((e, ei) => {
                const set = (values) => edit((x) => Object.assign(x.exceptions[ei], values))
                return (
                  <li key={e.id}>
                    <Field label="Desde" type="date" value={e.from} onChange={(v) => v && set({ from: v, to: v > e.to ? v : e.to })} />
                    <Field label="Hasta" type="date" min={e.from} value={e.to} onChange={(v) => v && set({ to: v < e.from ? e.from : v })} />
                    <Field label="Motivo" placeholder="fin de año" value={e.reason} onChange={(v) => set({ reason: v })} maxLength={40} />
                    <HoursInput label="Abierto" value={e.hours} onChange={(v) => set({ hours: v })} />
                    <IconButton icon="trash" label="Borrar cambio" onClick={() => remove('Cambio de horario borrado', (c) => { c.locations[li].exceptions.splice(ei, 1) })} />
                  </li>
                )
              })}
            </ul>
            <button type="button" className="btn btn-linea" onClick={() => edit((x) => { const { date } = costaRicaNow(); x.exceptions.push({ id: newId(), from: date, to: date, hours: null, reason: '' }) })}><Icon name="plus" />Agregar cambio</button>

            <h3>Contacto y cómo llegar</h3>
            {l.whatsapp && !whatsappUrl(l.whatsapp) && <p className="error">Ese WhatsApp está incompleto: deben ser al menos 8 dígitos.</p>}
            <div className="two">
              <Field label="WhatsApp de la sede" type="tel" value={l.whatsapp} onChange={(v) => edit((x) => { x.whatsapp = v })} hint="Aquí llegan los encargos y las opiniones de esta sede." />
              <Field label="Nombre de la sede" value={l.name} onChange={(v) => edit((x) => { x.name = v })} maxLength={40} />
              <Field label="Dirección" value={l.address} onChange={(v) => edit((x) => { x.address = v })} />
              <Field label="Búsqueda en Google Maps" value={l.mapsQuery} onChange={(v) => edit((x) => { x.mapsQuery = v })} hint="El nombre del lugar o su código, tal como aparece en Google Maps." />
              <Field label="Coordenadas para Waze" value={l.coords} onChange={(v) => edit((x) => { x.coords = v })} hint="Opcional. Por ejemplo: 9.92106,-84.14158" />
            </div>
            <a href={mapsUrl(l)} target="_blank" rel="noreferrer">Probar en Google Maps</a>
            {content.locations.length > 1 && <button type="button" className="link-danger" onClick={() => remove(`Se borró la sede ${l.name}`, (c) => { c.locations.splice(li, 1) })}><Icon name="trash" />Borrar sede</button>}
          </section>
        )
      })}
      <button type="button" className="btn btn-cafe" onClick={() => update((c) => c.locations.push(emptyLocation()))}><Icon name="plus" />Agregar sede</button>
    </>
  )
}
