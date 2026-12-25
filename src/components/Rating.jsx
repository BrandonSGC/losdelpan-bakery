import './rating.css'

const LEVELS = [1, 2, 3, 4, 5]
export const RATING_LABELS = ['', 'Puede mejorar', 'Regular', 'Bueno', 'Muy bueno', 'Buenísimo']

/** Calificación con el pan del logo en vez de estrellas. */
export const Rating = ({ value }) => (
  <span className="rating" role="img" aria-label={`${value} de 5 panes`}>
    {LEVELS.map((n) => <i key={n} className={`pan ${n <= value ? 'is-on' : ''}`} />)}
  </span>
)

export const RatingInput = ({ value, onChange, name = 'rating' }) => (
  <fieldset className="rating-input">
    <legend>¿Cuántos panes nos das?</legend>
    <div>
      {LEVELS.map((n) => (
        <label key={n} className={n <= value ? 'is-on' : ''}>
          <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} required />
          <i className="pan" /><span className="sr-only">{n}: {RATING_LABELS[n]}</span>
        </label>
      ))}
      <output aria-hidden="true">{RATING_LABELS[value]}</output>
    </div>
  </fieldset>
)
