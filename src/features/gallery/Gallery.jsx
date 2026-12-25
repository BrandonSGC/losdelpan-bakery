import { useRef, useState } from 'react'
import { SectionTitle } from '../../components/SectionTitle.jsx'
import { useContent } from '../../state/content-context.js'
import { Mosaic } from './Mosaic.jsx'
import { withTransition } from './viewTransition.js'

export function Gallery() {
  const { gallery, galleryTags } = useContent().content
  const [tag, setTag] = useState(null)
  const root = useRef(null)
  const visible = gallery.filter((i) => i.visible)
  const tags = galleryTags.filter((t) => visible.some((i) => i.tag === t))

  // Al filtrar, cada foto viaja a su nuevo lugar.
  const filter = (next) => {
    root.current.classList.add('is-sorting')
    withTransition(() => setTag(next)).then(() => root.current?.classList.remove('is-sorting'))
  }

  return (
    <section className="gallery-page" ref={root}>
      <div className="wrap">
        <SectionTitle as="h1" title="Galería" />
        <div className="pills gallery-filters" role="group" aria-label="Filtrar fotos">
          <button type="button" aria-pressed={tag === null} onClick={() => filter(null)}>Todo</button>
          {tags.map((t) => <button type="button" key={t} aria-pressed={tag === t} onClick={() => filter(t)}>{t}</button>)}
        </div>
        <Mosaic eager={5} items={tag ? visible.filter((i) => i.tag === tag) : visible} />
      </div>
    </section>
  )
}
