import { useId, useRef, useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import { prepareImage } from '../data/images.js'

export function Field({ label, hint, as: Tag = 'input', value, onChange, children, ...rest }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} aria-describedby={hint ? `${id}-h` : undefined} {...rest}>{children}</Tag>
      {hint && <small id={`${id}-h`}>{hint}</small>}
    </div>
  )
}

export const Toggle = ({ label, checked, onChange }) => (
  <label className="toggle"><input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} /><i />{label}</label>
)

export const IconButton = ({ icon, label, ...rest }) => (
  <button type="button" className="icon-btn" aria-label={label} title={label} {...rest}><Icon name={icon} /></button>
)

/** Botón y zona para soltar fotos. Entrega las imágenes ya reducidas, una por una. */
export function PhotoDrop({ multiple = false, onPhoto, children = 'Subir foto' }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)

  const take = async (files) => {
    const list = [...files].slice(0, multiple ? undefined : 1)
    if (!list.length) return
    setBusy(true)
    setError('')
    for (const file of list) {
      try {
        onPhoto(await prepareImage(file), file)
      } catch (e) {
        setError(e.message)
      }
    }
    setBusy(false)
  }
  return (
    <div
      className={`drop ${over ? 'is-over' : ''}`}
      onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true) } }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); take(e.dataTransfer.files) } setOver(false) }}
    >
      <button type="button" className="btn btn-linea" disabled={busy} onClick={() => input.current.click()}>
        <Icon name="photo" />{busy ? 'Preparando…' : children}
      </button>
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden aria-label={typeof children === 'string' ? children : 'Subir foto'} onChange={(e) => { take(e.target.files); e.target.value = '' }} />
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}

export const PhotoField = ({ src, onChange, label }) => (
  <div className="photo-field">
    <div className="photo-field-view hogaza">{src ? <img src={src} alt="" /> : <Icon name="photo" />}</div>
    <PhotoDrop onPhoto={onChange}>{src ? 'Cambiar foto' : label ?? 'Subir foto'}</PhotoDrop>
  </div>
)

export function move(list, index, step) {
  const to = index + step
  if (to < 0 || to >= list.length) return
  list.splice(to, 0, ...list.splice(index, 1))
}
