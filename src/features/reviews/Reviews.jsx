import { useState } from 'react'
import { ContactLink } from '../../components/ContactLink.jsx'
import { Rating, RatingInput } from '../../components/Rating.jsx'
import { newId } from '../../content/model.js'
import { costaRicaNow, formatDate } from '../../content/schedule.js'
import { repository } from '../../data/repository.js'
import { useContent } from '../../state/content-context.js'
import './reviews.css'

const EMPTY = { name: '', text: '', rating: 0, locationId: '' }

export function Reviews() {
  const { reviews, locations } = useContent().content
  const [showAll, setShowAll] = useState(false)
  const placeName = (id) => locations.find((l) => l.id === id)?.name
  const shown = showAll ? reviews : reviews.slice(0, 6)
  return (
    <section className="section reviews" id="opiniones">
      <div className="wrap reviews-grid">
        <div>
          <h2>{reviews.length ? 'Lo que dicen de nuestro pan' : 'Cuéntanos qué tal el pan'}</h2>
          {reviews.length === 0 && (
            <p className="reviews-empty">Todavía no hay opiniones publicadas aquí. La primera puede ser la tuya: ¿qué te llevaste y cómo estuvo?</p>
          )}
          <ul className="reviews-list">
            {shown.map((r) => (
              <li key={r.id}>
                <Rating value={r.rating} />
                <blockquote>{r.text}</blockquote>
                <p><strong>{r.name}</strong>{placeName(r.locationId) && `, ${placeName(r.locationId)}`}<br /><small>{formatDate(r.date)} de {r.date.slice(0, 4)}</small></p>
              </li>
            ))}
          </ul>
          {reviews.length > 6 && !showAll && <button type="button" className="btn btn-linea" onClick={() => setShowAll(true)}>Ver las {reviews.length} opiniones</button>}
        </div>
        <ReviewForm />
      </div>
    </section>
  )
}

function ReviewForm() {
  const { locations } = useContent().content
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(null)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (event) => {
    event.preventDefault()
    const review = { ...form, id: newId(), name: form.name.trim(), text: form.text.trim(), date: costaRicaNow().date }
    // Si el navegador no deja guardar, el envío por mensaje sigue funcionando.
    await repository.submitReview(review).catch(() => {})
    setSent(review)
  }

  if (sent) {
    const place = locations.find((l) => l.id === sent.locationId)?.name
    return (
      <div className="review-form" role="status">
        <h3>Falta un paso, {sent.name}</h3>
        <p>Envíanos tu opinión por mensaje. La leemos y la publicamos aquí.</p>
        <blockquote>{sent.text}</blockquote>
        <ContactLink locationId={sent.locationId} message={`Opinión para la página (${sent.rating} de 5 panes)\nNombre: ${sent.name}${place ? `\nSede: ${place}` : ''}\n\n${sent.text}`} />
        <button type="button" className="btn btn-linea" onClick={() => { setSent(null); setForm(sent) }}>Editar mi opinión</button>
      </div>
    )
  }

  return (
    <form className="review-form" onSubmit={submit}>
      <h3>Deja tu opinión</h3>
      <RatingInput value={form.rating} onChange={(rating) => setForm({ ...form, rating })} />
      <label>Tu nombre
        <input value={form.name} onChange={set('name')} required maxLength={60} autoComplete="given-name" pattern=".*\S.*" title="Escribe tu nombre" />
      </label>
      <label>¿Cuál sede visitaste?
        <select value={form.locationId} onChange={set('locationId')}>
          <option value="">Prefiero no decir</option>
          {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </label>
      <label>Tu comentario
        <textarea value={form.text} onChange={set('text')} required minLength={5} maxLength={600} rows={5} />
      </label>
      <button className="btn btn-cafe">Continuar</button>
      <p className="review-note">Tu nombre y comentario se publicarán en esta página.</p>
    </form>
  )
}
