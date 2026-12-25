import { ContactLink } from '../components/ContactLink.jsx'
import { Logo } from '../components/Logo.jsx'
import { PhoneLink } from '../components/PhoneLink.jsx'
import { SocialLinks } from '../components/SocialLinks.jsx'
import { whatsappUrl } from '../content/links.js'
import { groupHours } from '../content/schedule.js'
import { useContent } from '../state/content-context.js'

export function Footer() {
  const { social, locations, story } = useContent().content

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          {story.closing && <p className="mano">{story.closing}</p>}
        </div>
        <div className="footer-contact">
          <h2>Contacto</h2>
          <div className="footer-places">
            {locations.map((l) => (
              <div key={l.id}>
                <h3>{l.name}</h3>
                <p>{l.address}</p>
                {l.phone && <p>Teléfono: <PhoneLink number={l.phone} /></p>}
                {groupHours(l.hours).map((g) => <p key={g.days}>{g.days}: {g.text}</p>)}
              </div>
            ))}
          </div>
          <div className="footer-reach">
            <ContactLink className="btn btn-crema" label={whatsappUrl(social.whatsapp) ? 'Escríbenos por WhatsApp' : 'Escríbenos por Instagram'} message="Hola, tengo una consulta." />
            <SocialLinks className="footer-social" />
          </div>
        </div>
      </div>
    </footer>
  )
}
