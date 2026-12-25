import { useState } from 'react'
import { instagramChatUrl, whatsappUrl } from '../content/links.js'
import { useContent } from '../state/content-context.js'
import { Icon } from './Icon.jsx'

/**
 * Manda un mensaje a la panadería. Abre el WhatsApp de la sede con el texto listo, o el de la
 * primera sede que tenga número. Si ninguna tiene, copia el texto y abre el chat de Instagram.
 */
export function ContactLink({ message, locationId, className = 'btn btn-cafe', label, onSent }) {
  const { social, locations } = useContent().content
  const [copied, setCopied] = useState(false)
  const whatsapp = whatsappUrl((locations.find((l) => l.id === locationId && whatsappUrl(l.whatsapp)) ?? locations.find((l) => whatsappUrl(l.whatsapp)))?.whatsapp, message)
  const href = whatsapp || instagramChatUrl(social.instagram)
  if (!href) return null

  const onClick = () => {
    if (!whatsapp) navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {})
    onSent?.()
  }
  return (
    <>
      <a className={className} href={href} target="_blank" rel="noreferrer" onClick={onClick}>
        <Icon name={whatsapp ? 'whatsapp' : 'instagram'} />
        {label ?? (whatsapp ? 'Enviar por WhatsApp' : 'Copiar y abrir Instagram')}
      </a>
      {copied && <span role="status">Mensaje copiado: pégalo en el chat de Instagram.</span>}
    </>
  )
}
