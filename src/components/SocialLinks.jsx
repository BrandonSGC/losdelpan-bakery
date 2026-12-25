import { safeUrl, whatsappUrl } from '../content/links.js'
import { useContent } from '../state/content-context.js'
import { Icon } from './Icon.jsx'

/** Iconos de las redes que tengan enlace. Cada lugar les da su propio estilo. */
export function SocialLinks({ className }) {
  const { social } = useContent().content
  const links = [
    ['instagram', 'Instagram', safeUrl(social.instagram)],
    ['whatsapp', 'WhatsApp', whatsappUrl(social.whatsapp)],
    ['tiktok', 'TikTok', safeUrl(social.tiktok)],
    ['facebook', 'Facebook', safeUrl(social.facebook)],
  ].filter(([, , url]) => url)
  if (!links.length) return null
  return (
    <ul className={className} aria-label="Redes sociales">
      {links.map(([icon, label, url]) => (
        <li key={icon}><a href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon name={icon} /></a></li>
      ))}
    </ul>
  )
}
