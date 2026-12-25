import { useContent } from '../../state/content-context.js'
import './story.css'

export function Story() {
  const { story } = useContent().content
  return (
    <section className="story" id="historia">
      <div className="wrap story-grid">
        <div className="story-text">
          <h2 className="mano">{story.heading}</h2>
          {story.text.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {story.photo.src && <img className="story-photo" src={story.photo.src} alt={story.photo.alt} loading="lazy" />}
      </div>
    </section>
  )
}
