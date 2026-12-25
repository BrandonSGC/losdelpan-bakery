import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSamplePhoto, normalizeContent } from '../../content/model.js'
import { getStatus } from '../../content/schedule.js'
import { repository } from '../../data/repository.js'
import { useContent } from '../../state/content-context.js'
import { useNow } from '../../state/useNow.js'

export function AdminHome() {
  const { content } = useContent()
  const now = useNow()
  const [inbox, setInbox] = useState(0)
  useEffect(() => { repository.listInbox().then((list) => setInbox(list.length), () => {}) }, [])

  const samples = [content.hero.photo.src, ...content.products.map((p) => p.image), ...content.gallery.map((g) => g.src)].filter(isSamplePhoto).length
  const missing = content.locations.filter((l) => !l.whatsapp).map((l) => l.name)

  const rows = [
    ['menu', 'Menú', `${content.products.filter((p) => p.visible).length} productos visibles, ${content.products.filter((p) => p.price == null).length} sin precio`],
    ['galeria', 'Galería', `${content.gallery.filter((g) => g.type === 'photo').length} fotos`],
    ['horarios', 'Sedes y horarios', content.locations.map((l) => `${l.name}: ${getStatus(l, now).title.toLowerCase()}`).join('. ') + (missing.length ? `. Falta el WhatsApp de ${missing.join(' y ')}` : '')],
    ['opiniones', 'Opiniones', `${content.reviews.length} publicadas, ${inbox} por revisar`],
    ['textos', 'Textos y portada', `${content.hero.title}`],
  ]
  return (
    <>
      <h1>¿Qué quieres cambiar hoy?</h1>
      <ul className="admin-rows">
        {rows.map(([to, label, detail]) => (
          <li key={to}><Link to={`/admin/${to}`}><strong>{label}</strong><span>{detail}</span></Link></li>
        ))}
      </ul>
      {samples > 0 && <p>Quedan {samples} fotos de muestra por cambiar por fotos de la panadería.</p>}
      <Publish />
    </>
  )
}

function Publish() {
  const { content, hasDraft, draftIsBehind, discard, replace, saveState } = useContent()
  const [state, setState] = useState({ step: 'idle' })
  const input = useRef(null)

  const publish = async () => {
    setState({ step: 'busy' })
    try {
      const result = await repository.publish(content)
      if (result.mode === 'file') {
        const url = URL.createObjectURL(result.file)
        Object.assign(document.createElement('a'), { href: url, download: 'losdelpan-contenido.json' }).click()
        setTimeout(() => URL.revokeObjectURL(url), 10_000)
      }
      setState({ step: result.mode })
    } catch (e) {
      setState({ step: 'error', message: e.message })
    }
  }

  const load = async (file) => {
    try {
      const data = JSON.parse(await file.text())
      if (data?.version !== 1 || !Array.isArray(data.products)) throw new Error()
      replace(normalizeContent(data))
      setState({ step: 'loaded' })
    } catch {
      setState({ step: 'error', message: 'Ese archivo no es una copia de este sitio.' })
    }
  }

  return (
    <section className="panel publish">
      <h2>Publicar</h2>
      <p>
        {hasDraft
          ? 'Tienes cambios en borrador. Solo se ven en este navegador hasta que los publiques.'
          : import.meta.env.DEV
            ? 'No hay cambios pendientes. Si acabas de publicar, sube content/site.json y public/uploads al repositorio para que lo vea el público.'
            : 'El sitio está al día: no hay cambios pendientes en este navegador.'}
      </p>
      {draftIsBehind && <p className="error">El sitio se publicó de nuevo después de que empezaste este borrador. Si publicas, tu versión reemplaza la otra.</p>}
      <div className="btn-row">
        <button type="button" className="btn btn-cafe" disabled={!hasDraft || state.step === 'busy' || saveState === 'saving'} onClick={publish}>
          {import.meta.env.DEV ? 'Publicar en el proyecto' : 'Descargar para publicar'}
        </button>
        <button type="button" className="btn btn-linea" onClick={() => input.current.click()}>Cargar un archivo</button>
        {hasDraft && state.step !== 'confirm' && <button type="button" className="btn btn-linea" onClick={() => setState({ step: 'confirm' })}>Descartar borrador</button>}
        <input ref={input} type="file" accept="application/json,.json" hidden aria-label="Cargar un archivo" onChange={(e) => { if (e.target.files[0]) load(e.target.files[0]); e.target.value = '' }} />
      </div>
      <div role="status">
        {state.step === 'confirm' && (
          <div className="confirm">
            <p>Se pierden todos los cambios sin publicar, incluidas las fotos nuevas.</p>
            <div className="btn-row">
              <button type="button" className="btn btn-cafe" onClick={async () => { await discard(); setState({ step: 'idle' }) }}>Sí, descartar</button>
              <button type="button" className="btn btn-linea" onClick={() => setState({ step: 'idle' })}>Conservar</button>
            </div>
          </div>
        )}
        {state.step === 'file' && <p>Se descargó losdelpan-contenido.json. En el proyecto, ejecuta <code>npm run publicar -- ruta/al/archivo</code> y sube los cambios.</p>}
        {state.step === 'loaded' && <p>Archivo cargado como borrador.</p>}
        {state.step === 'error' && <p className="error">{state.message}</p>}
      </div>
    </section>
  )
}
