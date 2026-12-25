import { Logo } from '../../components/Logo.jsx'
import { useContent } from '../../state/content-context.js'
import './story.css'

export function Story() {
  const { story } = useContent().content
  return (
    <section className="story" id="historia">
      <div className="wrap story-sheet story-grid">
        <div className="story-text">
          <h2>{story.heading}</h2>
          {story.text.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="story-arch"><Logo /></div>
      </div>
    </section>
  )
}
