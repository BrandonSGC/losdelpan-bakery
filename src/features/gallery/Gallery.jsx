import { useRef, useState } from 'react'
import { SectionTitle } from '../../components/SectionTitle.jsx'
import { useContent } from '../../state/content-context.js'
import { Mosaic } from './Mosaic.jsx'
import { withTransition } from './viewTransition.js'

const LIMIT = 10
const MOBILE_LIMIT = 6

/** Toda la galería vive en la portada: empieza con unas pocas piezas y se abre completa ahí mismo. */
export function Gallery() {
  const { gallery, galleryTags } = useContent().content
  const [tag, setTag] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const root = useRef(null)
  const visible = gallery.filter((i) => i.visible)
  if (!visible.length) return null

  const tags = galleryTags.filter((t) => visible.some((i) => i.tag === t))
  const items = tag ? visible.filter((i) => i.tag === tag) : visible
  const limited = !tag && !expanded

  // Al filtrar o abrir, cada foto viaja a su nuevo lugar.
  const sort = (change) => {
    root.current.classList.add('is-sorting')
    return withTransition(change).then(() => root.current?.classList.remove('is-sorting'))
  }
  const toggle = () => sort(() => {
    // Al cerrarla se vuelve al inicio de la galería, para no quedar perdido más abajo.
    if (expanded) root.current.scrollIntoView({ behavior: 'instant' })
    setExpanded(!expanded)
  })

  return (
    <section className="section section-line" id="galeria" ref={root}>
      <div className="wrap">
        <SectionTitle title="Galería">Harina, horno y muchas manos.</SectionTitle>
        <div className="pills gallery-filters" role="group" aria-label="Filtrar fotos">
          <button type="button" aria-pressed={tag === null} onClick={() => sort(() => setTag(null))}>Todo</button>
          {tags.map((t) => <button type="button" key={t} aria-pressed={tag === t} onClick={() => sort(() => setTag(t))}>{t}</button>)}
        </div>
        <Mosaic items={items} limit={limited ? LIMIT : Infinity} mobileLimit={limited ? MOBILE_LIMIT : Infinity} />
        {!tag && visible.length > MOBILE_LIMIT && (
          <div className={`section-more ${visible.length <= LIMIT ? 'only-mobile' : ''}`}>
            <button type="button" className="btn btn-cafe" aria-expanded={expanded} onClick={toggle}>{expanded ? 'Ver menos fotos' : 'Ver toda la galería'}</button>
          </div>
        )}
      </div>
    </section>
  )
}
