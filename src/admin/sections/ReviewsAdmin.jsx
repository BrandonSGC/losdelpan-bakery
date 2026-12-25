import { useCallback, useEffect, useState } from 'react'
import { Icon } from '../../components/Icon.jsx'
import { Rating, RatingInput } from '../../components/Rating.jsx'
import { newId } from '../../content/model.js'
import { costaRicaNow, formatDate } from '../../content/schedule.js'
import { repository } from '../../data/repository.js'
import { useContent } from '../../state/content-context.js'
import { Field } from '../fields.jsx'
import { useRemove } from '../undo.jsx'

const EMPTY = { name: '', text: '', rating: 0, locationId: '' }

export function ReviewsAdmin() {
  const { content, update } = useContent()
  const remove = useRemove()
  const [inbox, setInbox] = useState([])
  const [form, setForm] = useState(EMPTY)

  const refresh = useCallback(() => repository.listInbox().then(setInbox, () => {}), [])
  useEffect(() => {
    refresh()
    return repository.subscribe((topic) => topic === 'inbox' && refresh())
  }, [refresh])

  const publish = (review) => update((c) => c.reviews.unshift(review))
  const resolve = async (review, approved) => {
    if (approved) publish(review)
    await repository.removeFromInbox(review.id)
    refresh()
  }
  const add = (e) => {
    e.preventDefault()
    publish({ ...form, id: newId(), name: form.name.trim(), text: form.text.trim(), date: costaRicaNow().date })
    setForm(EMPTY)
  }
  const place = (id) => content.locations.find((l) => l.id === id)?.name
  const card = (r, actions) => (
    <li key={r.id}>
      <Rating value={r.rating} />
      <blockquote>{r.text}</blockquote>
      <small>{[r.name, place(r.locationId), formatDate(r.date)].filter(Boolean).join(', ')}</small>
      <div className="btn-row">{actions}</div>
    </li>
  )

  return (
    <>
      <h1>Opiniones</h1>
      <section className="panel">
        <h2>Agregar una opinión recibida</h2>
        <p>Copia aquí las que lleguen por WhatsApp o Instagram, con las palabras de la persona.</p>
        <form className="stack" onSubmit={add}>
          <RatingInput name="admin-rating" value={form.rating} onChange={(rating) => setForm({ ...form, rating })} />
          <div className="two">
            <Field label="Nombre" required value={form.name} onChange={(name) => setForm({ ...form, name })} maxLength={60} pattern=".*\S.*" />
            <Field label="Sede" as="select" value={form.locationId} onChange={(locationId) => setForm({ ...form, locationId })}>
              <option value="">Sin indicar</option>
              {content.locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </Field>
          </div>
          <Field label="Comentario" as="textarea" rows={4} required value={form.text} onChange={(text) => setForm({ ...form, text })} maxLength={600} />
          <button className="btn btn-cafe">Agregar al sitio</button>
        </form>
      </section>
      <section className="panel">
        <h2>Por revisar</h2>
        {inbox.length === 0 && <p>Nada por revisar. Mientras no haya servidor, aquí solo aparecen las opiniones escritas en este mismo navegador; las demás llegan por mensaje.</p>}
        <ul className="review-cards">
          {inbox.map((r) => card(r, <>
            <button type="button" className="btn btn-cafe" onClick={() => resolve(r, true)}><Icon name="check" />Agregar al sitio</button>
            <button type="button" className="btn btn-linea" onClick={() => resolve(r, false)}>Descartar</button>
          </>))}
        </ul>
      </section>
      <section className="panel">
        <h2>En el sitio</h2>
        {content.reviews.length === 0 && <p>Todavía no hay opiniones en el sitio.</p>}
        <ul className="review-cards">
          {content.reviews.map((r) => card(r, <button type="button" className="link-danger" onClick={() => remove('Opinión borrada', (c) => { c.reviews = c.reviews.filter((x) => x.id !== r.id) })}><Icon name="trash" />Borrar</button>))}
        </ul>
      </section>
    </>
  )
}
