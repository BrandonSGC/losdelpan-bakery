/** Enlaces hacia afuera: mapas, WhatsApp e Instagram. */
export const formatPrice = (price) => `₡${Number(price).toLocaleString('es-CR').replace(/[.,\u00a0\u202f]/g, ' ')}`

export const mapsUrl = (l) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapsQuery || l.address)}`
export const wazeUrl = (l) =>
  l.coords
    ? `https://waze.com/ul?ll=${encodeURIComponent(l.coords.replace(/\s/g, ''))}&navigate=yes`
    : `https://waze.com/ul?q=${encodeURIComponent(l.mapsQuery || l.address)}&navigate=yes`

/** Acepta un número o un enlace de WhatsApp. A un número tico de 8 dígitos se le agrega el 506. */
export function whatsappUrl(number, text = '') {
  const digits = (number || '').replace(/[?&]text=.*/, '').replace(/\D/g, '')
  if (digits.length < 8) return ''
  return `https://api.whatsapp.com/send?phone=${digits.length === 8 ? '506' + digits : digits}${text ? `&text=${encodeURIComponent(text)}` : ''}`
}

/** Instagram no permite llevar el texto escrito, así que el mensaje se copia y se abre el chat. */
export function instagramChatUrl(profileUrl) {
  const user = (profileUrl || '').match(/instagram\.com\/([\w.]+)/)?.[1]
  return user ? `https://ig.me/m/${user}` : ''
}

/** Solo se enlaza a direcciones web normales. */
export const safeUrl = (url) => (/^https?:\/\//i.test(url || '') ? url : '')
