import { useState } from 'react'
import { Icon } from '../../components/Icon.jsx'
import { isSamplePhoto, newId } from '../../content/model.js'
import { useContent } from '../../state/content-context.js'
import '../../features/gallery/gallery.css'
import { arrange } from '../../features/gallery/layout.js'
import { Editor } from '../Editor.jsx'
import { Field, IconButton, PhotoDrop, PhotoField, Toggle, move } from '../fields.jsx'
import { useRemove } from '../undo.jsx'

const SIZES = [['normal', 'Normal'], ['wide', 'Ancha'], ['tall', 'Alta'], ['pano', 'Panorámica'], ['large', 'Grande']]
const COLORS = [['terracota', 'Terracota'], ['ocre-oscuro', 'Ocre'], ['oliva', 'Oliva'], ['cafe', 'Café'], ['barro', 'Barro']]

export function GalleryAdmin() {
  const { content, update } = useContent()
  const remove = useRemove()
  const [editing, setEditing] = useState(null)
  const [dragging, setDragging] = useState(null)
  const { gallery, galleryTags } = content
  const small = arrange(gallery, 2)
  const big = arrange(gallery, 4)
  const index = gallery.findIndex((g) => g.id === editing)
  const item = gallery[index]
  const set = (key) => (value) => update((c) => { c.gallery.find((g) => g.id === editing)[key] = value })

  // Lo nuevo entra de primero: es lo que más interesa mostrar.
  const addPhoto = (src) => update((c) => c.gallery.unshift({ id: newId(), type: 'photo', src, caption: '', tag: '', size: 'normal', visible: true }))
  const addPhrase = () => {
    const id = newId()
    update((c) => c.gallery.unshift({ id, type: 'phrase', text: 'recién horneado', color: 'terracota', tag: '', size: 'normal', visible: true }))
    setEditing(id)
  }
  const dropOn = (targetId) => {
    if (!dragging || dragging === targetId) return
    update((c) => {
      const from = c.gallery.findIndex((g) => g.id === dragging)
      const to = c.gallery.findIndex((g) => g.id === targetId)
      c.gallery.splice(to, 0, ...c.gallery.splice(from, 1))
    })
  }

  return (
    <>
      <h1>Galería</h1>
      <p>Así se acomoda en el sitio. Toca una pieza para editarla, o arrástrala para cambiar el orden. Las diez primeras salen también en la portada (seis en celular).</p>
      <div className="btn-row">
        <PhotoDrop multiple onPhoto={addPhoto}>Subir fotos</PhotoDrop>
        <button type="button" className="btn btn-linea" onClick={addPhrase}><Icon name="plus" />Agregar frase</button>
      </div>
      <div className="mosaic-box">
        <ul className="mosaic mosaic-admin">
          {gallery.map((g, i) => (
            <li
              key={g.id} style={{ '--small': small[i], '--big': big[i] }} className={`tile ${g.visible ? '' : 'is-hidden'} ${dragging === g.id ? 'is-dragging' : ''}`}
              draggable onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', g.id); setDragging(g.id) }} onDragEnd={() => setDragging(null)}
              onDragOver={(e) => dragging && e.preventDefault()} onDrop={(e) => { e.preventDefault(); dropOn(g.id) }}
            >
              <button type="button" onClick={() => setEditing(g.id)} aria-label={`Editar ${g.type === 'photo' ? 'foto' : 'frase'} ${i + 1}: ${g.caption || g.text || 'sin descripción'}`}>
                {g.type === 'photo' ? <img src={g.src} alt="" draggable="false" /> : <span className="tile-phrase mano" style={{ background: `var(--${g.color})` }}>{g.text}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <TagsEditor tags={galleryTags} />

      {item && (
        <Editor title={item.type === 'photo' ? 'Foto' : 'Frase'} onClose={() => setEditing(null)}>
          {item.type === 'photo' ? (
            <>
              <PhotoField src={item.src} onChange={set('src')} />
              {isSamplePhoto(item.src) && <p>Es una foto de muestra. Cámbiala por una de la panadería antes de publicar.</p>}
              <Field label="Descripción" hint="Se lee al ampliar la foto, y la usan los lectores de pantalla." value={item.caption} onChange={set('caption')} maxLength={120} />
            </>
          ) : (
            <>
              <Field label="Frase" value={item.text} onChange={set('text')} maxLength={60} />
              <Field label="Color" as="select" value={item.color} onChange={set('color')}>{COLORS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</Field>
            </>
          )}
          <Field label="Tamaño" hint="Si queda un hueco, la foto de al lado se estira para llenarlo." as="select" value={item.size} onChange={set('size')}>{SIZES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</Field>
          <Field label="Etiqueta" as="select" value={item.tag} onChange={set('tag')}>
            <option value="">Sin etiqueta</option>
            {galleryTags.map((t) => <option key={t} value={t}>{t}</option>)}
          </Field>
          <Toggle label="Visible en el sitio" checked={item.visible} onChange={set('visible')} />
          <div className="btn-row">
            <button type="button" className="btn btn-linea" disabled={index === 0} onClick={() => update((c) => move(c.gallery, index, -1))}><Icon name="prev" />Mover antes</button>
            <button type="button" className="btn btn-linea" disabled={index === gallery.length - 1} onClick={() => update((c) => move(c.gallery, index, 1))}>Mover después<Icon name="next" /></button>
          </div>
          <button type="button" className="link-danger" onClick={() => { setEditing(null); remove(item.type === 'photo' ? 'Foto borrada' : 'Frase borrada', (c) => { c.gallery = c.gallery.filter((g) => g.id !== item.id) }) }}><Icon name="trash" />Borrar</button>
        </Editor>
      )}
    </>
  )
}

function TagsEditor({ tags }) {
  const { update } = useContent()
  const remove = useRemove()
  const [name, setName] = useState('')
  const clean = name.trim()
  const add = (e) => {
    e.preventDefault()
    if (clean && !tags.includes(clean)) update((c) => c.galleryTags.push(clean))
    setName('')
  }
  return (
    <section className="panel">
      <h2>Etiquetas</h2>
      <p>Son los filtros de la página de galería.</p>
      <ul className="chips">
        {tags.map((t) => (
          <li key={t}>{t}<IconButton icon="close" label={`Borrar etiqueta ${t}`} onClick={() => remove(`Se borró la etiqueta ${t}`, (c) => { c.galleryTags = c.galleryTags.filter((x) => x !== t); c.gallery.forEach((g) => { if (g.tag === t) g.tag = '' }) })} /></li>
        ))}
      </ul>
      <form className="inline-form" onSubmit={add}>
        <Field label="Nueva etiqueta" value={name} onChange={setName} maxLength={24} />
        <button className="btn btn-linea" disabled={!clean}>Agregar</button>
      </form>
    </section>
  )
}
