import { useContent } from '../../state/content-context.js'
import { Field, PhotoField } from '../fields.jsx'

export function TextsAdmin() {
  const { content, update } = useContent()
  const { hero, story, social } = content
  const set = (section, key) => (value) => update((c) => { c[section][key] = value })

  return (
    <>
      <h1>Textos y portada</h1>
      <section className="panel">
        <h2>Portada</h2>
        <Field label="Eslogan" as="textarea" rows={2} value={hero.title} onChange={set('hero', 'title')} maxLength={90} />
        <Field label="Texto" as="textarea" rows={2} value={hero.text} onChange={set('hero', 'text')} maxLength={180} />
        <Field label="Firma" hint="Sale con letra manuscrita." value={hero.signature} onChange={set('hero', 'signature')} maxLength={80} />
        <PhotoField src={hero.photo.src} onChange={(src) => update((c) => { c.hero.photo.src = src })} />
        <Field label="Qué se ve en la foto" value={hero.photo.alt} onChange={(alt) => update((c) => { c.hero.photo.alt = alt })} />
      </section>
      <section className="panel">
        <h2>Nuestra historia</h2>
        <Field label="Título" value={story.heading} onChange={set('story', 'heading')} maxLength={40} />
        <Field label="Texto" as="textarea" rows={7} value={story.text} onChange={set('story', 'text')} hint="Deja una línea en blanco para separar párrafos." />
        <Field label="Frase del pie de página" value={story.closing} onChange={set('story', 'closing')} maxLength={50} />
        <PhotoField src={story.photo.src} onChange={(src) => update((c) => { c.story.photo.src = src })} />
        <Field label="Qué se ve en la foto" value={story.photo.alt} onChange={(alt) => update((c) => { c.story.photo.alt = alt })} />
      </section>
      <section className="panel">
        <h2>Redes</h2>
        {[['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']].map(([key, label]) => (
          <Field key={key} label={label} type="url" placeholder="https://" value={social[key]} onChange={set('social', key)} />
        ))}
      </section>
    </>
  )
}
