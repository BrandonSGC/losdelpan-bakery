import { useState } from 'react'
import { instagramChatUrl, whatsappUrl } from '../content/links.js'
import { useContent } from '../state/content-context.js'
import { Icon } from './Icon.jsx'

/**
 * Manda un mensaje a la panadería. Con WhatsApp configurado lo abre con el texto listo;
 * si no, copia el texto y abre el chat de Instagram.
 */
export function ContactLink({ message, className = 'btn btn-cafe', label, onSent }) {
  const { social } = useContent().content
  const [copied, setCopied] = useState(false)
  const whatsapp = whatsappUrl(social.whatsapp, message)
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
