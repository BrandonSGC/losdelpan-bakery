import { whatsappUrl } from '../content/links.js'

/** Número de una sede: al tocarlo abre WhatsApp con ese mismo número. */
export const PhoneLink = ({ number }) => {
  const url = whatsappUrl(number)
  return url ? <a href={url} target="_blank" rel="noreferrer" aria-label={`${number}, escribir por WhatsApp`}>{number}</a> : number
}
