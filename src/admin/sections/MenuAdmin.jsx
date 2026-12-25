import { useState } from 'react'
import { Icon } from '../../components/Icon.jsx'
import { formatPrice } from '../../content/links.js'
import { KINDS, emptyProduct, isSamplePhoto, newId } from '../../content/model.js'
import { useContent } from '../../state/content-context.js'
import { Editor } from '../Editor.jsx'
import { Field, IconButton, PhotoField, Toggle } from '../fields.jsx'
import { useRemove } from '../undo.jsx'

export function MenuAdmin() {
  const { content, update } = useContent()
  const remove = useRemove()
  const [editing, setEditing] = useState(null)
  const [open, setOpen] = useState(null)
  const { categories, products, orders } = content
  const product = products.find((p) => p.id === editing)

  const set = (id, key) => (value) => update((c) => { c.products.find((p) => p.id === id)[key] = value })
  const add = (categoryId) => {
    const fresh = emptyProduct(categoryId)
    update((c) => c.products.push(fresh))
    setEditing(fresh.id)
  }
  // Mueve dentro de su categoría, saltando los productos de otras.
  const shift = (id, step) => update((c) => {
    const from = c.products.findIndex((p) => p.id === id)
    let to = from + step
    while (c.products[to] && c.products[to].categoryId !== c.products[from].categoryId) to += step
    if (c.products[to]) [c.products[from], c.products[to]] = [c.products[to], c.products[from]]
  })
  const close = () => {
    // Un producto que quedó sin nombre ni foto nunca se llegó a crear.
    if (product && !product.name.trim() && !product.image) update((c) => { c.products = c.products.filter((p) => p.id !== product.id) })
    setEditing(null)
  }

  return (
    <>
      <h1>Menú</h1>
      <p>Cada sección es una pestaña de la lista de precios. Los productos con foto pueden salir además en la vitrina de fotos.</p>
      {categories.map((category, ci) => {
        const items = products.filter((p) => p.categoryId === category.id)
        return (
          <section className="panel" key={category.id}>
            <div className="category-head">
              <Field label="Sección" value={category.name} onChange={(v) => update((c) => { c.categories[ci].name = v })} />
              <IconButton icon="up" label="Subir sección" disabled={ci === 0} onClick={() => update((c) => { c.categories.splice(ci - 1, 0, ...c.categories.splice(ci, 1)) })} />
              <IconButton icon="down" label="Bajar sección" disabled={ci === categories.length - 1} onClick={() => update((c) => { c.categories.splice(ci + 1, 0, ...c.categories.splice(ci, 1)) })} />
              <IconButton icon="trash" label={items.length ? 'Para borrar la sección, primero vacíala' : 'Borrar sección'} disabled={items.length > 0} onClick={() => remove('Sección borrada', (c) => { c.categories.splice(ci, 1) })} />
            </div>
            <button type="button" className="btn btn-linea" aria-expanded={open === category.id} onClick={() => setOpen(open === category.id ? null : category.id)}>
              {open === category.id ? 'Ocultar productos' : `Ver productos (${items.length})`}
            </button>
            {open === category.id && <ul className="item-list">
              {items.map((p, i) => (
                <li key={p.id} className={p.visible ? '' : 'is-hidden'}>
                  <button type="button" className="item-main" onClick={() => setEditing(p.id)}>
                    <span className="item-thumb hogaza">{p.image ? <img src={p.image} alt="" /> : <Icon name="photo" />}</span>
                    <span><strong>{p.name || 'Sin nombre'}</strong><small>{[p.price != null ? formatPrice(p.price) : 'Sin precio', p.featured && p.image && 'En la vitrina', isSamplePhoto(p.image) && 'Foto de muestra', !p.visible && 'Oculto'].filter(Boolean).join(', ')}</small></span>
                  </button>
                  <IconButton icon="up" label={`Subir ${p.name}`} disabled={i === 0} onClick={() => shift(p.id, -1)} />
                  <IconButton icon="down" label={`Bajar ${p.name}`} disabled={i === items.length - 1} onClick={() => shift(p.id, 1)} />
                </li>
              ))}
            </ul>}
            {open === category.id && <button type="button" className="btn btn-linea" onClick={() => add(category.id)}><Icon name="plus" />Agregar producto</button>}
          </section>
        )
      })}
      <button type="button" className="btn btn-cafe" onClick={() => update((c) => c.categories.push({ id: newId(), name: 'Nueva sección' }))}><Icon name="plus" />Agregar sección</button>

      <section className="panel">
        <h2>Encargos</h2>
        <Field label="Condiciones" as="textarea" rows={3} value={orders.note} onChange={(v) => update((c) => { c.orders.note = v })} maxLength={240} hint="Sale debajo de la lista de precios, junto al WhatsApp de cada sede." />
      </section>

      {product && (
        <Editor title={product.name || 'Producto nuevo'} onClose={close}>
          <PhotoField src={product.image} onChange={set(product.id, 'image')} />
          <Field label="Nombre" value={product.name} onChange={set(product.id, 'name')} maxLength={80} />
          <Field label="Descripción" as="textarea" rows={3} value={product.description} onChange={set(product.id, 'description')} maxLength={240} />
          <Field label="Precio en colones" inputMode="numeric" hint="Sin precio, sale en la vitrina de fotos pero no en la lista de precios." value={product.price ?? ''} onChange={(v) => { const digits = v.replace(/\D/g, '').slice(0, 7); set(product.id, 'price')(digits ? Number(digits) : null) }} />
          <Field label="Tipo" as="select" value={product.kind} onChange={set(product.id, 'kind')} hint="Es el filtro de la vitrina. También separa dulce y salado en la lista, cuando toda la sección tiene tipo.">
            <option value="">Sin tipo</option>
            {KINDS.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
          </Field>
          <Field label="Sección" as="select" value={product.categoryId} onChange={set(product.id, 'categoryId')}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Field>
          <div className="toggles">
            <Toggle label="Visible en el sitio" checked={product.visible} onChange={set(product.id, 'visible')} />
            <Toggle label="Mostrar en la vitrina de fotos" checked={product.featured} onChange={set(product.id, 'featured')} />
          </div>
          <button type="button" className="link-danger" onClick={() => { setEditing(null); remove(`Se borró ${product.name || 'el producto'}`, (c) => { c.products = c.products.filter((p) => p.id !== product.id) }) }}><Icon name="trash" />Borrar producto</button>
        </Editor>
      )}
    </>
  )
}
