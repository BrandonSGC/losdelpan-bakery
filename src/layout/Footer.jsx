import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon.jsx'
import { Logo } from '../components/Logo.jsx'
import { safeUrl, whatsappUrl } from '../content/links.js'
import { groupHours } from '../content/schedule.js'
import { useContent } from '../state/content-context.js'
import { NAV } from './Header.jsx'

export function Footer() {
  const { social, locations, story } = useContent().content
  const links = [
    ['instagram', 'Instagram', safeUrl(social.instagram)],
    ['tiktok', 'TikTok', safeUrl(social.tiktok)],
    ['facebook', 'Facebook', safeUrl(social.facebook)],
  ].filter(([, , url]) => url)

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          {story.closing && <p className="mano">{story.closing}</p>}
        </div>
        <nav className="footer-nav" aria-label="Pie de página">
          {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
        </nav>
        <div className="footer-places">
          {locations.map((l) => (
            <div key={l.id}>
              <h3>{l.name}</h3>
              <p>{l.address}</p>
              {whatsappUrl(l.whatsapp) && <p>WhatsApp: <a href={whatsappUrl(l.whatsapp)} target="_blank" rel="noreferrer">{l.whatsapp}</a></p>}
              {groupHours(l.hours).map((g) => <p key={g.days}>{g.days}: {g.text}</p>)}
            </div>
          ))}
        </div>
        <ul className="footer-social">
          {links.map(([icon, label, url]) => (
            <li key={icon}><a href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon name={icon} /></a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
