import { useEffect, useLayoutEffect, useRef } from 'react'
import { Icon } from '../../components/Icon.jsx'

export function Lightbox({ photos, openId, onChange, onClose }) {
  const dialog = useRef(null)
  const strip = useRef(null)
  const startX = useRef(null)
  const index = Math.max(0, photos.findIndex((p) => p.id === openId))
  const photo = photos[index]
  const go = (step) => onChange(photos[(index + step + photos.length) % photos.length].id)

  // Con useLayoutEffect se abre antes de que el navegador tome la imagen de la transición.
  useLayoutEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])
  useEffect(() => {
    strip.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Galería"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
    >
      <div className="lightbox-bar">
        <p aria-live="polite">{photo.caption} <span>{index + 1} de {photos.length}</span></p>
        <button type="button" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
      </div>
      <div
        className="lightbox-stage"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onPointerDown={(e) => { startX.current = e.clientX }}
        onPointerUp={(e) => {
          const moved = e.clientX - (startX.current ?? e.clientX)
          startX.current = null
          if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1)
        }}
      >
        <img src={photo.src} alt={photo.caption || ''} draggable="false" />
        {photos.length > 1 && <>
          <button type="button" className="lightbox-prev" onClick={() => go(-1)} aria-label="Foto anterior"><Icon name="prev" /></button>
          <button type="button" className="lightbox-next" onClick={() => go(1)} aria-label="Foto siguiente"><Icon name="next" /></button>
        </>}
      </div>
      <div className="lightbox-strip" ref={strip}>
        {photos.map((p, i) => (
          <button type="button" key={p.id} aria-label={`Ver foto ${i + 1}`} aria-current={i === index} onClick={() => onChange(p.id)}>
            <img src={p.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </dialog>
  )
}
